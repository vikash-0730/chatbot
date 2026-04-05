// widget.js

(function () {
  // chatbot container create
  const container = document.createElement("div");
  container.id = "chatbot-root";
  document.body.appendChild(container);

  // style (optional basic)
  container.style.position = "fixed";
  container.style.bottom = "20px";
  container.style.right = "20px";
  container.style.zIndex = "9999";

  // React app load karo
  const script = document.createElement("script");
  script.src = "https://yourdomain.com/static/js/main.js"; // 🔥 apna build link daalna
  script.defer = true;

  document.body.appendChild(script);

})();