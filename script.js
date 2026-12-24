// フッターの年
const yearEl = document.querySelector(".footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// X(Twitter)の埋め込みは1件ごとにiframeが立ち上がり重いので、
// ボタンを押したときだけ widgets.js を読み込む(それまでは本文テキストのみ表示)
const loadBtn = document.querySelector(".embed-load");

if (loadBtn) {
  loadBtn.addEventListener("click", () => {
    loadBtn.disabled = true;
    loadBtn.textContent = "読み込み中…";

    const s = document.createElement("script");
    s.src = "https://platform.x.com/widgets.js";
    s.async = true;
    s.charset = "utf-8";
    s.onload = () => loadBtn.remove();
    s.onerror = () => {
      loadBtn.disabled = false;
      loadBtn.textContent = "読み込みに失敗しました。もう一度試す";
    };
    document.body.appendChild(s);
  });
}
