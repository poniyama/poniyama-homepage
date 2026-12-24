// フッターの年
const yearEl = document.querySelector(".footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// X(Twitter)の埋め込みは重いので、RECENT ACTIVITY が近づいてから読み込む
const activity = document.querySelector(".activity-section");

function loadTwitterWidgets() {
  const s = document.createElement("script");
  s.src = "https://platform.x.com/widgets.js";
  s.async = true;
  s.charset = "utf-8";
  document.body.appendChild(s);
}

if (activity) {
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          loadTwitterWidgets();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(activity);
  } else {
    loadTwitterWidgets();
  }
}
