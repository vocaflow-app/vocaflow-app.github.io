import fs from "node:fs";

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY secret.");
  process.exit(1);
}

const APP_PATH = "app.js";
const SW_PATH = "sw.js";
const WORDS_PER_RUN = 150;

const appSrc = fs.readFileSync(APP_PATH, "utf8");
const existing = new Set();
for (const m of appSrc.matchAll(/^\["([^"]+)",/gm)) {
  existing.add(m[1].toLowerCase());
}

const existingList = [...existing].join(", ");
const prompt = `Sen bir İngilizce-Türkçe kelime öğrenme uygulaması (VocaFlow) için içerik üreticisin.
Mevcut listede OLMAYAN, günlük hayatta veya iş/akademik İngilizcede faydalı ${WORDS_PER_RUN+40} yeni İngilizce kelime üret.

Kurallar:
1. "english": Tek kelime, baş harfi büyük (ör. "Resilient"). Şu listedekilerden HİÇBİRİ olmamalı: ${existingList}
2. "meaning": Kısa ve doğal Türkçe anlam (ör. "dayanıklı, esnek").
3. "pronunciation": Okunuş rehberi (ör. "ri-ZIL-yənt").
4. "example": Kelimenin kendisini içeren doğal, kısa bir İngilizce örnek cümle.
5. "translation": Örnek cümlenin doğal Türkçe çevirisi.`;

const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(API_KEY)}`;
const payload = JSON.stringify({
  contents: [{ parts: [{ text: prompt }] }],
  generationConfig: {
    temperature: 0.9,
    responseMimeType: "application/json",
    responseSchema: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          english: { type: "STRING" },
          meaning: { type: "STRING" },
          pronunciation: { type: "STRING" },
          example: { type: "STRING" },
          translation: { type: "STRING" }
        },
        required: ["english", "meaning", "pronunciation", "example", "translation"]
      }
    }
  }
});

let res = null;
let errText = "";
for (let attempt = 1; attempt <= 3; attempt++) {
  res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload
  });
  if (res.ok) break;
  errText = await res.text();
  if ((res.status === 503 || res.status === 429) && attempt < 3) {
    console.log(`API ${res.status}, retrying in ${attempt * 5}s...`);
    await new Promise(r => setTimeout(r, attempt * 5000));
    continue;
  }
  throw new Error(`Gemini API error ${res.status}: ${errText}`);
}



const data = await res.json();
const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
const items = JSON.parse(rawText);

if (!Array.isArray(items)) {
  throw new Error("Unexpected response format from Gemini.");
}

const validRows = [];
for (const item of items) {
  const engRaw = String(item?.english || "").trim();
  const meaning = String(item?.meaning || "").trim();
  const pron = String(item?.pronunciation || "").trim();
  const example = String(item?.example || "").trim();
  const translation = String(item?.translation || "").trim();

  if (!engRaw || !meaning || !pron || !example || !translation) continue;
  if (!/^[A-Za-z-]+$/.test(engRaw)) continue;

  const english = engRaw[0].toUpperCase() + engRaw.slice(1).toLowerCase();
  if (existing.has(english.toLowerCase())) continue;

  // Bağlamda Tamamla (Cloze) uyumu için kelimenin örnek cümlede geçmesini doğrula
  if (!example.toLowerCase().includes(english.toLowerCase().slice(0, Math.max(3, english.length - 1)))) {
    continue;
  }

  existing.add(english.toLowerCase());
  const row = [english, meaning, pron, example, translation].map(v => JSON.stringify(v)).join(", ");
  validRows.push(`[${row}]`);
  if (validRows.length >= WORDS_PER_RUN) break;
}

if (validRows.length === 0) {
  console.log("No valid new words produced in this run.");
  process.exit(0);
}

const anchor = "\n].filter(";
const idx = appSrc.indexOf(anchor);
if (idx === -1) {
  throw new Error("Could not find WORDS array end in app.js");
}

const updatedApp = appSrc.slice(0, idx) + ",\n" + validRows.join(",\n") + appSrc.slice(idx);
fs.writeFileSync(APP_PATH, updatedApp, "utf8");

if (fs.existsSync(SW_PATH)) {
  const swSrc = fs.readFileSync(SW_PATH, "utf8");
  const bumped = swSrc.replace(/vocaflow-v(\d+)/, (_, n) => `vocaflow-v${Number(n) + 1}`);
  if (bumped !== swSrc) {
    fs.writeFileSync(SW_PATH, bumped, "utf8");
  }
}

console.log(`Added ${validRows.length} new words.`);
