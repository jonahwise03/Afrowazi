/* Loads shared navbar and footer into every page. */
(function () {
  var script = document.currentScript;
  var root = script && script.src
    ? script.src.replace(/assets\/js\/layout\.js(?:\?.*)?$/, "")
    : "";

  function ensureStylesheet(href) {
    var file = href.split("/").pop();
    if (document.querySelector('link[href*="' + file + '"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = root + href;
    document.head.appendChild(link);
  }

  ensureStylesheet("assets/css/site-chrome.css");
  ensureStylesheet("assets/css/style2.css");

  if (!document.querySelector('link[href*="font-awesome"]')) {
    var icons = document.createElement("link");
    icons.rel = "stylesheet";
    icons.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";
    document.head.appendChild(icons);
  }

  function mount(id, file) {
    var slot = document.getElementById(id);
    if (!slot) return Promise.resolve();
    return fetch(root + file)
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load " + file);
        return response.text();
      })
      .then(function (html) {
        slot.outerHTML = html;
      });
  }

  function bindChrome() {
    var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".site-nav a[href]").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (href && href === page) link.classList.add("is-active");
    });

    var btn = document.getElementById("menu-btn");
    var menu = document.getElementById("mobile-menu");
    if (!btn || !menu || btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  Promise.all([
    mount("site-navbar", "partials/navbar.html"),
    mount("site-footer", "partials/footer.html")
  ]).then(bindChrome).catch(function (error) {
    console.error(error);
  });
})();
