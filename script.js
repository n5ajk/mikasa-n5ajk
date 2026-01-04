function startSite() {
  document.getElementById("splash").style.display = "none";

  const video = document.getElementById("bgVideo");
  video.style.display = "block";
  video.muted = false;
  video.play();

  document.querySelector(".overlay").style.display = "block";
  document.querySelector(".chat-panel").classList.remove("hidden");

  showSuggestions();
}

/* ================= LANGUAGE ================= */
function isArabic(text) {
  return /[ء-ي]/.test(text);
}

/* ================= CORE INFO ================= */
const coreInfo = {
  ar: {
    who: "أنا Mikasa ⚔️، شخصية ذكاء اصطناعي تم تطويري بواسطة n5ajk، لمساعدتك في عالم الأنمي بكل حماس وتحليل.",
    help: "اسألني عن شخصية، أنمي، أو اختر مزاجك: حماسي 🔥، حزين 😔، مظلم 🖤، هادئ 😌"
  },
  en: {
    who: "I’m Mikasa ⚔️, an AI character developed by n5ajk to guide you through the anime world with passion and analysis.",
    help: "Ask me about a character, an anime, or choose a mood: Hype 🔥, Sad 😔, Dark 🖤, Calm 😌"
  }
};

/* ================= CHARACTERS ================= */
const characters = {
  eren: {
    ar: "إيرين ييغر 🩸: بطل Attack on Titan، يؤمن بالحرية مهما كان الثمن، شخصية مأساوية ومعقدة.",
    en: "Eren Yeager 🩸: Protagonist of Attack on Titan, obsessed with freedom at any cost."
  },
  mikasa: {
    ar: "ميكاسا أكرمان ⚔️: محاربة قوية، وفية، هادئة لكنها مدمّرة في القتال.",
    en: "Mikasa Ackerman ⚔️: A powerful, loyal warrior with unmatched combat skills."
  },
  levi: {
    ar: "ليفاي أكرمان ⚔️: أقوى جندي، بارد الأعصاب، أسطورة في القتال.",
    en: "Levi Ackerman ⚔️: Humanity’s strongest soldier, calm and lethal."
  },
  naruto: {
    ar: "ناروتو أوزوماكي 🍥: رمز الإصرار وعدم الاستسلام.",
    en: "Naruto Uzumaki 🍥: Symbol of perseverance and determination."
  },
  sasuke: {
    ar: "ساسكي أوتشيها ⚡: عبقري مظلم، صراع داخلي بين الانتقام والخلاص.",
    en: "Sasuke Uchiha ⚡: A dark genius torn between revenge and redemption."
  },
  luffy: {
    ar: "لوفي ☠️: قائد مرح بروح لا تُقهر، يسعى ليكون ملك القراصنة.",
    en: "Luffy ☠️: A cheerful captain with an unbreakable will."
  },
  goku: {
    ar: "غوكو 🔥: أسطورة القتال، يعشق التحدي وتخطي الحدود.",
    en: "Goku 🔥: A legendary fighter who lives to surpass limits."
  },
  gojo: {
    ar: "غوجو ساتورو 😎: أقوى ساحر، واثق ومخيف في آن واحد.",
    en: "Gojo Satoru 😎: The strongest sorcerer, confident and terrifying."
  }
};

/* ================= MOODS ================= */
const moods = {
  hype: {
    ar: ["Attack on Titan 🔥", "Jujutsu Kaisen 🔥", "Demon Slayer 🔥", "Dragon Ball 🔥"],
    en: ["Attack on Titan 🔥", "Jujutsu Kaisen 🔥", "Demon Slayer 🔥", "Dragon Ball 🔥"]
  },
  sad: {
    ar: ["Your Lie in April 😔", "Anohana 😔", "Clannad 😔"],
    en: ["Your Lie in April 😔", "Anohana 😔", "Clannad 😔"]
  },
  dark: {
    ar: ["Death Note 🖤", "Tokyo Ghoul 🖤", "Berserk 🖤"],
    en: ["Death Note 🖤", "Tokyo Ghoul 🖤", "Berserk 🖤"]
  },
  calm: {
    ar: ["Mushishi 😌", "Barakamon 😌", "Natsume Yuujinchou 😌"],
    en: ["Mushishi 😌", "Barakamon 😌", "Natsume Yuujinchou 😌"]
  }
};

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ================= SUGGESTIONS ================= */
function showSuggestions() {
  const box = document.createElement("div");
  box.className = "bot";
  box.innerHTML = `
    <b>🎌 اختر سؤالًا / Choose a question</b><br><br>

    <button onclick="quickAsk('من أنت؟')">من أنت؟</button>
    <button onclick="quickAsk('Who are you?')">Who are you?</button><br><br>

    <button onclick="quickAsk('أنمي حماسي')">أنمي حماسي 🔥</button>
    <button onclick="quickAsk('Hype anime')">Hype anime 🔥</button><br><br>

    <button onclick="quickAsk('مين إيرين؟')">مين إيرين؟</button>
    <button onclick="quickAsk('Who is Eren?')">Who is Eren?</button>
  `;
  document.getElementById("messages").appendChild(box);
}

function quickAsk(text) {
  document.getElementById("userInput").value = text;
  sendMessage();
}

/* ================= AI LOGIC ================= */
function generateReply(text) {
  const ar = isArabic(text);
  const msg = text.toLowerCase();

  if (msg.includes("من أنت") || msg.includes("who are you")) {
    return ar ? coreInfo.ar.who : coreInfo.en.who;
  }

  for (let key in characters) {
    if (msg.includes(key) || (ar && msg.includes(characters[key].ar.split(" ")[0]))) {
      return ar ? characters[key].ar : characters[key].en;
    }
  }

  if (msg.includes("حماسي") || msg.includes("hype")) {
    return random(ar ? moods.hype.ar : moods.hype.en);
  }
  if (msg.includes("حزين") || msg.includes("sad")) {
    return random(ar ? moods.sad.ar : moods.sad.en);
  }
  if (msg.includes("مظلم") || msg.includes("dark")) {
    return random(ar ? moods.dark.ar : moods.dark.en);
  }
  if (msg.includes("هادئ") || msg.includes("calm")) {
    return random(ar ? moods.calm.ar : moods.calm.en);
  }

  return ar ? coreInfo.ar.help : coreInfo.en.help;
}

/* ================= SEND ================= */
function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  const user = document.createElement("div");
  user.className = "user";
  user.innerText = text;
  document.getElementById("messages").appendChild(user);
  input.value = "";

  setTimeout(() => {
    const bot = document.createElement("div");
    bot.className = "bot";
    bot.innerText = generateReply(text);
    document.getElementById("messages").appendChild(bot);
    document.getElementById("messages").scrollTop =
      document.getElementById("messages").scrollHeight;
  }, 350);
}

/* ================= ENTER ================= */
document.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});