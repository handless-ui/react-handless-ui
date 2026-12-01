/* react-handless-ui docs — shared interactions */
(function () {
    "use strict";

    /* ---- copy buttons: <button class="copy-btn" data-copy-target="..."> ---- */
    document.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-copy]");
        if (!btn) return;

        var scope = btn.getAttribute("data-copy");
        var text = "";

        if (scope === "self") {
            var pre = btn.closest(".code, .install");
            var code = pre && pre.querySelector("code");
            text = code ? code.innerText.replace(/^\s*\d+\s*/gm, "") : "";
        } else if (scope) {
            var el = document.querySelector(scope);
            text = el ? el.innerText : "";
        }

        if (!text) return;

        var done = function () {
            var label = btn.getAttribute("data-label") || btn.textContent;
            btn.setAttribute("data-label", label);
            btn.textContent = "已复制";
            btn.classList.add("done");
            setTimeout(function () {
                btn.textContent = label;
                btn.classList.remove("done");
            }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
        } else {
            fallback(text, done);
        }
    });

    function fallback(text, done) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
    }

    /* ---- in-page toc highlight ---- */
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-toc] a"));
    var targets = links
        .map(function (a) { return document.getElementById(a.getAttribute("href").replace("#", "")); })
        .filter(Boolean);

    if (targets.length && "IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) { a.classList.remove("current"); });
                var active = links.filter(function (a) {
                    return a.getAttribute("href") === "#" + entry.target.id;
                })[0];
                if (active) active.classList.add("current");
            });
        }, { rootMargin: "-96px 0px -70% 0px", threshold: 1 });

        targets.forEach(function (t) { observer.observe(t); });
    }

    /* ---- footer year ---- */
    document.querySelectorAll("[data-year]").forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });
})();

/* ------------------------------------------------------------
   汉堡抽屉
   ------------------------------------------------------------ */
(function () {

    var shell = document.querySelector(".topbar, .site-header");

    if (shell && !document.querySelector(".burger")) {
        var bg = document.createElement("button");
        bg.type = "button";
        bg.className = "burger";
        bg.setAttribute("aria-label", "打开目录菜单");
        bg.setAttribute("aria-expanded", "false");
        bg.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5h14M3 10h14M3 15h14"/></svg>';
        var inner = shell.querySelector(".topbar-inner, .header-inner") || shell;
        inner.appendChild(bg);
    }

    /* 把 stage 内游离的页面头（hero / pagehead）移进 main 顶部，
       让「目录树 + 内容」的两列结构保持对齐 */
    var stageEl = document.querySelector(".doc-stage");
    if (stageEl) {
        var mainEl = stageEl.querySelector("main");
        Array.prototype.slice.call(stageEl.children).forEach(function (el) {
            if (el === mainEl || el.querySelector("main")) return;
            if (el.tagName === "ASIDE" || el.classList.contains("side") ||
                el.classList.contains("sidebar") || el.classList.contains("tree")) return;
            if (mainEl) mainEl.insertBefore(el, mainEl.firstChild);
        });
    }

    var scrim = document.createElement("div");
    scrim.className = "drawer-scrim";
    scrim.hidden = true;
    document.body.appendChild(scrim);

    function closeDrawer() {
        document.body.classList.remove("drawer-open");
        scrim.hidden = true;
        var b = document.querySelector(".burger");
        if (b) b.setAttribute("aria-expanded", "false");
    }

    function openDrawer() {
        document.body.classList.add("drawer-open");
        scrim.hidden = false;
        var b = document.querySelector(".burger");
        if (b) b.setAttribute("aria-expanded", "true");
    }

    document.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest(".burger")) {
            document.body.classList.contains("drawer-open") ? closeDrawer() : openDrawer();
        }
        if (e.target === scrim) closeDrawer();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeDrawer();
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1080) closeDrawer();
    });
})();

/* 首页标记：用于 PC 单栏大气版与移动端抽屉的差异化布局 */
(function () {
    var path = location.pathname;
    if (/\/docs\/(index\.html)?$/.test(path)) {
        document.body.classList.add("home");
    }
}());
