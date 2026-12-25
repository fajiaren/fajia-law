/* ==========================================================================
   语言切换按钮（中文界面的轻量版）
   中文页面不再预载 i18n-data.js / i18n.js；这里只注入右上角「中/EN」按钮，
   点击后写 localStorage 并重载，英文页面才按需载入词典与 i18n.js。
   ========================================================================== */
(function () {
  "use strict";
  var KEY = "fj-lang";
  function inject() {
    if (document.getElementById("fj-lang-btn")) return;
    var btn = document.createElement("button");
    btn.id = "fj-lang-btn";
    btn.type = "button";
    btn.className = "fj-lang-btn";
    btn.title = "中文 / English";
    btn.setAttribute("aria-label", "Switch language 切换语言");
    btn.innerHTML = '<span class="fj-lang-zh">中</span><i>/</i><span class="fj-lang-en">EN</span>';
    btn.addEventListener("click", function () {
      try { localStorage.setItem(KEY, "en"); } catch (e) { }
      try {
        var u = new URL(location.href);
        u.searchParams.delete("lang");
        location.replace(u.href);
      } catch (e) { location.reload(); }
    });
    document.body.appendChild(btn);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject);
  else inject();
})();
