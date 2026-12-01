const WORDS = [
["Achieve","başarmak, elde etmek","uh-CHEEV","You can achieve your goals.","Hedeflerine ulaşabilirsin."],
["Advice","tavsiye","əd-VAIS","My teacher gave me good advice.","Öğretmenim bana iyi bir tavsiye verdi."],
["Although","-e rağmen","awl-THOH","Although it was cold, we went out.","Hava soğuk olmasına rağmen dışarı çıktık."],
["Borrow","ödünç almak","BOR-oh","Can I borrow your pen?","Kalemini ödünç alabilir miyim?"],
["Careful","dikkatli","KAIR-ful","Be careful when you cross the road.","Yolu geçerken dikkatli ol."],
["Choose","seçmek","chooz","You can choose your favorite color.","En sevdiğin rengi seçebilirsin."],
["Comfortable","rahat, konforlu","KUMF-ter-bul","This chair is very comfortable.","Bu sandalye çok rahat."],
["Decide","karar vermek","di-SIDE","I need to decide today.","Bugün karar vermem gerekiyor."],
["Develop","geliştirmek, gelişmek","di-VEL-əp","I want to develop my English.","İngilizcemi geliştirmek istiyorum."],
["Environment","çevre, ortam","in-VAI-ruhn-mənt","We should protect the environment.","Çevreyi korumalıyız."],
["Especially","özellikle","i-SPESH-ə-lee","I like fruit, especially apples.","Meyveyi, özellikle elmaları severim."],
["Experience","deneyim, tecrübe","ik-SPEER-ee-əns","It was a great experience.","Harika bir deneyimdi."],
["Improve","geliştirmek, iyileştirmek","im-PROOV","Reading can improve your vocabulary.","Okumak kelime dağarcığını geliştirebilir."],
["Journey","yolculuk","JUR-nee","Our journey was long but fun.","Yolculuğumuz uzun ama eğlenceliydi."],
["Knowledge","bilgi","NOL-ij","Knowledge is important.","Bilgi önemlidir."],
["Local","yerel","LOH-kəl","We visited a local market.","Yerel bir pazarı ziyaret ettik."],
["Necessary","gerekli, zorunlu","NES-ə-ser-ee","Water is necessary for life.","Su yaşam için gereklidir."],
["Opportunity","fırsat","op-er-TOO-ni-tee","This is a good opportunity.","Bu iyi bir fırsat."],
["Perhaps","belki","per-HAPS","Perhaps we can meet tomorrow.","Belki yarın buluşabiliriz."],
["Prepare","hazırlamak, hazırlanmak","pri-PAIR","I need to prepare for the exam.","Sınava hazırlanmam gerekiyor."],
["Receive","almak, teslim almak","ri-SEEV","Did you receive my message?","Mesajımı aldın mı?"],
["Remember","hatırlamak","ri-MEM-ber","Remember to call your mother.","Annene telefon etmeyi hatırla."],
["Suggest","önermek","sə-JEST","Can you suggest a good book?","İyi bir kitap önerebilir misin?"],
["Through","içinden, boyunca","throo","We walked through the park.","Parkın içinden yürüdük."],
["Useful","faydalı, kullanışlı","YOOS-ful","This app is very useful.","Bu uygulama çok faydalı."],
["Usually","genellikle","YOO-zhoo-ə-lee","I usually wake up at seven.","Genellikle saat yedide uyanırım."],
["Various","çeşitli","VAIR-ee-əs","The shop sells various products.","Mağaza çeşitli ürünler satıyor."],
["Health","sağlık","helth","Health is more important than money.","Sağlık paradan daha önemlidir."],
["Wonder","merak etmek","WUN-der","I wonder what happened.","Ne olduğunu merak ediyorum."],
["Worth","değer, değmek","wurth","This book is worth reading.","Bu kitap okumaya değer."],
  ["Accept","kabul etmek","ək-SEPT","Please accept my apology.","Lütfen özrümü kabul et."],
["Allow","izin vermek","ə-LOW","Phones are not allowed in class.","Sınıfta telefonlara izin verilmiyor."],
["Arrive","varmak, ulaşmak","ə-RIVE","The train will arrive at noon.","Tren öğleyin varacak."],
["Avoid","kaçınmak, sakınmak","ə-VOID","I try to avoid fast food.","Fast food'dan kaçınmaya çalışıyorum."],
["Belong","ait olmak","bi-LONG","Does this jacket belong to you?","Bu ceket sana mı ait?"],
["Chance","şans, ihtimal","CHANS","Give me one more chance.","Bana bir şans daha ver."],
["Compare","karşılaştırmak","kəm-PAIR","Compare the two prices first.","Önce iki fiyatı karşılaştır."],
["Complete","tamamlamak, tam","kəm-PLEET","Did you complete your homework?","Ödevini tamamladın mı?"],
["Continue","devam etmek","kən-TIN-yoo","Let's continue after lunch.","Öğle yemeğinden sonra devam edelim."],
["Describe","tarif etmek, anlatmak","di-SKRIBE","Can you describe the man?","Adamı tarif edebilir misin?"],
["Effort","çaba, gayret","EF-ərt","Success takes real effort.","Başarı gerçek çaba gerektirir."],
["Explain","açıklamak","ik-SPLAIN","Please explain this rule again.","Lütfen bu kuralı tekrar açıkla."],
["Famous","ünlü, meşhur","FAY-məs","That cafe is famous for coffee.","O kafe kahvesiyle ünlüdür."],
["Happen","olmak, meydana gelmek","HAP-ən","What happened yesterday?","Dün ne oldu?"],
["Invite","davet etmek","in-VITE","We invited them to dinner.","Onları yemeğe davet ettik."],
["Mention","bahsetmek, değinmek","MEN-shən","She didn't mention the time.","Saatten bahsetmedi."],
["Notice","fark etmek","NOH-tis","Did you notice the change?","Değişikliği fark ettin mi?"],
["Promise","söz vermek","PROM-is","I promise I will be on time.","Zamanında olacağıma söz veriyorum."],
["Reason","sebep, neden","REE-zən","Tell me the reason why.","Bunun sebebini bana söyle."],
["Support","desteklemek, destek","sə-PORT","Good friends support each other.","İyi arkadaşlar birbirini destekler."]
].map(([english,meaning,pronunciation,example,translation])=>({english,meaning,pronunciation,example,translation}));

const getLearned=()=>{try{return new Set(JSON.parse(localStorage.getItem("vf-learned")||"[]"))}catch{return new Set()}};
let learned=getLearned(), quizNo=0, score=0, answered=false, currentQuiz=null;
const $=id=>document.getElementById(id);
function currentIndex(){return Math.floor(Date.now()/3600000)%WORDS.length}
function speak(text){if(!("speechSynthesis" in window)){alert("Bu tarayıcı seslendirmeyi desteklemiyor.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.88;speechSynthesis.speak(u)}
function save(){localStorage.setItem("vf-learned",JSON.stringify([...learned]));renderProgress();renderLists()}
function renderDaily(){const w=WORDS[currentIndex()];$("hour-label").textContent=new Date().toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});$("daily-word").textContent=w.english;$("daily-pron").textContent=w.pronunciation;$("daily-meaning").textContent=w.meaning;$("daily-example").textContent=w.example;$("daily-translation").textContent=w.translation;$("learn-btn").disabled=learned.has(w.english);$("learn-btn").textContent=learned.has(w.english)?"✓  Öğrenildi":"✓  Öğrendim"}
function renderProgress(){$("progress-text").textContent=`${learned.size} / ${WORDS.length}`;$("progress-bar").style.width=`${learned.size/WORDS.length*100}%`}
function row(w){const el=document.createElement("div");el.className="word-row";const info=document.createElement("div");info.className="word-info";const b=document.createElement("b");b.textContent=w.english;const s=document.createElement("small");s.textContent=w.meaning;info.append(b,s);const sound=document.createElement("button");sound.className="icon-btn";sound.textContent="🔊";sound.onclick=()=>speak(w.english);el.append(info,sound);if(learned.has(w.english)){const mark=document.createElement("span");mark.className="learned-mark";mark.textContent="✓";el.append(mark)}return el}
function renderLists(){$("word-list").replaceChildren(...WORDS.map(row));const list=WORDS.filter(w=>learned.has(w.english));$("review-list").replaceChildren(...list.map(row));$("empty-review").style.display=list.length?"none":"block"}
function newQuiz(){answered=false;const pool=WORDS.filter(w=>w!==currentQuiz);currentQuiz=WORDS[Math.floor(Math.random()*WORDS.length)];const options=[currentQuiz,...pool.sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);$("quiz-number").textContent=String(quizNo+1).padStart(2,"0");$("quiz-word").textContent=currentQuiz.english;$("quiz-feedback").textContent="";$("next-question").classList.add("hidden");const holder=$("quiz-options");holder.replaceChildren();options.forEach(w=>{const btn=document.createElement("button");btn.className="option";btn.textContent=w.meaning;btn.onclick=()=>{if(answered)return;answered=true;const ok=w===currentQuiz;if(ok){score++;$("score").textContent=score} [...holder.children].forEach(c=>{c.disabled=true;if(c.textContent===currentQuiz.meaning)c.classList.add("correct")});if(!ok)btn.classList.add("wrong");$("quiz-feedback").textContent=ok?"Harika! Doğru cevap.":`Doğru cevap: ${currentQuiz.meaning}`;$("next-question").classList.remove("hidden")};holder.append(btn)})}
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("selected",b===btn));document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===btn.dataset.tab));if(btn.dataset.tab==="quiz"&&!currentQuiz)newQuiz()}));
$("speak-daily").onclick=()=>speak(WORDS[currentIndex()].english);
$("learn-btn").onclick=()=>{learned.add(WORDS[currentIndex()].english);save();renderDaily()};
$("next-question").onclick=()=>{quizNo++;newQuiz()};
renderDaily();renderProgress();renderLists();newQuiz();
setInterval(()=>{const before=$("daily-word").textContent;renderDaily();if(before!==$("daily-word").textContent){}},30000);
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
