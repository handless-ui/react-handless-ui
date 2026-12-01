/* react-handless-ui docs — live demos (real components from dist bundle) */
(function () {
    "use strict";

    if (!window.React || !window.ReactDOM || !window.ReactHandlessUI) return;

    var h = React.createElement;
    var useState = React.useState;
    var UI = window.ReactHandlessUI;

    function readout(label, value) {
        return h("div", { className: "readout" },
            h("span", { className: "readout-k" }, label),
            h("code", null, String(value))
        );
    }

    function mount(name, render) {
        var nodes = document.querySelectorAll('[data-demo="' + name + '"]');
        Array.prototype.forEach.call(nodes, function (node) {
            ReactDOM.createRoot(node).render(render());
        });
    }

    /* ---------------- Switch ---------------- */
    mount("switch", function () {
        function Demo() {
            var state = useState(true);
            var on = state[0], setOn = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "skin-row" },
                    h("div", null,
                        h("h4", null, "夜间模式"),
                        h("p", null, "开关本身不带任何样式，状态只体现在 class 上。")
                    ),
                    h(UI.UiSwitch, {
                        value: on,
                        onChange: function (next) { setOn(next); }
                    }, h("span", { className: "sr-only" }, "夜间模式"))
                ),
                readout("onChange →", on)
            );
        }
        return h(Demo);
    });

    /* ---------------- Radio ---------------- */
    mount("radio", function () {
        function Demo() {
            var state = useState("pro");
            var value = state[0], setValue = state[1];

            var plans = [
                ["starter", "基础版", "¥ 0 / 月 · 单人项目"],
                ["pro", "专业版", "¥ 99 / 月 · 私有仓库与团队协作"],
                ["team", "团队版", "¥ 299 / 月 · 权限、审计与 SLA"]
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "plan-list" },
                    h(UI.UiRadioGroup, {
                        value: value,
                        onChange: function (next) { setValue(next); }
                    }, plans.map(function (plan) {
                        return h(UI.UiRadio, { value: plan[0], key: plan[0] },
                            h("div", { className: "plan" },
                                h("span", { className: "plan-name" }, plan[1]),
                                h("span", { className: "plan-meta" }, plan[2])
                            )
                        );
                    }))
                ),
                readout("value →", JSON.stringify(value))
            );
        }
        return h(Demo);
    });

    /* ---------------- Check ---------------- */
    mount("check", function () {
        function Demo() {
            var state = useState(["design", "code"]);
            var values = state[0], setValues = state[1];

            var tags = [
                ["design", "设计"],
                ["code", "工程"],
                ["writing", "写作"],
                ["research", "研究"]
            ];

            return h("div", { className: "demo-card" },
                h(UI.UiCheckGroup, {
                    value: values,
                    onChange: function (next) { setValues(next); }
                }, tags.map(function (tag) {
                    return h(UI.UiCheck, { value: tag[0], key: tag[0] },
                        h("span", { className: "chip" }, tag[1])
                    );
                })),
                readout("value →", JSON.stringify(values))
            );
        }
        return h(Demo);
    });

    /* ---------------- Input ---------------- */
    mount("input", function () {
        function Demo() {
            var state = useState(520.12);
            var value = state[0], setValue = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "field" },
                    h("span", { className: "field-prefix" }, "¥"),
                    h(UI.UiInput, {
                        value: value,
                        onInput: function (next) { setValue(next); },
                        format: function (input) {
                            var num = Number(input);
                            if (isNaN(num)) return input;
                            return num.toLocaleString("zh-CN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            });
                        },
                        pipe: function (next) {
                            return String(next).replace(/[^\d.]/g, "");
                        }
                    })
                ),
                h("p", { className: "demo-hint" }, "聚焦输入原始数字，失焦后按千分位格式化。"),
                readout("value →", JSON.stringify(value))
            );
        }
        return h(Demo);
    });

    /* ---------------- Popup ---------------- */
    mount("popup", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-actions" },
                    h("button", {
                        className: "btn primary",
                        onClick: function () { setOpen(true); }
                    }, "打开弹出层"),
                    h("span", { className: "demo-hint" }, "遮罩为 fixed 全屏，点击任意位置关闭。")
                ),
                h(UI.UiPopup, {
                    value: open,
                    onClick: function () { setOpen(false); }
                },
                    h("div", { className: "overlay-inner" },
                        h("div", { className: "overlay-card" },
                            h("span", { className: "tag accent" }, "POPUP"),
                            h("h4", null, "这是你自定义的内容"),
                            h("p", null, "弹出层只提供遮罩、层级与 300ms 淡入淡出，卡片长什么样完全由你决定。"),
                            h("button", {
                                className: "btn small",
                                onClick: function (event) {
                                    event.stopPropagation();
                                    setOpen(false);
                                }
                            }, "知道了")
                        )
                    )
                ),
                readout("value →", open)
            );
        }
        return h(Demo);
    });
    /* ---------------- Select ---------------- */
    mount("select", function () {
        function Demo() {
            var state = useState("nj");
            var city = state[0], setCity = state[1];

            var cities = [
                { value: "nj", label: "南京" },
                { value: "sh", label: "上海" },
                { value: "bj", label: "北京", disabled: true }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "收货城市"),
                        h("p", null, "options 数组驱动，选中后回传 value；禁用项不会被方向键选中。")
                    ),
                    h(UI.UiSelect, {
                        ariaLabel: "城市",
                        value: city,
                        options: cities,
                        onChange: function (next) { setCity(next); }
                    })
                ),
                readout("onChange →", city)
            );
        }
        return h(Demo);
    });

    /* ---------------- MultiSelect ---------------- */
    mount("multiselect", function () {
        function Demo() {
            var state = useState(["nj"]);
            var picked = state[0], setPicked = state[1];

            var cities = [
                { value: "nj", label: "南京" },
                { value: "sh", label: "上海" },
                { value: "gz", label: "广州" },
                { value: "sz", label: "深圳" }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "覆盖城市"),
                        h("p", null, "选中之后面板不会关闭，回传的是新数组。")
                    ),
                    h(UI.UiMultiSelect, {
                        ariaLabel: "城市",
                        value: picked,
                        options: cities,
                        onChange: function (next) { setPicked(next); }
                    })
                ),
                readout("onChange →", JSON.stringify(picked))
            );
        }
        return h(Demo);
    });

    /* ---------------- Combobox ---------------- */
    mount("combobox", function () {
        function Demo() {
            var state = useState("");
            var city = state[0], setCity = state[1];

            var cities = [
                { value: "nj", label: "南京" },
                { value: "sh", label: "上海" },
                { value: "gz", label: "广州" },
                { value: "sz", label: "深圳" },
                { value: "hz", label: "杭州" }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "搜索城市"),
                        h("p", null, "输入即过滤，断开焦点后恢复成已选项文案。")
                    ),
                    h(UI.UiCombobox, {
                        ariaLabel: "搜索城市",
                        placeholder: "输入城市名",
                        value: city,
                        options: cities,
                        onChange: function (next) { setCity(next); }
                    })
                ),
                readout("onChange →", city || '""')
            );
        }
        return h(Demo);
    });

    /* ---------------- Slider ---------------- */
    mount("slider", function () {
        function Demo() {
            var state = useState([20, 60]);
            var range = state[0], setRange = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "价格区间"),
                        h("p", null, "范围模式传数组；组件只给百分比变量，轨道和滑块都由 CSS 画。")
                    ),
                    h("div", { className: "slider-demo" },
                        h(UI.UiSlider, {
                            ariaLabel: "价格区间",
                            min: 0,
                            max: 100,
                            step: 5,
                            value: range,
                            onChange: function (next) { setRange(next); }
                        })
                    )
                ),
                readout("onChange →", JSON.stringify(range))
            );
        }
        return h(Demo);
    });

    /* ---------------- Otp ---------------- */
    mount("otp", function () {
        function Demo() {
            var state = useState("12");
            var code = state[0], setCode = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "短信验证码"),
                        h("p", null, "自动跳格、退格回退，支持整段粘贴。")
                    ),
                    h(UI.UiOtp, {
                        ariaLabel: "验证码",
                        length: 6,
                        value: code,
                        onChange: function (next) { setCode(next); }
                    })
                ),
                readout("onChange →", JSON.stringify(code))
            );
        }
        return h(Demo);
    });

    /* ---------------- NumberInput ---------------- */
    mount("numberinput", function () {
        function Demo() {
            var state = useState(3);
            var count = state[0], setCount = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "购买数量"),
                        h("p", null, "输入框、加减按钮与方向键共用一套步进与夹紧逻辑。")
                    ),
                    h(UI.UiNumberInput, {
                        ariaLabel: "购买数量",
                        min: 1,
                        max: 10,
                        step: 1,
                        value: count,
                        onChange: function (next) { setCount(next === undefined ? "" : next); }
                    })
                ),
                readout("onChange →", count === undefined ? "undefined" : count)
            );
        }
        return h(Demo);
    });

    /* ---------------- TagInput ---------------- */
    mount("taginput", function () {
        function Demo() {
            var state = useState(["react", "vue"]);
            var tags = state[0], setTags = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "关键词"),
                        h("p", null, "回车或逗号成词，重复标签会被忽略，最多 6 个。")
                    ),
                    h(UI.UiTagInput, {
                        ariaLabel: "关键词",
                        max: 6,
                        value: tags,
                        onChange: function (next) { setTags(next); }
                    })
                ),
                readout("onChange →", JSON.stringify(tags))
            );
        }
        return h(Demo);
    });

    /* ---------------- Rating ---------------- */
    mount("rating", function () {
        function Demo() {
            var state = useState(3.5);
            var score = state[0], setScore = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "满意度"),
                        h("p", null, "允许半星；指针按位置换算，方向键也能调整。")
                    ),
                    h(UI.UiRating, {
                        ariaLabel: "满意度",
                        allowHalf: true,
                        value: score,
                        onChange: function (next) { setScore(next); }
                    })
                ),
                readout("onChange →", score)
            );
        }
        return h(Demo);
    });

    /* ---------------- FileUpload ---------------- */
    mount("fileupload", function () {
        function Demo() {
            var state = useState([]);
            var files = state[0], setFiles = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "附件"),
                        h("p", null, "只维护队列与体积校验，不发请求；真正上传由你在 onChange 之后做。")
                    ),
                    h(UI.UiFileUpload, {
                        ariaLabel: "附件",
                        multiple: true,
                        maxCount: 3,
                        maxSize: 2 * 1024 * 1024,
                        value: files,
                        onChange: function (next) { setFiles(next); }
                    })
                ),
                readout("队列 →", files.length + " 个文件")
            );
        }
        return h(Demo);
    });

    /* ---------------- Mention ---------------- */
    mount("mention", function () {
        function Demo() {
            var state = useState("");
            var text = state[0], setText = state[1];

            var members = [
                { value: "nj", label: "南京团队" },
                { value: "sh", label: "上海团队" },
                { value: "gz", label: "广州团队" }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "协作备注"),
                        h("p", null, "输入 @ 弹出候选，回车或 Tab 把名字插入光标处。"),
                        h(UI.UiMention, {
                            ariaLabel: "备注",
                            options: members,
                            value: text,
                            onChange: function (next) { setText(next); }
                        })
                    )
                ),
                readout("onChange →", JSON.stringify(text))
            );
        }
        return h(Demo);
    });

    /* ---------------- Dialog ---------------- */
    mount("dialog", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "发布方案"),
                        h("p", null, "点按钮打开对话框：焦点进入面板，Esc 与点遮罩都能关。"),
                        h("button", {
                            className: "btn primary small",
                            type: "button",
                            onClick: function () { setOpen(true); }
                        }, "打开对话框")
                    )
                ),
                h(UI.UiDialog, {
                    open: open,
                    onOpenChange: function (next) { setOpen(next); },
                    title: "发布方案",
                    description: "发布后所有协作者都会收到通知。",
                    ariaLabel: "发布确认"
                },
                    h("p", null, "确定要现在发布吗？"),
                    h("div", { style: { display: "flex", gap: "10px", marginTop: "14px" } },
                        h("button", { className: "btn small", type: "button", onClick: function () { setOpen(false); } }, "取消"),
                        h("button", { className: "btn primary small", type: "button", onClick: function () { setOpen(false); } }, "发布")
                    )
                ),
                readout("open →", String(open))
            );
        }
        return h(Demo);
    });

    /* ---------------- AlertDialog ---------------- */
    mount("alertdialog", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];
            var result = useState("");

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "删除项目"),
                        h("p", null, "Esc 与点遮罩都不关闭，必须点面板里的按钮。"),
                        h("button", {
                            className: "btn small",
                            type: "button",
                            onClick: function () { setOpen(true); }
                        }, "删除项目")
                    )
                ),
                h(UI.UiAlertDialog, {
                    open: open,
                    onOpenChange: function (next) { setOpen(next); },
                    title: "删除项目",
                    description: "项目下的 12 个文件会一并删除，且无法恢复。"
                },
                    h("button", {
                        className: "btn small",
                        type: "button",
                        onClick: function () { result[1]("已取消"); setOpen(false); }
                    }, "取消"),
                    h("button", {
                        className: "btn small",
                        type: "button",
                        onClick: function () { result[1]("已删除"); setOpen(false); },
                        style: { color: "#c8372d" }
                    }, "确认删除")
                ),
                readout("结果 →", result[0] || "—")
            );
        }
        return h(Demo);
    });

    /* ---------------- Drawer ---------------- */
    mount("drawer", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];
            var only = useState(true);

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "筛选抽屉"),
                        h("p", null, "从右侧滑出；改成 bottom 就是移动端底部面板。"),
                        h("button", {
                            className: "btn primary small",
                            type: "button",
                            onClick: function () { setOpen(true); }
                        }, "打开抽屉")
                    )
                ),
                h(UI.UiDrawer, {
                    open: open,
                    onOpenChange: function (next) { setOpen(next); },
                    placement: "right",
                    title: "筛选条件",
                    description: "改动会立即应用到列表。"
                },
                    h("label", { style: { display: "flex", gap: "8px", padding: "6px 0" } },
                        h("input", {
                            type: "checkbox",
                            checked: only[0],
                            onChange: function (event) { only[1](event.target.checked); }
                        }),
                        "只看未读"
                    ),
                    h("button", {
                        className: "btn primary small",
                        type: "button",
                        style: { marginTop: "14px" },
                        onClick: function () { setOpen(false); }
                    }, "应用筛选")
                ),
                readout("只看未读 →", String(only[0]))
            );
        }
        return h(Demo);
    });

    /* ---------------- Popover ---------------- */
    mount("popover", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "快捷键说明"),
                        h("p", null, "点触发器打开；点面板外部或按 Esc 关闭。")
                    ),
                    h(UI.UiPopover, {
                        open: open,
                        onOpenChange: function (next) { setOpen(next); },
                        ariaLabel: "快捷键说明",
                        trigger: h("span", null, "快捷键")
                    },
                        h("p", null, "⌘ + K 打开命令面板，⌘ + S 保存，⌘ + / 查看全部快捷键。")
                    )
                ),
                readout("open →", String(open))
            );
        }
        return h(Demo);
    });

    /* ---------------- DropdownMenu ---------------- */
    mount("dropdownmenu", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];
            var last = useState("");

            var items = [
                { key: "rename", label: "重命名" },
                { key: "duplicate", label: "创建副本" },
                { key: "share", label: "分享给他人", disabled: true },
                { key: "delete", label: "删除", danger: true }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "更多操作"),
                        h("p", null, "触发器上按 ↓ 也能打开；方向键移动，Enter 选中。")
                    ),
                    h(UI.UiDropdownMenu, {
                        open: open,
                        onOpenChange: function (next) { setOpen(next); },
                        items: items,
                        ariaLabel: "更多操作",
                        trigger: h("span", null, "更多"),
                        onSelect: function (key) { last[1](key); }
                    })
                ),
                readout("onSelect →", last[0] || "—")
            );
        }
        return h(Demo);
    });

    /* ---------------- ContextMenu ---------------- */
    mount("contextmenu", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];
            var last = useState("");

            var items = [
                { key: "copy", label: "复制链接" },
                { key: "rename", label: "重命名" },
                { key: "delete", label: "删除", danger: true }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "文件操作"),
                        h("p", null, "在虚线区域内右键；键盘用 Shift + F10 呼出。"),
                        h(UI.UiContextMenu, {
                            open: open,
                            onOpenChange: function (next) { setOpen(next); },
                            items: items,
                            ariaLabel: "文件操作",
                            onSelect: function (key) { last[1](key); }
                        },
                            h("div", { className: "context-demo" }, "右键这里")
                        )
                    )
                ),
                readout("onSelect →", last[0] || "—")
            );
        }
        return h(Demo);
    });

    /* ---------------- Toast ---------------- */
    mount("toast", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];
            var count = 0;

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "保存提示"),
                        h("p", null, "出现后约 2.6 秒自动消失，也会通过 aria-live 播报。"),
                        h("button", {
                            className: "btn primary small",
                            type: "button",
                            onClick: function () { setOpen(true); }
                        }, "保存")
                    )
                ),
                h(UI.UiToast, {
                    open: open,
                    onClose: function () { setOpen(false); },
                    tone: "success",
                    placement: "top-right",
                    duration: 2600
                }, "已保存到「我的方案」"),
                readout("open →", String(open))
            );
        }
        return h(Demo);
    });


    /* ---------------- Collapsible ---------------- */
    mount("collapsible", function () {
        function Demo() {
            var state = useState(false);
            var open = state[0], setOpen = state[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "高级设置"),
                        h("p", null, "点触发器或用 Enter / Space 展开，内容关闭时会被移除。"),
                        h(UI.UiCollapsible, {
                            open: open,
                            onOpenChange: function (next) { setOpen(next); },
                            trigger: h("span", null, "高级设置"),
                            ariaLabel: "高级设置"
                        }, h("p", null, "只有展开时这段说明才会出现：缓存策略、并发上限、重试次数都在这里调。"))
                    )
                ),
                readout("open →", String(open))
            );
        }
        return h(Demo);
    });

    /* ---------------- Accordion ---------------- */
    mount("accordion", function () {
        function Demo() {
            var state = useState(["account"]);
            var value = state[0], setValue = state[1];

            var items = [
                { key: "account", title: "账号与安全" },
                { key: "notify", title: "通知设置" },
                { key: "billing", title: "账单与发票" }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "设置分组"),
                        h("p", null, "multiple 开启后可以同时展开多项；触发器之间用上下键移动。"),
                        h(UI.UiAccordion, {
                            items: items,
                            value: value,
                            multiple: true,
                            onChange: function (next) { setValue(next); }
                        }, function (item, open) {
                            if (!open) return null;
                            return h("p", null, item.title + "：这里是该分组的说明与开关。");
                        })
                    )
                ),
                readout("展开项 →", JSON.stringify(value))
            );
        }
        return h(Demo);
    });

    /* ---------------- Tabs ---------------- */
    mount("tabs", function () {
        function Demo() {
            var state = useState("overview");
            var value = state[0], setValue = state[1];

            var items = [
                { key: "overview", label: "概览" },
                { key: "activity", label: "动态" },
                { key: "settings", label: "设置" },
                { key: "billing", label: "账单", disabled: true }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "项目视图"),
                        h("p", null, "左右键移动即切换，Home / End 跳首尾。"),
                        h(UI.UiTabs, {
                            items: items,
                            value: value,
                            onChange: function (next) { setValue(next); },
                            ariaLabel: "项目视图"
                        }, function (item) {
                            return h("p", null, item.label + "：这里是对应的内容。");
                        })
                    )
                ),
                readout("当前标签 →", value)
            );
        }
        return h(Demo);
    });

    /* ---------------- Tree ---------------- */
    mount("tree", function () {
        function Demo() {
            var state = useState(["docs"]);
            var value = state[0], setValue = state[1];

            var items = [
                {
                    key: "src", label: "src", children: [
                        { key: "components", label: "components" },
                        { key: "utils", label: "utils" }
                    ]
                },
                { key: "docs", label: "docs" },
                { key: "readme", label: "README.md" }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "项目文件"),
                        h("p", null, "点有子节点的行是展开，Enter 选中；多选请开 multiple。"),
                        h(UI.UiTree, {
                            items: items,
                            value: value,
                            onSelect: function (next) { setValue(next); },
                            defaultExpanded: ["src"],
                            ariaLabel: "项目文件"
                        })
                    )
                ),
                readout("选中 →", JSON.stringify(value))
            );
        }
        return h(Demo);
    });

    /* ---------------- VirtualList ---------------- */
    mount("virtuallist", function () {
        function Demo() {
            var rows = [];
            for (var index = 0; index < 3000; index += 1) rows.push("第 " + (index + 1) + " 条操作日志");

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "3000 行日志"),
                        h("p", null, "只渲染视口附近的行，DOM 数量与数据量无关。"),
                        h(UI.UiVirtualList, {
                            items: rows,
                            height: 260,
                            itemHeight: 36,
                            ariaLabel: "操作日志",
                            renderItem: function (item) { return h("span", null, String(item)); }
                        })
                    )
                ),
                readout("总行数 →", String(rows.length))
            );
        }
        return h(Demo);
    });

    /* ---------------- InfiniteScroll ---------------- */
    mount("infinitescroll", function () {
        function Demo() {
            var state = useState(Array.from({ length: 20 }, function (_, index) { return index; }));
            var rows = state[0], setRows = state[1];
            var loadingState = useState(false);
            var loading = loadingState[0], setLoading = loadingState[1];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row wide" },
                    h("div", null,
                        h("h4", null, "动态流"),
                        h("p", null, "滚到底部自动加载；loading 为 true 时不会重复触发。"),
                        h(UI.UiInfiniteScroll, {
                            height: 240,
                            loading: loading,
                            ariaLabel: "动态流",
                            onLoadMore: function () {
                                setLoading(true);
                                setTimeout(function () {
                                    setRows(function (list) { return list.concat(list.length); });
                                    setLoading(false);
                                }, 600);
                            }
                        }, rows.map(function (row) { return h("div", { key: row }, "第 " + (row + 1) + " 条"); }))
                    )
                ),
                readout("已加载 →", rows.length + " 条")
            );
        }
        return h(Demo);
    });

    /* ---------------- Cascader ---------------- */
    mount("cascader", function () {
        function Demo() {
            var state = useState([]);
            var path = state[0], setPath = state[1];

            var options = [
                {
                    value: "js", label: "江苏", children: [
                        { value: "nj", label: "南京" },
                        { value: "sz", label: "苏州" }
                    ]
                },
                { value: "zj", label: "浙江", children: [{ value: "hz", label: "杭州" }] }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "地区"),
                        h("p", null, "点到有子节点的层级只展开下一列，点到叶子才提交。")
                    ),
                    h(UI.UiCascader, {
                        options: options,
                        value: path,
                        onChange: function (next) { setPath(next); },
                        placeholder: "选择地区",
                        ariaLabel: "地区"
                    })
                ),
                readout("提交路径 →", JSON.stringify(path))
            );
        }
        return h(Demo);
    });

    /* ---------------- TreeSelect ---------------- */
    mount("treeselect", function () {
        function Demo() {
            var state = useState("");
            var value = state[0], setValue = state[1];

            var options = [
                {
                    key: "product", label: "产品部", children: [
                        { key: "design", label: "设计组" },
                        { key: "pm", label: "产品组" }
                    ]
                },
                { key: "tech", label: "技术部", children: [{ key: "fe", label: "前端组" }] }
            ];

            return h("div", { className: "demo-card" },
                h("div", { className: "demo-row" },
                    h("div", null,
                        h("h4", null, "所属部门"),
                        h("p", null, "点有子节点的行是展开，点叶子才选中并收起。")
                    ),
                    h(UI.UiTreeSelect, {
                        options: options,
                        value: value,
                        onSelect: function (next) { setValue(next); },
                        defaultExpanded: ["product"],
                        placeholder: "选择部门",
                        ariaLabel: "部门"
                    })
                ),
                readout("选中 →", value || "—")
            );
        }
        return h(Demo);
    });

})();
