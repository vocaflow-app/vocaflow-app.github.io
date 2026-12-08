import fs from "node:fs";

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY secret.");
  process.exit(1);
}

const APP_PATH = "app.js";
const SW_PATH = "sw.js";
const WORDS_PER_RUN = 7;
const MAX_ROUNDS = 4;

const appSrc = fs.readFileSync(APP_PATH, "utf8");
const existing = new Set();
for (const m of appSrc.matchAll(/^\["([^"]+)",/gm)) {
  existing.add(m[1].toLowerCase());
}

const TOPICS = [
  "mimari ve tasarım", "doğa ve ekoloji", "psikoloji ve duygular",
  "iş dünyası ve finans", "teknoloji ve bilim", "sanat ve edebiyat",
  "günlük iletişim", "hukuk ve toplum", "sağlık ve yaşam", "seyahat ve coğrafya"
];
const LETTERS = "ABCDEFGHIJKLMNOPRSTUVW";

function pickRandom(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function exampleHasWord(english, example) {
  const lowEx = example.toLowerCase();
  const lowEng = english.toLowerCase();
  if (lowEx.includes(lowEng)) return true;
  if (lowEng.length > 3) {
    const stem = lowEng.slice(0, -1);
    if (lowEx.includes(stem)) return true;
  }
  return false;
}

const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(API_KEY)}`;

async function fetchBatch(needed, round) {
  const targetLetters = pickRandom([...LETTERS], 3);
  const topic = TOPICS[(Math.floor(Math.random() * TOPICS.length) + round) % TOPICS.length];
  const forbiddenForLetters = [...existing]
    .filter(w => targetLetters.includes(w[0].toUpperCase()))
    .join(", ");

  const prompt = `Sen VocaFlow İngilizce-Türkçe kelime uygulaması için içerik üreticisin.
Konu: "${topic}".
Yalnızca ${targetLetters.join(", ")} harflerinden biriyle başlayan, B1-C1 düzeyinde ${needed + 5} adet YENİ İngilizce kelime üret.

Kesin Kurallar:
1. "english": Tek kelime, baş harfi büyük (ör. "Meticulous"). Şu listedekilerden HİÇBİRİ olmamalı: ${forbiddenForLetters || "yok"}
2. "meaning": Kısa ve doğal Türkçe anlam.
3. "pronunciation": Okunuş rehberi (ör. "mə-TIK-yə-ləs").
4. "example": Kelimenin kendisini içeren doğal, kısa bir İngilizce örnek cümle.
5. "translation": Örnek cümlenin doğal Türkçe çevirisi.`;

  const payload = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 1.0,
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
  return Array.isArray(items) ? items : [];
}

const validRows = [];
let skippedDup = 0;
let skippedExample = 0;
let skippedFormat = 0;

for (let round = 1; round <= MAX_ROUNDS && validRows.length < WORDS_PER_RUN; round++) {
  const needed = WORDS_PER_RUN - validRows.length;
  const items = await fetchBatch(needed, round);
  console.log(`Round ${round}: received ${items.length} candidates.`);

  for (const item of items) {
    const engRaw = String(item?.english || "").trim();
    const meaning = String(item?.meaning || "").trim();
    const pron = String(item?.pronunciation || "").trim();
    const example = String(item?.example || "").trim();
    const translation = String(item?.translation || "").trim();

    if (!engRaw || !meaning || !pron || !example || !translation || !/^[A-Za-z-]+$/.test(engRaw)) {
      skippedFormat++;
      continue;
    }

    const english = engRaw[0].toUpperCase() + engRaw.slice(1).toLowerCase();
    if (existing.has(english.toLowerCase())) {
      skippedDup++;
      continue;
    }

    if (!exampleHasWord(english, example)) {
      skippedExample++;
      continue;
    }

    existing.add(english.toLowerCase());
    const row = [english, meaning, pron, example, translation].map(v => JSON.stringify(v)).join(", ");
    validRows.push(`[${row}]`);
    if (validRows.length >= WORDS_PER_RUN) break;
  }
}

console.log(`Summary -> added: ${validRows.length}, skippedDup: ${skippedDup}, skippedExample: ${skippedExample}, skippedFormat: ${skippedFormat}`);

if (validRows.length === 0) {
  throw new Error("Could not produce any valid new words after 4 rounds.");
}

const anchorMatch = appSrc.match(/\r?\n\]\.filter\(/);
if (!anchorMatch) {
  throw new Error("Could not find WORDS array end in app.js");
}
const idx = anchorMatch.index;

const updatedApp = appSrc.slice(0, idx) + ",\n" + validRows.join(",\n") + appSrc.slice(idx);
fs.writeFileSync(APP_PATH, updatedApp, "utf8");

if (fs.existsSync(SW_PATH)) {
  const swSrc = fs.readFileSync(SW_PATH, "utf8");
  const bumped = swSrc.replace(/vocaflow-v(\d+)/, (_, n) => `vocaflow-v${Number(n) + 1}`);
  if (bumped !== swSrc) {
    fs.writeFileSync(SW_PATH, bumped, "utf8");
  }
}

console.log(`Successfully wrote ${validRows.length} new words to app.js.`);
