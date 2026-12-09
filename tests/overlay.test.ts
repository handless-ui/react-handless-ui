import { describe, it, expect, afterEach } from "vitest";
import { UiDialog, UiAlertDialog, UiDrawer, UiPopover, UiDropdownMenu, UiContextMenu, UiToast } from "../src/index";
import { mount, cleanup, click, key, $, $$, fire, h } from "./helpers";

afterEach(cleanup);

describe("UiDialog", () => {
    it("打开时输出 dialog 语义与标题关联", () => {
        mount(h(UiDialog, { open: true, title: "标题", description: "说明" }, "正文"));
        const root = document.querySelector(".ui-dialog.open") as HTMLElement;
        expect(root).not.toBeNull();
        expect(root.getAttribute("role")).toBe("dialog");
        expect(root.getAttribute("aria-modal")).toBe("true");
        const title = root.querySelector(".ui-dialog-title")!;
        expect(title.id).toBeTruthy();
        expect(root.getAttribute("aria-labelledby")).toBe(title.id);
        // Dialog 通过 Portal 挂到 body
        expect(document.body.textContent).toContain("正文");
    });

    it("Esc 关闭并回传 false", () => {
        let next: boolean | undefined;
        mount(h(UiDialog, { open: true, onOpenChange: (v: boolean) => (next = v) }));
        key(document, "Escape");
        expect(next).toBe(false);
    });

    it("点击遮罩关闭，点击内容不关闭", () => {
        let next: boolean | undefined;
        mount(h(UiDialog, { open: true, onOpenChange: (v: boolean) => (next = v) }));
        click(document.querySelector(".ui-dialog-content"));
        expect(next).toBeUndefined();
        click(document.querySelector(".ui-dialog-overlay"));
        expect(next).toBe(false);
    });

    it("closeOnEsc=false 时 Esc 无效", () => {
        let called = false;
        mount(h(UiDialog, { open: true, closeOnEsc: false, onOpenChange: () => (called = true) }));
        key(document, "Escape");
        expect(called).toBe(false);
    });
});

describe("UiAlertDialog", () => {
    it("Esc 与遮罩都不关闭", () => {
        let called = false;
        mount(h(UiAlertDialog, { open: true, title: "确认", onOpenChange: () => (called = true) }));
        const root = document.querySelector(".ui-alertdialog") as HTMLElement;
        expect(root.getAttribute("role")).toBe("alertdialog");
        key(document, "Escape");
        click(document.querySelector(".ui-alertdialog-overlay"));
        expect(called).toBe(false);
    });
});

describe("UiDrawer", () => {
    it("按方向输出类名与语义", () => {
        mount(h(UiDrawer, { open: true, placement: "left", title: "设置" }));
        const root = document.querySelector(".ui-drawer") as HTMLElement;
        expect(root).not.toBeNull();
        expect(root.getAttribute("data-placement")).toBe("left");
        expect(root.getAttribute("role")).toBe("dialog");
        expect(root.getAttribute("aria-modal")).toBe("true");
    });

    it("Esc 关闭", () => {
        let next: boolean | undefined;
        mount(h(UiDrawer, { open: true, placement: "bottom", onOpenChange: (v: boolean) => (next = v) }));
        key(document, "Escape");
        expect(next).toBe(false);
    });
});

describe("UiPopover", () => {
    it("打开时渲染内容面板并关联触发器", () => {
        mount(h(UiPopover, { open: true, trigger: "更多", ariaLabel: "气泡" }, "内容"));
        const trigger = document.querySelector("ui-popover-trigger") as HTMLElement;
        const content = document.querySelector("ui-popover-content") as HTMLElement;
        expect(trigger).not.toBeNull();
        expect(content).not.toBeNull();
        expect(content.getAttribute("role")).toBe("dialog");
        expect(content.getAttribute("aria-label")).toBe("气泡");
    });

    it("点击触发器切换打开状态", () => {
        let next: boolean | undefined;
        mount(h(UiPopover, { open: false, trigger: "更多", onOpenChange: (v: boolean) => (next = v) }, "内容"));
        click(document.querySelector("ui-popover-trigger"));
        expect(next).toBe(true);
    });
});

describe("UiDropdownMenu", () => {
    it("渲染菜单项与 menu 语义", () => {
        mount(h(UiDropdownMenu, {
            open: true,
            trigger: "菜单",
            ariaLabel: "操作",
            items: [{ key: "a", label: "编辑" }, { key: "b", label: "删除", danger: true }]
        }));
        const content = document.querySelector("ui-dropdown-content") as HTMLElement;
        expect(content.getAttribute("role")).toBe("menu");
        expect(content.getAttribute("aria-label")).toBe("操作");
        const items = $$(document.body, "ui-dropdown-item");
        expect(items.length).toBe(2);
        expect(items[1].className).toContain("danger");
    });

    it("选中项回传 key 并关闭", () => {
        let selected: string | undefined;
        let open: boolean | undefined;
        mount(h(UiDropdownMenu, {
            open: true,
            trigger: "菜单",
            items: [{ key: "a", label: "编辑" }],
            onSelect: (k: string) => (selected = k),
            onOpenChange: (v: boolean) => (open = v)
        }));
        click($$(document.body, "ui-dropdown-item")[0]);
        expect(selected).toBe("a");
        expect(open).toBe(false);
    });

    it("触发器点击展开", () => {
        let open: boolean | undefined;
        mount(h(UiDropdownMenu, {
            open: false,
            trigger: "菜单",
            items: [{ key: "a", label: "编辑" }],
            onOpenChange: (v: boolean) => (open = v)
        }));
        click(document.querySelector("ui-dropdown-trigger"));
        expect(open).toBe(true);
    });
});

describe("UiContextMenu", () => {
    const items = [{ key: "copy", label: "复制" }];

    it("右键呼出菜单并回传 open", () => {
        let open: boolean | undefined;
        const { container } = mount(h(UiContextMenu, {
            items,
            onOpenChange: (v: boolean) => (open = v)
        }, "右键区域"));
        const area = $(container, "ui-context-menu")!;
        fire(area, "contextmenu");
        expect(open).toBe(true);
    });

    it("打开时渲染菜单内容", () => {
        mount(h(UiContextMenu, { open: true, items }, "区域"));
        expect(document.querySelector("ui-context-menu-content")).not.toBeNull();
    });

    it("选中项回传 key", () => {
        let selected: string | undefined;
        mount(h(UiContextMenu, {
            open: true,
            items,
            onSelect: (k: string) => (selected = k)
        }, "区域"));
        click($$(document.body, "ui-context-menu-item")[0]);
        expect(selected).toBe("copy");
    });
});

describe("UiToast", () => {
    it("渲染 region 与 toast，error 用 assertive", () => {
        mount(h(UiToast, { open: true, duration: 0, tone: "error" }, "出错了"));
        const region = document.querySelector("ui-toast-region") as HTMLElement;
        expect(region.getAttribute("role")).toBe("status");
        expect(region.getAttribute("aria-live")).toBe("assertive");
        expect(document.querySelector("ui-toast.open")).not.toBeNull();
        expect(document.body.textContent).toContain("出错了");
    });

    it("点击关闭按钮回传 onClose", () => {
        let closed = false;
        mount(h(UiToast, { open: true, duration: 0, onClose: () => (closed = true) }, "提示"));
        click(document.querySelector("ui-toast-close"));
        expect(closed).toBe(true);
    });

    it("showClose=false 不渲染关闭按钮", () => {
        mount(h(UiToast, { open: true, duration: 0, showClose: false }, "提示"));
        expect(document.querySelector("ui-toast-close")).toBeNull();
    });
});
