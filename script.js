// フッターの年
const yearEl = document.querySelector(".footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// RECENT ACTIVITY: 矢印ボタンで横スクロール
const track = document.querySelector(".activity-track");
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = track.querySelector(".activity-card");
    const step = card ? card.offsetWidth + 14 : 300;
    track.scrollBy({ left: Number(btn.dataset.dir) * step, behavior: "smooth" });
  });
});

// X(Twitter)の埋め込みを自動で読み込む。
// 画面の上部表示を邪魔しないよう、ページ表示後に widgets.js を読み込む。
function loadEmbeds() {
  // カード幅に合わせた埋め込みサイズにする(スマホでもはみ出さない)
  const width = Math.min(340, track.clientWidth - 8);
  track.querySelectorAll(".twitter-tweet").forEach((q) => q.setAttribute("data-width", width));
  track.querySelectorAll(".activity-card").forEach((c) => c.classList.add("is-embedded"));

  const s = document.createElement("script");
  s.src = "https://platform.x.com/widgets.js";
  s.async = true;
  s.charset = "utf-8";
  // 読み込みに失敗したら、本文テキストのカード表示のままにする
  s.onerror = () => {
    track.querySelectorAll(".activity-card").forEach((c) => c.classList.remove("is-embedded"));
  };
  document.body.appendChild(s);
}

if (track) {
  if (document.readyState === "complete") loadEmbeds();
  else window.addEventListener("load", loadEmbeds);
}
