const EPISODES = {
  hero: {
    id: "hero",
    ep: "SPESIAL",
    img: "images/hero.webp",
    thumb: "images/thumbs/hero.webp",
    title: "Selamat Ulang Tahun!",
    match: "100% Cocok",
    year: "2026",
    dur: "12 Episode",
    genre: "Perayaan, Cinta, Spesial",
    category: "Romantis",
    text: "Hari ini bukan sekadar hari, ini episode terbaik dalam seri hidupmu. Penuh tawa, cinta, dan momen yang tak terlupakan. Selamat merayakan dirimu!",
  },
  m1: {
    id: "m1",
    ep: "EP 01",
    img: "images/coba.webp",
    thumb: "images/thumbs/coba.webp",
    title: "Season Persahabatan",
    match: "98% Cocok",
    year: "Drama",
    dur: "Season Tanpa Akhir",
    genre: "Drama, Persahabatan",
    category: "Romantis",
    text: "Ini adalah season saat kita masih menjadi sahabat. Walaupun begitu, aku tetap selalu hadir di saat suka maupun dukamu.",
  },
  m2: {
    id: "m2",
    ep: "EP 02",
    img: "images/birthday.webp",
    thumb: "images/thumbs/birthday.webp",
    title: "The Birthday",
    match: "100% Cocok",
    year: "Perayaan",
    dur: "Seharian Penuh",
    genre: "Perayaan, Kegembiraan",
    category: "Komedi",
    text: "Hari ini adalah harimu! Satu hari dalam setahun di mana seluruh dunia boleh kamu klaim sebagai milikmu dan nikmati setiap momennya.",
  },
  m3: {
    id: "m3",
    ep: "EP 03",
    img: "images/lilin.webp",
    thumb: "images/thumbs/lilin.webp",
    title: "Kue & Lilin Ajaib",
    match: "99% Cocok",
    year: "Tradisi",
    dur: "Momen Ajaib",
    genre: "Manis, Nostalgia",
    category: "Romantis",
    text: "Ketika lilin menyala di atas kue dan lagu dinyanyikan untukmu, tutup matamu, buat permohonan tulus dari hatimu, lalu tiup semua lilinnya. Katanya, kalau semua padam sekaligus, doamu akan terkabul.",
  },
  m4: {
    id: "m4",
    ep: "EP 04",
    img: "images/petualangan.webp",
    thumb: "images/thumbs/petualangan.webp",
    title: "Petualangan Hidup",
    match: "97% Cocok",
    year: "Aksi",
    dur: "Masih Berlangsung",
    genre: "Aksi, Inspirasi",
    category: "Petualangan",
    text: "Hidupmu adalah petualangan epik yang belum selesai. Setiap tahun adalah bab baru dengan tantangan, pelajaran, dan kemenangan yang menanti. Beranikan diri untuk bermimpi lebih besar dan melangkah lebih jauh!",
  },
  m5: {
    id: "m5",
    ep: "EP 05",
    img: "images/kocak.webp",
    thumb: "images/thumbs/kocak.webp",
    title: "Momen Kocak",
    match: "96% Cocok",
    year: "Komedi",
    dur: "Tanpa Batas",
    genre: "Fantasi, Komedi",
    category: "Komedi",
    text: "Ini adalah salah satu momen paling lucu saat kita bersama, tawa spontan yang selalu bikin lupa waktu. Jangan pernah lupain yaa.",
  },
  s1: {
    id: "s1",
    ep: "CUT 01",
    img: "images/cintakasih.webp",
    thumb: "images/thumbs/cintakasih.webp",
    title: "Cinta Kasih",
    match: "100% Cocok",
    year: "Kesayangan",
    dur: "Selamanya",
    genre: "Romantis, Hangat",
    category: "Romantis",
    text: "Di balik setiap senyummu ada aku yang selalu mendukungmu. Aku adalah penonton paling setia dalam pertunjukan hidupmu, selalu bertepuk tangan, bahkan di balik layar.",
  },
  s2: {
    id: "s2",
    ep: "CUT 02",
    img: "images/kehangatan.webp",
    thumb: "images/thumbs/kehangatan.webp",
    title: "Kenyamanan & Kehangatan",
    match: "100% Cocok",
    year: "Romansa",
    dur: "Lagu Terbaik",
    genre: "Kenyamanan, Kehangatan",
    category: "Romantis",
    text: "Aku adalah kenyamanan dan kehangatan yang selalu ada di sisimu, menemani langkahmu di hari terang maupun hujan.",
  },
  q1: {
    id: "q1",
    ep: "EP 06",
    img: "images/wahana.webp",
    thumb: "images/thumbs/wahana.webp",
    title: "Wahana Bermain",
    match: "95% Cocok",
    year: "Adrenalin",
    dur: "Awal Cerita",
    genre: "Keseruan, Petualangan",
    category: "Petualangan",
    text: "Salah satu wahana yang menjadi awal dari kisah cinta kita: jantung berdebar, tawa lepas, dan kenangan yang masih terasa sampai sekarang.",
  },
  q2: {
    id: "q2",
    ep: "EP 07",
    img: "images/goguma.webp",
    thumb: "images/thumbs/goguma.webp",
    title: "Kebahagiaan Sejati",
    match: "100% Cocok",
    year: "Kebahagiaan",
    dur: "Tanpa Batas Waktu",
    genre: "Kebahagiaan, Ceria",
    category: "Komedi",
    text: "Kebahagiaan sejati adalah ketika kamu bisa tersenyum bukan karena semuanya sempurna, tapi karena kamu memilih bersyukur atas semua yang kamu miliki.",
  },
  q3: {
    id: "q3",
    ep: "EP 08",
    img: "images/haribaru.webp",
    thumb: "images/thumbs/haribaru.webp",
    title: "Hari Baru Yang Indah",
    match: "98% Cocok",
    year: "Alam",
    dur: "Setiap Hari",
    genre: "Alam, Kedamaian",
    category: "Petualangan",
    text: "Setiap pagi adalah kesempatan baru untuk menjadi lebih baik dari hari sebelumnya. Semoga setiap pagi yang kamu sambut membawa harapan dan keindahan baru.",
  },
  q4: {
    id: "q4",
    ep: "EP 09",
    img: "images/hadiah.webp",
    thumb: "images/thumbs/hadiah.webp",
    title: "Hadiah Tak Terduga",
    match: "99% Cocok",
    year: "Kejutan",
    dur: "Tak Terlupakan",
    genre: "Kejutan, Kegembiraan",
    category: "Romantis",
    text: "Kadang hadiah terbaik bukan yang dibungkus kertas kado, tapi tawa tulus, pelukan hangat, dan waktu berharga bersama orang-orang tersayang.",
  },
};

const BILLBOARD_KEYS = ["hero", "s1", "s2", "m3"];
const RAIL_MEMORIES = ["m1", "m2", "m3", "m4", "m5"];
const RAIL_TOP5 = ["m2", "q1", "m4", "q4", "m5"];
const RAIL_EXTRA = ["q1", "q2", "q3", "q4"];
const PLAYER_ORDER = ["hero", "m1", "m2", "m3", "m4", "m5", "s1", "s2", "q1", "q2", "q3", "q4"];

let myList = JSON.parse(localStorage.getItem("birthflix_mylist") || "[]");
let cardLikes = JSON.parse(localStorage.getItem("birthflix_card_likes") || "[]");
let activeCategory = "all";
let searchQuery = "";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// AUTO-ROTATING BILLBOARD + LIVE TIMECODE
let billboardIdx = 0;
let currentBillboardKey = BILLBOARD_KEYS[0];
let billboardAuto = !reducedMotion;
let billboardTimer = null;
let tcSeconds = 0;

function updateTimecode() {
  if (!billboardAuto) return;
  tcSeconds++;
  const h = String(Math.floor(tcSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((tcSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(tcSeconds % 60).padStart(2, "0");
  const el = document.getElementById("live-tc");
  if (el) el.textContent = "TC " + h + ":" + m + ":" + s;
}
if (!reducedMotion) setInterval(updateTimecode, 1000);

function goBillboard(idx) {
  billboardIdx = (idx + BILLBOARD_KEYS.length) % BILLBOARD_KEYS.length;
  currentBillboardKey = BILLBOARD_KEYS[billboardIdx];
  const ep = EPISODES[currentBillboardKey];

  document.querySelectorAll(".billboard-slide").forEach((el, i) => {
    el.classList.toggle("active", i === billboardIdx);
  });
  document.querySelectorAll(".billboard-dot").forEach((d, i) => {
    d.classList.remove("active");
    d.setAttribute("aria-selected", i === billboardIdx ? "true" : "false");
    if (i === billboardIdx) {
      void d.offsetWidth;
      d.classList.add("active");
    }
  });

  const swapEl = document.getElementById("hero-copy-swap");
  if (swapEl && !reducedMotion) {
    swapEl.classList.add("swapping");
    setTimeout(() => {
      document.getElementById("hero-title").textContent = ep.title;
      document.getElementById("hero-match").textContent = ep.match;
      document.getElementById("hero-dur").textContent = ep.dur;
      document.getElementById("hero-desc").textContent = ep.text;
      swapEl.classList.remove("swapping");
    }, 180);
  } else {
    document.getElementById("hero-title").textContent = ep.title;
    document.getElementById("hero-match").textContent = ep.match;
    document.getElementById("hero-dur").textContent = ep.dur;
    document.getElementById("hero-desc").textContent = ep.text;
  }
  if (billboardAuto) startBillboardAuto();
}

function startBillboardAuto() {
  clearInterval(billboardTimer);
  if (!billboardAuto) return;
  billboardTimer = setInterval(() => goBillboard(billboardIdx + 1), 6500);
}

function toggleBillboardAuto() {
  billboardAuto = !billboardAuto;
  document.getElementById("hero").classList.toggle("paused", !billboardAuto);
  const btn = document.getElementById("billboard-pause-btn");
  btn.textContent = billboardAuto ? "⏸" : "▶";
  btn.setAttribute("aria-label", billboardAuto ? "Jeda rotasi cuplikan" : "Lanjutkan rotasi cuplikan");
  if (billboardAuto) startBillboardAuto();
  else clearInterval(billboardTimer);
}

// INTRO, PROFILE GATE & MOTION ENGINE (LIGHTWEIGHT GSAP, NATIVE SCROLL)
let isScrolling = false;
let scrollIdleTimer = null;

function initMotionEngine() {
  if (reducedMotion) return;
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Living Cinema Ambient Motes (paused off-screen, while scrolling, and under reduced motion)
  const ambCanvas = document.getElementById("cinema-ambient");
  if (ambCanvas && window.matchMedia("(min-width: 640px)").matches) {
    const actx = ambCanvas.getContext("2d");
    let aw = 0, ah = 0, heroInView = true, lastDraw = 0;
    const resizeAmb = () => {
      aw = ambCanvas.width = ambCanvas.offsetWidth || window.innerWidth;
      ah = ambCanvas.height = ambCanvas.offsetHeight || 720;
    };
    resizeAmb();
    window.addEventListener("resize", resizeAmb, { passive: true });
    const motes = Array.from({ length: 20 }, () => ({
      x: Math.random() * aw,
      y: Math.random() * ah,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.4 + 0.14),
      a: Math.random() * 0.4 + 0.12,
      red: Math.random() < 0.25,
    }));
    const heroObs = new IntersectionObserver((es) => { heroInView = es[0].isIntersecting; }, { threshold: 0.05 });
    heroObs.observe(document.getElementById("hero"));
    const drawAmb = () => {
      if (!heroInView || !billboardAuto || isScrolling) return;
      const now = performance.now();
      if (now - lastDraw < 32) return;
      lastDraw = now;
      actx.clearRect(0, 0, aw, ah);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) { m.y = ah + 10; m.x = Math.random() * aw; }
        if (m.x < -10) m.x = aw + 10;
        if (m.x > aw + 10) m.x = -10;
        actx.beginPath();
        actx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        actx.fillStyle = m.red ? `rgba(229, 9, 20, ${m.a})` : `rgba(255, 244, 230, ${m.a})`;
        actx.fill();
      }
    };
    if (window.gsap) gsap.ticker.add(drawAmb);
    else setInterval(drawAmb, 33);
  }

  // Smooth rAF-throttled hover tilt & magnetic CTAs (skipped while scrolling)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let activeCard = null;
    let ptrRaf = 0;
    let lastE = null;
    document.addEventListener("pointermove", (e) => {
      if (isScrolling) return;
      const card = e.target.closest(".nf-card");
      if (!card) return;
      activeCard = card;
      lastE = e;
      if (!ptrRaf) {
        ptrRaf = requestAnimationFrame(() => {
          ptrRaf = 0;
          if (!activeCard || !lastE || isScrolling) return;
          const r = activeCard.getBoundingClientRect();
          const px = (lastE.clientX - r.left) / r.width;
          const py = (lastE.clientY - r.top) / r.height;
          const rx = (0.5 - py) * 6;
          const ry = (px - 0.5) * 6;
          activeCard.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.05) translateY(-4px)`;
        });
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".nf-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
        if (activeCard === card) activeCard = null;
      }
    }, { passive: true });

    if (window.gsap) {
      document.querySelectorAll(".btn-play, .billboard-circle-btn").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          if (isScrolling) return;
          const r = el.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * 8);
          yTo(((e.clientY - r.top) / r.height - 0.5) * 8);
        }, { passive: true });
        el.addEventListener("pointerleave", () => { xTo(0); yTo(0); }, { passive: true });
      });
    }
  }

  // One-shot staggered card choreography (zero continuous scroll scrub cost)
  if (window.gsap && window.ScrollTrigger) {
    gsap.utils.toArray(".rail-section, .editorial-section, #countdown-section, #wish-section").forEach((sec) => {
      const items = sec.querySelectorAll(".nf-card, .top5-item, .spotlight-card, .cd-tile");
      if (!items.length) return;
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sec,
          start: "top 88%",
          once: true,
        },
      });
    });
  }
}

function animateHeroEntrance() {
  if (reducedMotion || !window.gsap) return;
  gsap.fromTo(
    ".screening-bar, #hero-title, .hero-meta, #hero-desc, .hero-actions, .billboard-dots, .billboard-controls",
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.07,
      ease: "expo.out",
      clearProps: "transform,opacity",
    },
  );
}

function setBackgroundInert(isInert) {
  document.querySelectorAll("header, #hero, .filter-bar, #filtered-view, #main-content, footer, #music-bar").forEach((el) => {
    el.inert = isInert;
  });
}

window.addEventListener("DOMContentLoaded", () => {
  initMotionEngine();
  if (!billboardAuto) {
    document.getElementById("hero").classList.add("paused");
    document.getElementById("billboard-pause-btn").textContent = "▶";
  } else {
    startBillboardAuto();
  }
  animateHeroEntrance();
  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") closeModal();
  });
});

function selectProfile(name, avatarClass) {
  closeProfileGate();
  document.getElementById("hero-profile-tag").textContent = "PRIVATE SCREENING · " + name.toUpperCase();
  const navAvatar = document.getElementById("nav-avatar-box");
  navAvatar.className = "nav-avatar-mini " + avatarClass;
  animateHeroEntrance();
  startMusic();
  launchConfetti(90);
  showToast("Selamat menonton, " + name + "!");
}

function reopenProfileGate() {
  const gate = document.getElementById("profile-gate");
  gate.hidden = false;
  requestAnimationFrame(() => gate.classList.add("active"));
  document.body.style.overflow = "hidden";
  setBackgroundInert(true);
}

function closeProfileGate() {
  const gate = document.getElementById("profile-gate");
  gate.classList.remove("active");
  setTimeout(() => { if (!gate.classList.contains("active")) gate.hidden = true; }, 450);
  document.body.style.overflow = "";
  setBackgroundInert(false);
}

// AUDIO PLAYER
const audio = new Audio("music/laguku.mp3");
audio.preload = "none";
audio.loop = true;
audio.volume = 0.5;
let isPlaying = false;

function syncAudioUI() {
  document.getElementById("music-toggle").textContent = isPlaying ? "⏸" : "▶";
  document.getElementById("music-wave").classList.toggle("paused", !isPlaying);
  document.getElementById("billboard-mute-btn").textContent = isPlaying ? "🔊" : "🔇";
}

function startMusic() {
  audio.play().then(() => {
    isPlaying = true;
    syncAudioUI();
  }).catch(() => {});
}
function stopMusic() {
  audio.pause();
  isPlaying = false;
  syncAudioUI();
}
function toggleMusic() {
  isPlaying ? stopMusic() : startMusic();
}

// CARDS & RAILS
function createCardHTML(key, wide = false) {
  const ep = EPISODES[key];
  if (!ep) return "";
  const inList = myList.includes(key);
  const isLiked = cardLikes.includes(key);
  const w = wide ? 370 : 232;
  const h = wide ? 231 : 348;

  return `
    <article class="nf-card ${wide ? "wide" : ""}">
      <button type="button" class="card-hit" onclick="openModal('${key}')" aria-label="Buka detail ${escapeHtml(ep.title)}"></button>
      <div class="nf-card-thumb">
        <img src="${ep.thumb}" alt="${escapeHtml(ep.title)}" loading="lazy" decoding="async" width="${w}" height="${h}" />
        <span class="nf-card-ep">${ep.ep}</span>
      </div>
      <div class="nf-card-body">
        <div class="nf-card-title">${escapeHtml(ep.title)}</div>
        <div class="nf-card-meta">
          <span class="match">${ep.match}</span>
          <span>•</span>
          <span>${ep.year}</span>
        </div>
        <div class="nf-card-drawer">
          <div class="nf-card-controls">
            <div class="nf-ctrl-left">
              <button type="button" class="icon-circle play" onclick="openPlayer('${key}')" title="Putar" aria-label="Putar ${escapeHtml(ep.title)}">▶</button>
              <button type="button" class="icon-circle ${inList ? "active-list" : ""}" onclick="toggleMyList('${key}')" title="Daftar Saya" aria-label="Daftar Saya">${inList ? "✓" : "+"}</button>
              <button type="button" class="icon-circle ${isLiked ? "active-like" : ""}" onclick="toggleCardLike('${key}')" title="Suka" aria-label="Suka">♥</button>
            </div>
            <button type="button" class="icon-circle" onclick="openModal('${key}')" title="Detail" aria-label="Detail ${escapeHtml(ep.title)}">⌄</button>
          </div>
          <div class="nf-card-genre">${escapeHtml(ep.genre)}</div>
        </div>
      </div>
    </article>
  `;
}

function renderAllRails() {
  document.getElementById("track-momen").innerHTML = RAIL_MEMORIES.map((k) => createCardHTML(k, false)).join("");
  document.getElementById("track-extra").innerHTML = RAIL_EXTRA.map((k) => createCardHTML(k, true)).join("");

  document.getElementById("track-top5").innerHTML = RAIL_TOP5.map((key, idx) => {
    const ep = EPISODES[key];
    return `
      <button type="button" class="top5-item" onclick="openModal('${key}')">
        <span class="top5-rank tabular" aria-hidden="true">${idx + 1}</span>
        <span class="top5-poster">
          <img src="${ep.thumb}" alt="${escapeHtml(ep.title)}" loading="lazy" decoding="async" width="176" height="264" />
          <span class="top5-caption">
            <span class="top5-title">${escapeHtml(ep.title)}</span>
            <span>${ep.match}</span>
          </span>
        </span>
      </button>
    `;
  }).join("");

  document.getElementById("mylist-count").textContent = myList.length;
  const myListSection = document.getElementById("mylist-rail");
  if (myList.length > 0) {
    myListSection.style.display = "block";
    document.getElementById("mylist-track").innerHTML = myList.map((k) => createCardHTML(k, false)).join("");
  } else {
    myListSection.style.display = "none";
  }

  if (activeCategory !== "all" || searchQuery.trim() !== "") {
    renderFilteredView();
  }
}

function toggleMyList(key) {
  const idx = myList.indexOf(key);
  if (idx === -1) {
    myList.unshift(key);
    showToast('Ditambahkan ke "Daftar Saya"');
  } else {
    myList.splice(idx, 1);
    showToast('Dihapus dari "Daftar Saya"');
  }
  localStorage.setItem("birthflix_mylist", JSON.stringify(myList));
  renderAllRails();
  if (currentModalKey === key) syncModalButtons(key);
}

function toggleCardLike(key) {
  const idx = cardLikes.indexOf(key);
  if (idx === -1) {
    cardLikes.push(key);
    showToast("Kamu menyukai momen ini ♥");
  } else {
    cardLikes.splice(idx, 1);
  }
  localStorage.setItem("birthflix_card_likes", JSON.stringify(cardLikes));
  renderAllRails();
  if (currentModalKey === key) syncModalButtons(key);
}

function scrollRail(trackId, dir) {
  const el = document.getElementById(trackId);
  if (!el) return;
  const amount = Math.max(280, el.clientWidth * 0.72);
  el.scrollBy({ left: dir * amount, behavior: "smooth" });
}

document.querySelectorAll(".rail-track, .top5-track").forEach((track) => {
  let isDown = false, startX, scrollLeft, moved = false;
  track.addEventListener("mousedown", (e) => {
    isDown = true;
    moved = false;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  window.addEventListener("mouseup", () => { isDown = false; });
  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 6) moved = true;
    track.scrollLeft = scrollLeft - walk;
  });
  track.addEventListener("click", (e) => {
    if (moved) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
});

// SEARCH & CATEGORY FILTER
function toggleSearch() {
  const box = document.getElementById("search-box");
  const input = document.getElementById("search-input");
  box.classList.toggle("open");
  if (box.classList.contains("open")) input.focus();
}

function handleSearch(val) {
  searchQuery = val;
  document.getElementById("search-box").classList.toggle("has-value", val.trim().length > 0);
  renderFilteredView();
}

function clearSearch() {
  document.getElementById("search-input").value = "";
  searchQuery = "";
  document.getElementById("search-box").classList.remove("has-value");
  renderFilteredView();
}

function filterByCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  renderFilteredView();
  if (cat === "mylist") {
    document.getElementById("filtered-view").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderFilteredView() {
  const view = document.getElementById("filtered-view");
  const rails = document.getElementById("rails-container");
  const grid = document.getElementById("filtered-grid");
  const title = document.getElementById("filtered-title");
  const q = searchQuery.trim().toLowerCase();

  if (activeCategory === "all" && q === "") {
    view.classList.remove("active");
    rails.style.display = "block";
    return;
  }

  const allKeys = Object.keys(EPISODES).filter((k) => k !== "hero");
  const matches = allKeys.filter((k) => {
    const ep = EPISODES[k];
    const matchCat = activeCategory === "all" ? true : activeCategory === "mylist" ? myList.includes(k) : ep.category === activeCategory;
    const matchText = q === "" ? true : (ep.title + " " + ep.genre + " " + ep.text).toLowerCase().includes(q);
    return matchCat && matchText;
  });

  view.classList.add("active");
  rails.style.display = "none";

  if (q !== "") title.textContent = 'Hasil Pencarian: "' + searchQuery + '"';
  else if (activeCategory === "mylist") title.textContent = "Daftar Saya (" + myList.length + ")";
  else title.textContent = "Kategori: " + activeCategory;

  if (matches.length === 0) {
    grid.innerHTML = '<p style="color:#a1a1aa;grid-column:1/-1;padding:24px 0;">Belum ada momen di kategori ini. Klik tombol + pada kartu untuk menambah ke Daftar Saya.</p>';
  } else {
    grid.innerHTML = matches.map((k) => createCardHTML(k, false)).join("");
  }
}

// DETAIL MODAL
let currentModalKey = null;

function openModal(key) {
  const d = EPISODES[key];
  if (!d) return;
  currentModalKey = key;

  document.getElementById("modal-img").src = d.img;
  document.getElementById("modal-img").alt = d.title;
  document.getElementById("modal-title").textContent = d.title;
  document.getElementById("modal-match").textContent = d.match;
  document.getElementById("modal-year").textContent = d.year;
  document.getElementById("modal-dur").textContent = d.dur;
  document.getElementById("modal-text").textContent = d.text;
  document.getElementById("modal-genre").textContent = d.genre;

  document.getElementById("modal-play-btn").onclick = () => {
    closeModal();
    openPlayer(key);
  };
  document.getElementById("modal-list-btn").onclick = () => toggleMyList(key);
  document.getElementById("modal-like-btn").onclick = () => toggleCardLike(key);
  syncModalButtons(key);

  const others = Object.keys(EPISODES).filter((k) => k !== key && k !== "hero").slice(0, 3);
  document.getElementById("modal-more-grid").innerHTML = others.map((k) => {
    const m = EPISODES[k];
    return `
      <button type="button" class="more-card" onclick="openModal('${k}')">
        <img src="${m.thumb}" alt="${escapeHtml(m.title)}" loading="lazy" decoding="async" width="240" height="135" />
        <span class="more-card-info" style="display:block">
          <span class="more-title">${escapeHtml(m.title)}</span>
          <span>${m.match} · ${m.dur}</span>
        </span>
      </button>
    `;
  }).join("");

  const modalEl = document.getElementById("modal");
  modalEl.hidden = false;
  requestAnimationFrame(() => modalEl.classList.add("open"));
  document.body.style.overflow = "hidden";
  setBackgroundInert(true);
}

function syncModalButtons(key) {
  const listBtn = document.getElementById("modal-list-btn");
  const likeBtn = document.getElementById("modal-like-btn");
  const inList = myList.includes(key);
  const isLiked = cardLikes.includes(key);

  listBtn.textContent = inList ? "✓" : "+";
  listBtn.classList.toggle("active-list", inList);
  likeBtn.classList.toggle("active-like", isLiked);
}

function closeModal() {
  const modalEl = document.getElementById("modal");
  modalEl.classList.remove("open");
  setTimeout(() => { if (!modalEl.classList.contains("open")) modalEl.hidden = true; }, 300);
  document.body.style.overflow = "";
  setBackgroundInert(false);
}

// CINEMA PLAYER
let playerKey = "hero";
let playerProgress = 0;
let playerRunning = false;
let playerInterval = null;
let playerSentences = [];

function openPlayer(key) {
  const ep = EPISODES[key] || EPISODES.hero;
  playerKey = key;
  playerProgress = 0;
  playerRunning = true;

  document.getElementById("player-img").src = ep.img;
  document.getElementById("player-img").alt = ep.title;
  document.getElementById("player-ep-badge").textContent = "BIRTHFLIX CINEMA · " + ep.ep;
  document.getElementById("player-title").textContent = ep.title;
  playerSentences = ep.text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);

  const playerEl = document.getElementById("cinema-player");
  playerEl.hidden = false;
  requestAnimationFrame(() => playerEl.classList.add("open", "playing"));
  document.body.style.overflow = "hidden";
  setBackgroundInert(true);

  if (!isPlaying) startMusic();
  updatePlayerUI();
  startPlayerLoop();
}

function startPlayerLoop() {
  clearInterval(playerInterval);
  playerInterval = setInterval(() => {
    if (!playerRunning) return;
    playerProgress += 100 / 120;
    if (playerProgress >= 100) {
      playerProgress = 100;
      playerRunning = false;
      document.getElementById("cinema-player").classList.remove("playing");
      launchConfetti(80);
    }
    updatePlayerUI();
  }, 100);
}

function updatePlayerUI() {
  document.getElementById("player-scrubber").value = playerProgress;
  const sec = Math.floor((playerProgress / 100) * 12);
  document.getElementById("player-time-cur").textContent = "00:" + String(sec).padStart(2, "0");
  if (playerSentences.length > 0) {
    const idx = Math.min(playerSentences.length - 1, Math.floor((playerProgress / 100) * playerSentences.length));
    document.getElementById("player-caption").textContent = playerSentences[idx];
  }
  document.getElementById("player-play-toggle").textContent = playerRunning ? "⏸ Jeda" : "▶ Putar";
}

function togglePlayerPlay() {
  if (playerProgress >= 100) playerProgress = 0;
  playerRunning = !playerRunning;
  document.getElementById("cinema-player").classList.toggle("playing", playerRunning);
  updatePlayerUI();
}

function restartPlayer() {
  playerProgress = 0;
  playerRunning = true;
  document.getElementById("cinema-player").classList.add("playing");
  updatePlayerUI();
}

function seekPlayer(val) {
  playerProgress = parseFloat(val);
  updatePlayerUI();
}

function nextEpisodePlayer() {
  const curIdx = PLAYER_ORDER.indexOf(playerKey);
  openPlayer(PLAYER_ORDER[(curIdx + 1) % PLAYER_ORDER.length]);
}

function closePlayer() {
  clearInterval(playerInterval);
  playerRunning = false;
  const playerEl = document.getElementById("cinema-player");
  playerEl.classList.remove("open", "playing");
  setTimeout(() => { if (!playerEl.classList.contains("open")) playerEl.hidden = true; }, 400);
  document.body.style.overflow = "";
  setBackgroundInert(false);
}

function playRandom() {
  const pool = Object.keys(EPISODES).filter((k) => k !== "hero");
  openPlayer(pool[Math.floor(Math.random() * pool.length)]);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closePlayer();
    closeProfileGate();
  }
});

// INTERACTIVE CANDLES + DYNAMIC STAGE LIGHTING
function updateCandleGlow(remaining, total) {
  const ratio = total > 0 ? remaining / total : 0;
  document.documentElement.style.setProperty("--candle-glow", ratio.toFixed(2));
}

function blowCandle(btn) {
  if (btn.classList.contains("blown")) return;
  btn.classList.add("blown");
  checkAllCandles();
}

function blowAllCandles() {
  document.querySelectorAll(".candle").forEach((c, i) => {
    setTimeout(() => {
      c.classList.add("blown");
      checkAllCandles();
    }, i * 110);
  });
}

function relightCandles() {
  const candles = document.querySelectorAll(".candle");
  candles.forEach((c) => c.classList.remove("blown"));
  updateCandleGlow(candles.length, candles.length);
  document.getElementById("wish-unlocked").classList.remove("show");
  document.getElementById("cake-hint").textContent = "Klik satu per satu lilinnya atau tekan tombol tiup";
}

function checkAllCandles() {
  const candles = document.querySelectorAll(".candle");
  const remaining = Array.from(candles).filter((c) => !c.classList.contains("blown")).length;
  updateCandleGlow(remaining, candles.length);
  if (remaining === 0) {
    document.getElementById("wish-unlocked").classList.add("show");
    document.getElementById("cake-hint").textContent = "Yeay! Semua lilin telah padam!";
    launchConfetti(140);
  } else {
    document.getElementById("cake-hint").textContent = "Tersisa " + remaining + " lilin menyala...";
  }
}

// COUNTDOWN (BIRTH_MONTH = 6, BIRTH_DAY = 26)
const BIRTH_MONTH = 6;
const BIRTH_DAY = 26;

function getNextBirthday() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), BIRTH_MONTH - 1, BIRTH_DAY, 0, 0, 0, 0);
  if (target < todayStart) target = new Date(now.getFullYear() + 1, BIRTH_MONTH - 1, BIRTH_DAY, 0, 0, 0, 0);
  return target;
}

function updateCountdown() {
  const now = new Date();
  const target = getNextBirthday();
  const diff = target - now;

  const dEl = document.getElementById("cd-d"),
    hEl = document.getElementById("cd-h"),
    mEl = document.getElementById("cd-m"),
    sEl = document.getElementById("cd-s");
  const headingEl = document.getElementById("cd-heading");
  const yearBadge = document.getElementById("hero-year-badge");
  const footerYear = document.getElementById("footer-year");
  if (yearBadge) yearBadge.textContent = target.getFullYear();
  if (footerYear) footerYear.textContent = target.getFullYear();

  if (diff <= 0) {
    [dEl, hEl, mEl, sEl].forEach((el) => (el.textContent = "00"));
    if (headingEl) headingEl.textContent = "Hari Ini Tayangan Perdananya!";
    return;
  }
  if (headingEl) headingEl.textContent = "Menuju Hari Spesialmu";

  const totalSeconds = Math.floor(diff / 1000);
  dEl.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
  hEl.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  mEl.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  sEl.textContent = String(totalSeconds % 60).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// CONFETTI
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animating = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createParticle() {
  const colors = ["#E50914", "#FFFFFF", "#FFD166", "#46D369", "#FF6B8B", "#38BDF8"];
  return {
    x: Math.random() * canvas.width,
    y: -10,
    vx: (Math.random() - 0.5) * 4.5,
    vy: Math.random() * 3.5 + 2.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.22,
    life: 1,
    shape: Math.random() > 0.5 ? "rect" : "circle",
  };
}

function launchConfetti(count = 130) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) setTimeout(() => particles.push(createParticle()), i * 10);
  if (!animating) animateConfetti();
}

function animateConfetti() {
  animating = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.y < canvas.height + 20 && p.life > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    p.vy += 0.05;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  if (particles.length > 0) requestAnimationFrame(animateConfetti);
  else {
    animating = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// NAVBAR, GPU SCROLL PROGRESS & ZERO-REFLOW SCROLL-SPY
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progress-bar");
const musicBar = document.getElementById("music-bar");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const spySections = navLinks
  .map((a) => ({ link: a, el: document.querySelector(a.getAttribute("href")), top: 0 }))
  .filter((s) => s.el);

let cachedDocH = 1;
function cacheLayoutMetrics() {
  cachedDocH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  for (const s of spySections) s.top = s.el.offsetTop;
}
cacheLayoutMetrics();
window.addEventListener("load", cacheLayoutMetrics, { passive: true });
window.addEventListener("resize", cacheLayoutMetrics, { passive: true });

let scrollRaf = 0;
window.addEventListener("scroll", () => {
  isScrolling = true;
  clearTimeout(scrollIdleTimer);
  scrollIdleTimer = setTimeout(() => { isScrolling = false; }, 120);
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    if (musicBar) musicBar.classList.toggle("visible", y > 460);
    const ratio = Math.min(1, Math.max(0, y / cachedDocH));
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    let current = spySections[0];
    for (const s of spySections) {
      if (y + 180 >= s.top) current = s;
    }
    if (current) {
      navLinks.forEach((l) => l.classList.toggle("active", l === current.link));
    }
  });
}, { passive: true });

function toggleMobileMenu() {
  const nav = document.querySelector(".nav-links");
  const btn = document.getElementById("nav-menu-btn");
  if (!nav || !btn) return;
  const open = nav.classList.toggle("mobile-open");
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  btn.textContent = open ? "✕" : "☰";
}

// Smooth anchor click without setting scroll-behavior: smooth on <html>
navLinks.forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    const nav = document.querySelector(".nav-links");
    const btn = document.getElementById("nav-menu-btn");
    if (nav && nav.classList.contains("mobile-open")) {
      nav.classList.remove("mobile-open");
      if (btn) { btn.setAttribute("aria-expanded", "false"); btn.textContent = "☰"; }
    }
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  });
});

const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.06 });
document.querySelectorAll(".reveal").forEach((r) => obs.observe(r));

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function timeAgo(ts) {
  if (!ts) return "";
  const diff = Date.now() - ts;
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return "baru saja";
  const min = Math.floor(sec / 60);
  if (min < 60) return min + " menit lalu";
  const hr = Math.floor(min / 60);
  if (hr < 24) return hr + " jam lalu";
  const day = Math.floor(hr / 24);
  if (day < 30) return day + " hari lalu";
  return new Date(ts).toLocaleDateString("id-ID");
}

let selectedMood = "Doa Terbaik";
function pickMood(btn) {
  document.querySelectorAll(".mood-chip").forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedMood = btn.dataset.mood;
}

renderAllRails();
