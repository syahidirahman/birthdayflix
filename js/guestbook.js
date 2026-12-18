if (document.getElementById("wishes-list") && window.firebase) {
const firebaseConfig = {
  apiKey: "AIzaSyAxQ1kBpCLGQOkduLGUmGW6at-b4vBakek",
  authDomain: "birthflix-guestbook.firebaseapp.com",
  projectId: "birthflix-guestbook",
  storageBucket: "birthflix-guestbook.firebasestorage.app",
  messagingSenderId: "729608090319",
  appId: "1:729608090319:web:dcf163d6bd87c5bc42fdba",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const wishesCollection = db.collection("wishes");

window.submitWish = async function () {
  const name = document.getElementById("wish-name").value.trim();
  const text = document.getElementById("wish-text").value.trim();
  const honeypot = document.getElementById("wish-website").value.trim();

  if (honeypot !== "") return;
  if (!name || !text) {
    showToast("Isi nama dan ucapanmu dulu ya!");
    return;
  }

  const lastSubmit = localStorage.getItem("lastWishSubmit");
  if (lastSubmit) {
    const diff = Date.now() - parseInt(lastSubmit, 10);
    if (diff < 30000) {
      showToast("Tunggu " + Math.ceil((30000 - diff) / 1000) + " detik lagi sebelum kirim ucapan baru.");
      return;
    }
  }

  try {
    await wishesCollection.add({
      name: name,
      text: text,
      mood: selectedMood,
      likes: 0,
      time: firebase.firestore.FieldValue.serverTimestamp(),
    });
    localStorage.setItem("lastWishSubmit", Date.now().toString());
    document.getElementById("wish-name").value = "";
    document.getElementById("wish-text").value = "";
    launchConfetti(100);
    showToast("Ucapanmu berhasil dikirim!");
  } catch (e) {
    console.error("Gagal mengirim:", e);
    showToast("Gagal mengirim ucapan. Cek koneksi internetmu.");
  }
};

window.likeWish = async function (docId) {
  const likedWishes = JSON.parse(localStorage.getItem("likedWishes") || "[]");
  if (likedWishes.includes(docId)) {
    showToast("Kamu sudah menyukai ucapan ini ♥");
    return;
  }
  try {
    await wishesCollection.doc(docId).update({
      likes: firebase.firestore.FieldValue.increment(1),
    });
    likedWishes.push(docId);
    localStorage.setItem("likedWishes", JSON.stringify(likedWishes));
  } catch (e) {
    console.error("Gagal like:", e);
    showToast("Gagal menyukai ucapan. Coba lagi.");
  }
};

wishesCollection.orderBy("time", "desc").onSnapshot(
  (snapshot) => {
    const listEl = document.getElementById("wishes-list");
    const counterEl = document.getElementById("wish-counter");
    const likedWishes = JSON.parse(localStorage.getItem("likedWishes") || "[]");

    counterEl.textContent = snapshot.size + " Ulasan";

    if (snapshot.empty) {
      listEl.innerHTML = '<p style="color:#a1a1aa;font-size:14px;">Belum ada ucapan. Jadilah yang pertama menulis!</p>';
      return;
    }

    listEl.innerHTML = snapshot.docs.map((doc) => {
      const w = doc.data();
      const docId = doc.id;
      const safeName = escapeHtml(w.name || "Anonim");
      const initial = safeName.charAt(0).toUpperCase() || "B";
      const timeStr = w.time ? timeAgo(w.time.toDate().getTime()) : "baru saja";
      const likes = w.likes || 0;
      const isLiked = likedWishes.includes(docId);
      const moodBadge = w.mood ? `<span class="wish-mood-badge">${escapeHtml(w.mood)}</span>` : "";

      return `
        <article class="wish-card">
          <div class="wish-top">
            <div class="wish-author-wrap">
              <div class="wish-avatar">${initial}</div>
              <div>
                <div class="wish-name">${safeName}</div>
                <div class="wish-time">${timeStr}</div>
              </div>
            </div>
            ${moodBadge}
          </div>
          <div class="wish-text">${escapeHtml(w.text)}</div>
          <div class="wish-actions">
            <button class="like-btn ${isLiked ? "liked" : ""}" onclick="likeWish('${docId}')">
              <span>${isLiked ? "♥" : "♡"}</span>
              <span>${likes}</span>
            </button>
          </div>
        </article>
      `;
    }).join("");
  },
  (error) => {
    console.error("Gagal memuat snapshot:", error);
    document.getElementById("wishes-list").innerHTML =
      '<p style="color:#e50914;font-size:14px;">Gagal memuat ucapan. Periksa koneksi atau Console (F12).</p>';
  },
);
}
