/* ============================================================
   ВСЕ ТЕКСТЫ САЙТА — МЕНЯЙ ЗДЕСЬ
   Ниже этого объекта ничего трогать не нужно.
   (Заголовок вкладки и превью ссылки — в index.html, в <head>.)
   ============================================================ */
const CONTENT = {
  // ---------- 1. Первый экран ----------
  hero: {
    name: "Мелек",
    line: "Тут кое-что про тебя",
    button: "Посмотреть",
  },

  // ---------- 2. «Что я заметил» ----------
  // Карточки 2–5 — мои заготовки. Замени их на то, что правда про неё:
  // чем конкретнее и узнаваемее деталь, тем сильнее сработает.
  // Карточек может быть сколько угодно: добавляй и удаляй блоки { ... }.
  noticed: {
    title: "Что я заметил",
    cards: [
      {
        icon: "🏐",
        title: "На площадке",
        text: "Ты идёшь за каждым мячом. Даже за тем, который все остальные уже списали. Особенно за тем.",
      },
      {
        icon: "🙂",
        title: "Когда тебе смешно",
        text: "Сначала ты пытаешься держать серьёзное лицо. Хватает секунды на две. Я засекал.",
      },
      {
        icon: "🎧",
        title: "Как ты слушаешь",
        text: "Ты запоминаешь мелочи, сказанные между делом. А потом возвращаешь их, когда человек сам уже забыл.",
      },
      {
        icon: "🔥",
        title: "Если ты решила",
        text: "Спорить бесполезно. Я пробовал. Больше не пробую.",
      },
      {
        icon: "🕑",
        title: "Что-то со временем",
        text: "Рядом с тобой часы ведут себя странно. Смотрю на них — а там уже совсем не то, на что я рассчитывал.",
      },
    ],
  },

  // ---------- 3. «Моменты» ----------
  // photo — путь к файлу в папке /photos. Положи туда фото с такими же именами
  //         или поменяй пути здесь. Если файла нет, блок с фото просто не покажется.
  // when  — короткая подпись над заголовком (дата, место). Можно оставить "".
  moments: {
    title: "Моменты",
    items: [
      {
        when: "",
        title: "Твой день рождения и киндеры",
        text: "Не знал, что взрослый человек может так серьёзно радоваться шоколадному яйцу. Теперь знаю. И, кажется, запомнил надолго.",
        photo: "photos/birthday.jpg",
        alt: "День рождения",
      },
      {
        when: "",
        title: "Разговор до двух ночи",
        text: "Начиналось как «я на пять минут». В 02:00 выяснилось, что время куда-то пропало. Его так никто и не нашёл.",
        photo: "photos/night.jpg",
        alt: "Тот самый вечер",
      },
      // Ещё один момент — раскомментируй и заполни:
      // {
      //   when: "",
      //   title: "",
      //   text: "",
      //   photo: "photos/moment3.jpg",
      //   alt: "",
      // },
    ],
  },

  // ---------- 4. Письмо (печатается по буквам) ----------
  // Каждый элемент paragraphs — отдельный абзац.
  letter: {
    title: "И ещё кое-что",
    openButton: "Открыть письмо ✉️",
    paragraphs: [
      "Мелек,",
      "я не помню, о чём мы говорили до двух ночи. Честно. Но помню, что не хотел заканчивать.",
      "С тех пор замечаю странное: вижу в магазине киндер — и думаю совсем не о шоколаде.",
      "В волейболе главное — чтобы мяч не упал. С нашими разговорами у меня примерно так же.",
      "Подача у меня так себе, но эту я всё-таки сделал. Листай ниже — там один вопрос.",
    ],
    signature: "", // подпись под письмом, например "— твой сосед по ночным разговорам". Пусто = без подписи
    speed: 38,     // скорость печати, мс на букву (меньше — быстрее)
  },

  // ---------- 5. Финал ----------
  final: {
    question: "Может, продолжим тот разговор, но при встрече?",
    yes: "Давай 💗",
    no: "Дай подумать",
    // Что пишет вторая кнопка каждый раз, когда убегает.
    // Сколько строк — столько раз она убежит. После последней остановится и даст себя нажать.
    noDodges: ["Не-а 🙂", "Почти", "Мимо", "Ещё разок", "Ладно, подумай"],
    // Сообщение, если она всё-таки нажала «подумать»
    thinkText: "Думай сколько нужно. Я никуда не тороплюсь 🙂",
    // После «Давай»
    yesTitle: "Тогда я знаю, во сколько мы закончим 🙂",
    yesText: "Напиши мне — выберем день.",
    // Кнопка-ссылка после «Давай» (например, твой Telegram: "https://t.me/username").
    // Оставь contactLink пустым — кнопки не будет.
    contactLabel: "Написать",
    contactLink: "",
  },
};

/* ============================================================
   ДАЛЬШЕ — ЛОГИКА. Менять не обязательно.
   ============================================================ */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PALETTE = ["#c9566f", "#eec3c8", "#7a2338", "#e58fa2", "#fff8f4"];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  const rand = (min, max) => min + Math.random() * (max - min);

  /* ---------- 1. Первый экран ---------- */
  function initHero() {
    const nameEl = $("heroName");
    const letters = Array.from(CONTENT.hero.name);
    nameEl.setAttribute("aria-label", CONTENT.hero.name);
    letters.forEach((ch, i) => {
      const span = el("span", "", ch);
      span.setAttribute("aria-hidden", "true");
      span.style.animationDelay = 0.3 + i * 0.14 + "s";
      nameEl.appendChild(span);
    });
    // фраза и кнопка появляются после имени
    $("hero").style.setProperty("--after-name", 0.3 + letters.length * 0.14 + 0.5 + "s");

    $("heroLine").textContent = CONTENT.hero.line;
    $("heroBtn").textContent = CONTENT.hero.button;
    $("heroBtn").addEventListener("click", () => {
      $("noticed").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 2. Карточки ---------- */
  function initCards() {
    $("noticedTitle").textContent = CONTENT.noticed.title;
    const wrap = $("cards");
    CONTENT.noticed.cards.forEach((card, i) => {
      const node = el("article", "card reveal");
      node.style.setProperty("--delay", (i % 2) * 0.12 + "s");
      if (card.icon) node.appendChild(el("div", "card__icon", card.icon));
      node.appendChild(el("h3", "card__title", card.title));
      node.appendChild(el("p", "card__text", card.text));
      wrap.appendChild(node);
    });
  }

  /* ---------- 3. Таймлайн ---------- */
  function initMoments() {
    $("momentsTitle").textContent = CONTENT.moments.title;
    const list = $("timeline");
    CONTENT.moments.items.forEach((item) => {
      const li = el("li", "moment reveal");
      if (item.when) li.appendChild(el("p", "moment__when", item.when));
      li.appendChild(el("h3", "moment__title", item.title));
      li.appendChild(el("p", "moment__text", item.text));

      if (item.photo) {
        const figure = el("figure", "moment__photo");
        const img = new Image();
        img.alt = item.alt || "";
        img.loading = "lazy";
        img.decoding = "async";
        // если фото ещё не положили в /photos — тихо убираем рамку
        img.onerror = () => figure.remove();
        img.src = item.photo;
        figure.appendChild(img);
        li.appendChild(figure);
      }
      list.appendChild(li);
    });
  }

  /* ---------- 4. Письмо ---------- */
  function initLetter() {
    const cfg = CONTENT.letter;
    const openBtn = $("letterOpen");
    const paper = $("paper");
    const textEl = $("letterText");
    const caret = $("caret");
    const chars = Array.from(cfg.paragraphs.join("\n\n"));
    let index = 0;
    let finished = false;
    let timer = null;

    $("letterTitle").textContent = cfg.title;
    openBtn.textContent = cfg.openButton;

    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      textEl.textContent = chars.join("");
      caret.classList.add("is-done");
      paper.style.cursor = "default";
      if (cfg.signature) {
        $("letterSign").textContent = cfg.signature;
        $("letterSign").hidden = false;
      }
    }

    function step() {
      if (index >= chars.length) return finish();
      const ch = chars[index++];
      textEl.textContent += ch;

      let delay = cfg.speed + rand(0, 30);
      if (ch === "\n") delay = 260;
      else if (".!?…".includes(ch)) delay = 420;
      else if (",—:".includes(ch)) delay = 200;

      // держим печатающуюся строку на экране
      if (ch === "\n") caret.scrollIntoView({ block: "nearest", behavior: "smooth" });
      timer = setTimeout(step, delay);
    }

    openBtn.addEventListener("click", () => {
      openBtn.hidden = true;
      paper.hidden = false;
      if (reducedMotion) return finish();
      timer = setTimeout(step, 700);
    });

    // нажатие на письмо — показать текст сразу
    paper.addEventListener("click", finish);
  }

  /* ---------- 5. Финал ---------- */
  function initFinal() {
    const cfg = CONTENT.final;
    const section = $("final");
    const question = $("finalQuestion");
    const choices = $("choices");
    const yesBtn = $("yesBtn");
    const noBtn = $("noBtn");
    const thinkMsg = $("thinkMsg");

    question.textContent = cfg.question;
    yesBtn.textContent = cfg.yes;
    noBtn.textContent = cfg.no;

    let dodges = 0;
    let offsetX = 0;
    let offsetY = 0;
    let lastDodge = 0;
    const canDodge = () => dodges < cfg.noDodges.length;

    const overlaps = (a, b, pad) =>
      a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;

    // Кнопка «Дай подумать» отпрыгивает в случайное место внутри финального экрана
    function dodge() {
      noBtn.textContent = cfg.noDodges[dodges];
      dodges++;
      lastDodge = Date.now();

      const btn = noBtn.getBoundingClientRect();
      const sec = section.getBoundingClientRect();
      const yes = yesBtn.getBoundingClientRect();
      const baseLeft = btn.left - offsetX;
      const baseTop = btn.top - offsetY;

      const minX = Math.max(sec.left, 0) + 16;
      const maxX = Math.max(minX, Math.min(sec.right, window.innerWidth) - 16 - btn.width);
      const minY = Math.max(question.getBoundingClientRect().bottom + 12, 16);
      const maxY = Math.max(minY, Math.min(sec.bottom, window.innerHeight) - 16 - btn.height);

      let x = btn.left;
      let y = btn.top;
      for (let i = 0; i < 40; i++) {
        const cx = rand(minX, maxX);
        const cy = rand(minY, maxY);
        const candidate = { left: cx, top: cy, right: cx + btn.width, bottom: cy + btn.height };
        const farEnough = Math.hypot(cx - btn.left, cy - btn.top) > 90;
        if (farEnough && !overlaps(candidate, yes, 14)) {
          x = cx;
          y = cy;
          break;
        }
      }
      offsetX = x - baseLeft;
      offsetY = y - baseTop;
      noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    }

    // мышь — убегает от наведения, палец — от касания
    noBtn.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && canDodge()) dodge();
    });
    noBtn.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" && canDodge()) {
        e.preventDefault();
        dodge();
      }
    });
    noBtn.addEventListener("click", (e) => {
      const fromKeyboard = e.detail === 0;
      if (Date.now() - lastDodge < 450) return; // это «хвост» касания, от которого кнопка уже убежала
      if (!fromKeyboard && canDodge()) return dodge();
      thinkMsg.textContent = cfg.thinkText;
      thinkMsg.hidden = false;
    });

    yesBtn.addEventListener("click", () => {
      choices.hidden = true;
      thinkMsg.hidden = true;
      $("answerTitle").textContent = cfg.yesTitle;
      $("answerText").textContent = cfg.yesText;
      if (cfg.contactLink) {
        const link = $("answerLink");
        link.href = cfg.contactLink;
        link.textContent = cfg.contactLabel;
        link.hidden = false;
      }
      $("answer").hidden = false;
      confetti();
    });
  }

  /* ---------- Появление при скролле ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((node) => observer.observe(node));
  }

  /* ---------- Падающие сердечки ---------- */
  const HEART_PATH =
    "M12 21s-7.5-4.6-10-9.3C.3 8.4 2 4.5 5.8 4.5c2.2 0 3.9 1.2 6.2 3.6 2.3-2.4 4-3.6 6.2-3.6 3.8 0 5.5 3.9 3.8 7.2C19.5 16.4 12 21 12 21z";

  function initHearts() {
    if (reducedMotion) return;
    const layer = $("hearts");
    const count = window.innerWidth < 700 ? 12 : 20; // количество сердечек
    const colors = ["#c9566f", "#e58fa2", "#eec3c8"];
    for (let i = 0; i < count; i++) {
      const heart = el("span", "heart");
      const dur = rand(11, 20);
      heart.style.setProperty("--x", rand(0, 100) + "%");
      heart.style.setProperty("--size", rand(10, 22) + "px");
      heart.style.setProperty("--alpha", rand(0.18, 0.45).toFixed(2));
      heart.style.setProperty("--dur", dur + "s");
      heart.style.setProperty("--delay", -rand(0, dur) + "s"); // чтобы экран не был пустым в начале
      heart.style.setProperty("--sway", rand(-40, 40) + "px");
      heart.style.setProperty("--rot", rand(-50, 50) + "deg");
      heart.innerHTML = `<svg viewBox="0 0 24 24"><path fill="${colors[i % colors.length]}" d="${HEART_PATH}"/></svg>`;
      layer.appendChild(heart);
    }
  }

  /* ---------- Конфетти ---------- */
  function confetti() {
    if (reducedMotion) return;
    const canvas = el("canvas", "confetti");
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    document.body.appendChild(canvas);

    const heart = new Path2D(HEART_PATH);
    const pieces = [];
    for (let i = 0; i < 90; i++) {
      const angle = rand(-Math.PI * 0.85, -Math.PI * 0.15); // веером вверх
      const speed = rand(6, 15);
      pieces.push({
        x: w / 2 + rand(-30, 30),
        y: h * 0.72,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: rand(7, 14),
        rot: rand(0, Math.PI * 2),
        spin: rand(-0.2, 0.2),
        color: PALETTE[i % PALETTE.length],
        isHeart: i % 3 === 0,
      });
    }

    const DURATION = 3600;
    const start = performance.now();
    function frame(now) {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.max(0, Math.min(1, (DURATION - t) / 900));
      pieces.forEach((p) => {
        p.vy += 0.22;
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          const s = p.size / 12;
          ctx.scale(s, s);
          ctx.translate(-12, -12);
          ctx.fill(heart);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      });
      if (t < DURATION) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Запуск ---------- */
  initHero();
  initCards();
  initMoments();
  initLetter();
  initFinal();
  initReveal();
  initHearts();
})();
