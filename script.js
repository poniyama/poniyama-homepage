// フッターの年
const yearEl = document.querySelector(".footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ACTIVITIES: ＋を開いたときに、その投稿だけXの埋め込みを読み込む。
// (閉じている間は iframe も widgets.js も読み込まないので軽い)
let widgetsPromise = null;

function loadWidgets() {
  if (widgetsPromise) return widgetsPromise;
  widgetsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://platform.x.com/widgets.js";
    s.async = true;
    s.charset = "utf-8";
    s.onload = () => resolve(window.twttr);
    s.onerror = () => {
      widgetsPromise = null; // 次に開いたときに再試行できるようにする
      reject(new Error("widgets.js failed to load"));
    };
    document.body.appendChild(s);
  });
  return widgetsPromise;
}

document.querySelectorAll(".act-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open || item.dataset.embedded) return;
    item.dataset.embedded = "1";

    const body = item.querySelector(".act-body");
    const quote = body.querySelector(".x-tweet");
    if (!quote) return;

    // 埋め込み幅(スマホでは画面幅に収める)
    quote.setAttribute("data-width", Math.min(550, body.clientWidth));
    quote.classList.remove("x-tweet");
    quote.classList.add("twitter-tweet");

    loadWidgets()
      .then((twttr) => twttr.ready(() => twttr.widgets.load(body)))
      .catch(() => {
        // 失敗したら本文テキストの表示のまま、もう一度開けば再試行する
        quote.classList.remove("twitter-tweet");
        quote.classList.add("x-tweet");
        delete item.dataset.embedded;
      });
  });
});
