import { describe, it, expect, afterEach } from "vitest";
import { UiCollapsible, UiAccordion, UiTabs } from "../src/index";
import { mount, cleanup, click, key, $, $$, h } from "./helpers";

afterEach(cleanup);

describe("UiCollapsible", () => {
    it("关闭时只有触发器，输出 aria-expanded=false", () => {
        const { container } = mount(h(UiCollapsible, { open: false, trigger: "展开" }, "内容"));
        const root = $(container, "ui-collapsible")!;
        expect(root.className).toContain("closed");
        expect($(container, "ui-collapsible-trigger")!.getAttribute("aria-expanded")).toBe("false");
        expect(container.querySelector("ui-collapsible-content")).toBeNull();
    });

    it("打开时渲染 region 并建立 aria-controls 关联", () => {
        const { container } = mount(h(UiCollapsible, { open: true, trigger: "展开", ariaLabel: "面板" }, "内容"));
        const trigger = $(container, "ui-collapsible-trigger")!;
        const content = $(container, "ui-collapsible-content")!;
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(trigger.getAttribute("aria-controls")).toBe(content.id);
        expect(content.getAttribute("role")).toBe("region");
        expect(content.getAttribute("aria-label")).toBe("面板");
    });

    it("点击与键盘都能请求切换", () => {
        let next: boolean | undefined;
        const { container } = mount(h(UiCollapsible, { open: false, trigger: "展开", onOpenChange: (v: boolean) => (next = v) }));
        click($(container, "ui-collapsible-trigger"));
        expect(next).toBe(true);
        key($(container, "ui-collapsible-trigger"), "Enter");
        expect(next).toBe(true);
    });

    it("disabled 时不响应", () => {
        let called = false;
        const { container } = mount(h(UiCollapsible, { open: false, trigger: "展开", disabled: true, onOpenChange: () => (called = true) }));
        const trigger = $(container, "ui-collapsible-trigger")!;
        expect(trigger.getAttribute("tabindex")).toBe("-1");
        click(trigger);
        expect(called).toBe(false);
    });
});

describe("UiAccordion", () => {
    const items = [
        { key: "a", title: "第一项" },
        { key: "b", title: "第二项" },
        { key: "c", title: "禁用项", disabled: true }
    ];
    const render = (value: string[], extra: Record<string, unknown> = {}) => h(
        UiAccordion,
        { items, value, ...extra },
        (item: any, open: boolean) => `内容-${item.key}-${open}`
    );

    it("输出 item / trigger / panel 结构与 ARIA", () => {
        const { container } = mount(render(["a"]));
        const root = $(container, "ui-accordion")!;
        expect(root.getAttribute("role")).toBe("presentation");
        const triggers = $$(container, "ui-accordion-trigger");
        expect(triggers.length).toBe(3);
        expect(triggers[0].getAttribute("aria-expanded")).toBe("true");
        expect(triggers[1].getAttribute("aria-expanded")).toBe("false");
        const panel = $(container, "ui-accordion-panel")!;
        expect(panel.textContent).toBe("内容-a-true");
    });

    it("点击展开另一项（单开模式只保留一个）", () => {
        let next: string[] | undefined;
        const { container } = mount(render(["a"], { onChange: (v: string[]) => (next = v) }));
        click($$(container, "ui-accordion-trigger")[1]);
        expect(next).toEqual(["b"]);
    });

    it("multiple 时可同时展开", () => {
        let next: string[] | undefined;
        const { container } = mount(render(["a"], { multiple: true, onChange: (v: string[]) => (next = v) }));
        click($$(container, "ui-accordion-trigger")[1]);
        expect(next).toEqual(["a", "b"]);
    });

    it("禁用项不可展开", () => {
        let called = false;
        const { container } = mount(render([], { onChange: () => (called = true) }));
        click($$(container, "ui-accordion-trigger")[2]);
        expect(called).toBe(false);
    });
});

describe("UiTabs", () => {
    const items = [
        { key: "a", label: "标签一" },
        { key: "b", label: "标签二" },
        { key: "c", label: "禁用", disabled: true }
    ];
    const render = (value: string, extra: Record<string, unknown> = {}) => h(
        UiTabs,
        { items, value, ...extra },
        (item: any) => `面板-${item.key}`
    );

    it("输出 tablist / tab / tabpanel 语义且只渲染激活面板", () => {
        const { container } = mount(render("a", { ariaLabel: "视图" }));
        const list = $(container, "ui-tabs-list")!;
        expect(list.getAttribute("role")).toBe("tablist");
        expect(list.getAttribute("aria-label")).toBe("视图");
        const triggers = $$(container, "ui-tabs-trigger");
        expect(triggers[0].getAttribute("role")).toBe("tab");
        expect(triggers[0].getAttribute("aria-selected")).toBe("true");
        expect($$(container, "ui-tabs-panel").length).toBe(1);
        expect($(container, "ui-tabs-panel")!.textContent).toBe("面板-a");
    });

    it("点击标签切换并回传 key", () => {
        let next: string | undefined;
        const mounted = mount(render("a", { onChange: (k: string) => (next = k) }));
        const { container } = mounted;
        click($$(container, "ui-tabs-trigger")[1]);
        expect(next).toBe("b");
        // Tabs 是受控组件：panel 跟随 value，父级回写后才切换
        mounted.update(render(next!));
        expect($(container, "ui-tabs-panel")!.textContent).toBe("面板-b");
    });

    it("方向键在标签间移动并选中", () => {
        let next: string | undefined;
        const { container } = mount(render("a", { onChange: (k: string) => (next = k) }));
        const first = $$(container, "ui-tabs-trigger")[0];
        first.focus();
        key(first, "ArrowRight");
        expect(next).toBe("b");
    });

    it("禁用标签点击无效", () => {
        let called = false;
        const { container } = mount(render("a", { onChange: () => (called = true) }));
        click($$(container, "ui-tabs-trigger")[2]);
        expect(called).toBe(false);
    });
});
