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

// X(Twitter)の埋め込みは1件ごとにiframeが立ち上がり重いので、
// ボタンを押したときだけ widgets.js を読み込む(それまでは本文テキストのみ表示)
const loadBtn = document.querySelector(".embed-load");

if (loadBtn) {
  loadBtn.addEventListener("click", () => {
    loadBtn.disabled = true;
    loadBtn.textContent = "読み込み中…";

    // カード幅に合わせた埋め込みサイズにする(スマホでもはみ出さない)
    const width = Math.min(340, track.clientWidth - 8);
    track.querySelectorAll(".twitter-tweet").forEach((q) => q.setAttribute("data-width", width));
    track.querySelectorAll(".activity-card").forEach((c) => c.classList.add("is-embedded"));

    const s = document.createElement("script");
    s.src = "https://platform.x.com/widgets.js";
    s.async = true;
    s.charset = "utf-8";
    s.onload = () => loadBtn.remove();
    s.onerror = () => {
      track.querySelectorAll(".activity-card").forEach((c) => c.classList.remove("is-embedded"));
      loadBtn.disabled = false;
      loadBtn.textContent = "読み込みに失敗しました。もう一度試す";
    };
    document.body.appendChild(s);
  });
}
