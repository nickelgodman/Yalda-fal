// فال حافظ — نسخهٔ شب یلدا
// برای اضافه کردن فال جدید، یه آبجکت دیگه به آرایهٔ poems اضافه کن
// و بیت همخوانش رو هم به relatedByPoem اضافه کن.

const poems = [
  {
    lines: [
      "الا یا ایها الساقی ادر کاسا و ناولها",
      "که عشق آسان نمود اول ولی افتاد مشکلها"
    ],
    tafsir: "فالت میگه چیزی که دنبالش هستی به دستت میاد، ولی اولش یه کم پیچ و خم داره. عجله نکن؛ صبر و حوصلهٔ امشبت نتیجه میده. 🌙"
  },
  {
    lines: [
      "شب تاریک و بیم موج و گردابی چنین هایل",
      "کجا دانند حال ما سبکباران ساحلها"
    ],
    tafsir: "شب تاریکه، ولی تو تنها نیستی. کسایی که از دور نگاه میکنن حال تو رو نمیدونن؛ خودت میدونی چقدر قوی هستی. 🕯️"
  },
  {
    lines: [
      "دل میرود ز دستم صاحبدلان خدا را",
      "دردیست مرا پنهان از شما چه پنهان"
    ],
    tafsir: "دلت چیزی رو مخفی نگه داشته. امشب — شب چله — وقت خوبیه برای درد دل کردن با یه نفر نزدیک. سبک میشی. 💛"
  },
  {
    lines: [
      "چو بشنوی سخن اهل دل مگو که خطاست",
      "سخن شناسنه ای دل جان خطا توئی"
    ],
    tafsir: "حرفی رو که از آدم دلسوز شنیدی، زود تفسیر نکن. گوش بده؛ گاهی حق با کسیه که فکر میکردی اشتباه میگه. 🍎"
  },
  {
    lines: [
      "خوشتر آن باشد که سر دلبران",
      "گفته آید در حدیث دیگران"
    ],
    tafsir: "بهترین حرفها اونایی هستن که خودت نزدی و از دهن دیگری شنیدی. امشب یه تعریف خوب بشنو و یه تعریف خوب بگو. 🍉"
  },
  {
    lines: [
      "سالها دل طلب جام جم از ما میکرد",
      "آنچه خود داشت ز بیگانه تمنا میکرد"
    ],
    tafsir: "دنبال چیزی نرو که از قبل داری. جواب سؤالت خیلی نزدیکه — شاید تو خودت، شاید همین دور و برت. 🌰"
  }
];

// بیتهای همخوانِ هر فال (حافظ)
const relatedByPoem = [
  ["همای اوج سعادت به دلی هرگز ننشیند", "که عاشق نشدستی به وفا صاحب دلانی"],
  ["سالها دل طلب جام جم از ما میکرد", "آنچه خود داشت ز بیگانه تمنا میکرد"],
  ["چو بشنوی سخن اهل دل مگو که خطاست", "سخن شناسنه ای دل جان خطا توئی"],
  ["خوشتر آن باشد که سر دلبران", "گفته آید در حدیث دیگران"],
  ["دل میرود ز دستم صاحبدلان خدا را", "دردیست مرا پنهان از شما چه پنهان"],
  ["همای اوج سعادت به دلی هرگز ننشیند", "که عاشق نشدستی به وفا صاحب دلانی"]
];

// پیامهای انگیزشی رندوم (بالای صفحه، کنار ماه)
const motivations = [
  "امشب بلندترین شب ساله، دلت هم بلندتر بشه 🌙",
  "هر فالی یه شروع تازست.",
  "یلدا یعنی دوباره همدیگه رو پیدا کردن 🍉",
  "چراغی که دلت روشن کنه، شب رو کوتاه میکنه 🕯️",
  "بهار هم از همین شبها شروع میشه.",
  "آروم بگیر؛ حافظ هم یه شب چله همین حرفها رو زده.",
  "قسمتت رو با صبر بگیر، نه با عجله.",
  "امشب وقت دوباره خواندن یه غزل خوبه 📖",
  "شب میگذره، ولی حرفای خوب میمونن.",
  "دلتون پر از انار و برکت باشه 🍎"
];

// ستارههای آسمان
const sky = document.getElementById("sky");
for (let i = 0; i < 80; i++) {
  const star = document.createElement("span");
  const size = Math.random() * 2 + 1;
  star.className = "star";
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
  star.style.animationDuration = (2 + Math.random() * 3).toFixed(2) + "s";
  sky.appendChild(star);
}

const card = document.getElementById("card");
const motivationEl = document.getElementById("motivation");
const stageIntro = document.getElementById("stage-intro");
const stageLoading = document.getElementById("stage-loading");
const stageResult = document.getElementById("stage-result");
const poemEl = document.getElementById("poem");
const tafsirEl = document.getElementById("tafsir");
const relatedEl = document.getElementById("related-poem");
const dateEl = document.getElementById("date");

// ---------- اسم کاربر ----------
const NAME_KEY = "yalda-fal-name";
const DEFAULT_NAME = "همسفر یلدایی";
const nameInput = document.getElementById("name-input");
const askLabel = document.getElementById("ask-label");
const hintSmall = document.getElementById("hint-small");
const loadingNameEl = document.getElementById("loading-name");
const greetingEl = document.getElementById("greeting");

function cleanName(raw) {
  const name = String(raw || "").replace(/\s+/g, " ").trim().slice(0, 30);
  return name || DEFAULT_NAME;
}

function loadSavedName() {
  try {
    const saved = localStorage.getItem(NAME_KEY);
    if (saved) {
      const name = cleanName(saved);
      nameInput.value = name;
      askLabel.textContent = `👋 خوش برگشتی ${name} جان`;
      hintSmall.textContent = "اگه خواستی اسمتو عوض کنی، توی همین کادر بنویس.";
      return name;
    }
  } catch (e) {
    // مرورگر ممکنه ذخیرهسازی رو مسدود کرده باشه — مشکلی پیش نمیاد
  }
  return "";
}

function saveName(name) {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch (e) {
    // بیخیال — اسم فقط برای همون بازدید میمونه
  }
}

let savedName = loadSavedName();

function updateMotivation() {
  motivationEl.textContent = motivations[secureRandomInt(motivations.length)];
  motivationEl.style.animation = "none";
  void motivationEl.offsetWidth; // ریست کردن انیمیشن
  motivationEl.style.animation = "";
}
updateMotivation();

function showStage(stage) {
  [stageIntro, stageLoading, stageResult].forEach(s => s.classList.add("hidden"));
  stage.classList.remove("hidden");
}

// ---------- تصادفی واقعی (بدون بایاس) ----------
// crypto.getRandomValues عدد رو از منبع تصادفی سیستم/مرورگر میگیره،
// نه از الگوریتم قابل پیشبینی Math.random.
function secureRandomInt(max) {
  if (max <= 0) return 0;
  const range = 0x100000000;
  const limit = Math.floor(range / max) * max; // حذف بایاس modulus
  const buffer = new Uint32Array(1);
  let value;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

// سیستم «دستهٔ برهمزده»: هر فال دقیقاً یک بار میاد،
// بعد از تمام شدن دوباره دسته مخلوط میشه. هیچ تکرار پشتسرهمی نیست.
let deck = [];
let lastPicked = -1;
function shuffleDeck() {
  deck = poems.map((_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  // موقع شروع دستهٔ جدید، جلوی تکرار پشتسرهم رو میگیریم
  if (deck[deck.length - 1] === lastPicked && deck.length > 1) {
    const j = secureRandomInt(deck.length - 1);
    [deck[deck.length - 1], deck[j]] = [deck[j], deck[deck.length - 1]];
  }
}
function nextPoemIndex() {
  if (deck.length === 0) shuffleDeck();
  lastPicked = deck.pop();
  return lastPicked;
}

function fillLines(container, lines, stagger) {
  container.innerHTML = "";
  lines.forEach((line, i) => {
    const p = document.createElement("p");
    p.textContent = line;
    p.style.animationDelay = i * stagger + "ms";
    container.appendChild(p);
  });
}

function getFal() {
  const name = cleanName(nameInput.value || savedName);
  saveName(name);
  savedName = name;
  loadingNameEl.textContent = name + " جان";
  showStage(stageLoading);

  setTimeout(() => {
    const index = nextPoemIndex();
    greetingEl.textContent = `${name} جان، دیوان حافظ برات ورق خورد:`;
    const fal = poems[index];

    fillLines(poemEl, fal.lines, 180);
    fillLines(relatedEl, relatedByPoem[index], 140);
    tafsirEl.textContent = fal.tafsir;
    dateEl.textContent = "شب یلدا · " + new Date().toLocaleDateString("fa-IR");

    updateMotivation();
    showStage(stageResult);
    card.classList.remove("reveal");
    void card.offsetWidth; // ریست کردن انیمیشن
    card.classList.add("reveal");
  }, 1600);
}

document.getElementById("btn-fal").addEventListener("click", getFal);
document.getElementById("btn-again").addEventListener("click", getFal);

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") getFal();
});

document.getElementById("btn-change-name").addEventListener("click", () => {
  try {
    localStorage.removeItem(NAME_KEY);
  } catch (e) {
    // بیخیال
  }
  savedName = "";
  nameInput.value = "";
  askLabel.textContent = "🌙 اسمت چیه؟";
  hintSmall.textContent = "بگو تا با اسمت صدات بزنم...";
  showStage(stageIntro);
  nameInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("btn-copy").addEventListener("click", async () => {
  const text = greetingEl.textContent + "\n\n"
    + [...poemEl.querySelectorAll("p")].map(p => p.textContent).join("\n")
    + "\n\n" + tafsirEl.textContent
    + "\n\n" + [...relatedEl.querySelectorAll("p")].map(p => p.textContent).join("\n")
    + "\n\n" + dateEl.textContent;
  try {
    await navigator.clipboard.writeText(text);
    const btn = document.getElementById("btn-copy");
    const old = btn.textContent;
    btn.textContent = "کپی شد ✅";
    setTimeout(() => { btn.textContent = old; }, 1500);
  } catch (e) {
    alert(text);
  }
});
