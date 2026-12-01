/* Runtime loader
 * 本地调试（file://、localhost、127.0.0.1）优先用项目自身的构建产物；
 * 线上（GitHub Pages 等）走 CDN，失败自动降级到备用源。
 * 需要强制走 CDN 时，在地址后加 ?cdn=1。
 */
(function () {
    "use strict";

    var script = document.currentScript;
    var base = (script && script.getAttribute("data-base")) || "";
    var demo = (script && script.getAttribute("data-demo")) || "assets/js/demos.js";

    var isLocal =
        location.protocol === "file:" ||
        /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname);
    var forceCdn = /[?&]cdn=1/.test(location.search);
    var preferLocal = isLocal && !forceCdn;

    /* [npm 包名, 版本, 包内路径, 本地相对路径]
       自家包写成 "latest"：始终取 npm 上最后一个正式版本，发新版本后不用回来改这里。
       框架（react / react-dom / vue）锁固定版本：React 19 起已不再提供 UMD 构建，
       跟着 latest 走会直接 404。 */
    var DEPS = [
        ["react", "18.3.1", "umd/react.production.min.js", "../node_modules/react/umd/react.production.min.js"],
        ["react-dom", "18.3.1", "umd/react-dom.production.min.js", "../node_modules/react-dom/umd/react-dom.production.min.js"],
        ["react-handless-ui", "latest", "dist/react-handless-ui.iife.js", "../dist/react-handless-ui.iife.js"]
    ];

    /* 依次尝试：unpkg → jsdelivr → npmmirror
       （npmmirror 的 /files 走白名单，本站这三个库不在名单内，只作为最后兜底） */
    function cdnList(pkg, version, path) {
        return [
            "https://unpkg.com/" + pkg + "@" + version + "/" + path,
            "https://cdn.jsdelivr.net/npm/" + pkg + "@" + version + "/" + path,
            "https://registry.npmmirror.com/" + pkg + "/" + version + "/files/" + path
        ];
    }

    function inject(src, ok, fail) {
        var el = document.createElement("script");
        el.src = src;
        el.async = false;
        el.onload = ok;
        el.onerror = fail;
        document.head.appendChild(el);
    }

    var queue = DEPS.slice();

    function next() {
        if (!queue.length) {
            inject(base + demo, function () {}, function () {
                console.warn("[docs] demo bundle failed to load:", base + demo);
            });
            return;
        }

        var dep = queue.shift();
        var local = dep[3] ? [base + dep[3]] : [];
        var remote = cdnList(dep[0], dep[1], dep[2]);
        var list = preferLocal ? local.concat(remote) : remote;

        (function tryNext(i) {
            if (i >= list.length) {
                console.error("[docs] cannot load runtime:", dep[0]);
                return;
            }
            inject(list[i], next, function () {
                console.warn("[docs] retry runtime:", dep[0], list[i]);
                tryNext(i + 1);
            });
        })(0);
    }

    next();
})();
