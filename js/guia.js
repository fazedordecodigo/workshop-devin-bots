(function () {
  var THEME_KEY = "devin-guia-tema";
  var CHECK_KEY = "devin-guia-checklist";
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");

  function preferredTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      var dark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.textContent = dark ? "Tema claro" : "Tema escuro";
    }
  }

  var stored = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch (err) {
    stored = null;
  }
  applyTheme(stored === "light" || stored === "dark" ? stored : preferredTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (err) {
        /* armazenamento local indisponível */
      }
    });
  }

  document.querySelectorAll(".copy").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-copy-target");
      var node = id ? document.getElementById(id) : null;
      var text = node ? node.innerText.replace(/\n$/, "") : "";
      var done = function () {
        var previous = button.textContent;
        button.textContent = "Copiado";
        button.setAttribute("data-state", "copied");
        window.setTimeout(function () {
          button.textContent = previous === "Copiado" ? "Copiar" : "Copiar";
          button.removeAttribute("data-state");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text, done);
        });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      /* o participante ainda pode selecionar o bloco */
    }
    document.body.removeChild(area);
  }

  var checks = document.querySelectorAll("[data-check]");
  var saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(CHECK_KEY) || "{}");
  } catch (err) {
    saved = {};
  }
  checks.forEach(function (box) {
    var id = box.getAttribute("data-check");
    box.checked = Boolean(saved[id]);
    box.addEventListener("change", function () {
      saved[id] = box.checked;
      try {
        localStorage.setItem(CHECK_KEY, JSON.stringify(saved));
      } catch (err) {
        /* segue sem persistir */
      }
    });
  });

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  var sections = tocLinks
    .map(function (link) {
      var id = (link.getAttribute("href") || "").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        var current = null;
        var best = 0;
        visible.forEach(function (ratio, id) {
          if (ratio > best) {
            best = ratio;
            current = id;
          }
        });
        tocLinks.forEach(function (link) {
          var on = (link.getAttribute("href") || "") === "#" + current;
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
