import { describe, it, expect, afterEach } from "vitest";
import {
    UiSelect, UiMultiSelect, UiCombobox, UiSlider, UiOtp, UiNumberInput,
    UiTagInput, UiRating, UiFileUpload, UiMention
} from "../src/index";
import { mount, cleanup, click, key, typeInto, $, $$, h } from "./helpers";

afterEach(cleanup);

const OPTIONS = [
    { value: "a", label: "苹果" },
    { value: "b", label: "香蕉" },
    { value: "c", label: "樱桃", disabled: true }
];

describe("UiSelect", () => {
    it("关闭时 aria-expanded=false 并显示占位", () => {
        const { container } = mount(h(UiSelect, { options: OPTIONS, placeholder: "选一个", ariaLabel: "水果" }));
        const trigger = $(container, "ui-select-trigger")!;
        expect(trigger.getAttribute("role")).toBe("combobox");
        expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.textContent).toBe("选一个");
    });

    it("点击触发器展开，选中项回传值并关闭", () => {
        let next: string | undefined;
        let open: boolean | undefined;
        const { container } = mount(h(UiSelect, {
            options: OPTIONS,
            onChange: (v: string) => (next = v),
            onOpenChange: (v: boolean) => (open = v)
        }));
        click($(container, "ui-select-trigger"));
        expect(open).toBe(true);
        expect(container.querySelector("ui-select-content")).not.toBeNull();
        const items = $$(container, "ui-select-item");
        expect(items.length).toBe(3);
        click(items[1]);
        expect(next).toBe("b");
        expect(open).toBe(false);
    });

    it("禁用项不可选", () => {
        let called = false;
        const { container } = mount(h(UiSelect, { options: OPTIONS, onChange: () => (called = true) }));
        click($(container, "ui-select-trigger"));
        const disabled = $$(container, "ui-select-item")[2];
        expect(disabled.getAttribute("aria-disabled")).toBe("true");
        click(disabled);
        expect(called).toBe(false);
    });

    it("disabled 时不展开", () => {
        let called = false;
        const { container } = mount(h(UiSelect, { options: OPTIONS, disabled: true, onOpenChange: () => (called = true) }));
        const trigger = $(container, "ui-select-trigger")!;
        expect(trigger.getAttribute("aria-disabled")).toBe("true");
        expect(trigger.getAttribute("tabindex")).toBe("-1");
        click(trigger);
        expect(called).toBe(false);
    });
});

describe("UiMultiSelect", () => {
    it("勾选后回传新数组且面板保持打开", () => {
        let next: string[] | undefined;
        const { container } = mount(h(UiMultiSelect, {
            options: OPTIONS,
            value: ["a"],
            onChange: (v: string[]) => (next = v)
        }));
        click($(container, "ui-select-trigger"));
        const items = $$(container, "ui-select-item");
        expect(items[0].className).toContain("checked");
        click(items[1]);
        expect(next).toEqual(["a", "b"]);
        expect($(container, "ui-select-trigger")!.getAttribute("aria-expanded")).toBe("true");
    });
});

describe("UiCombobox", () => {
    it("输入即过滤候选", () => {
        const { container } = mount(h(UiCombobox, { options: OPTIONS }));
        const input = $(container, "ui-combobox-input input");
        typeInto(input, "香");
        expect($$(container, "ui-combobox-item").length).toBe(1);
        expect($(container, "ui-combobox-item")!.textContent).toContain("香蕉");
    });

    it("无结果时输出空状态", () => {
        const { container } = mount(h(UiCombobox, { options: OPTIONS }));
        const input = $(container, "ui-combobox-input input");
        typeInto(input, "zzz");
        expect($(container, "ui-combobox-empty")).not.toBeNull();
    });
});

describe("UiSlider", () => {
    it("方向键按步长调整并回传", () => {
        let next: number | undefined;
        const { container } = mount(h(UiSlider, {
            value: 20, min: 0, max: 100, step: 10,
            onChange: (v: number) => (next = v)
        }));
        const thumb = $(container, "ui-slider-thumb")!;
        expect(thumb.getAttribute("role")).toBe("slider");
        key(thumb, "ArrowRight");
        expect(next).toBe(30);
    });

    it("Home / End 跳到边界", () => {
        let next: number | undefined;
        const { container } = mount(h(UiSlider, { value: 50, onChange: (v: number) => (next = v) }));
        key($(container, "ui-slider-thumb"), "End");
        expect(next).toBe(100);
    });

    it("disabled 时不响应键盘", () => {
        let called = false;
        const { container } = mount(h(UiSlider, { value: 50, disabled: true, onChange: () => (called = true) }));
        const thumb = $(container, "ui-slider-thumb")!;
        expect(thumb.getAttribute("tabindex")).toBe("-1");
        key(thumb, "ArrowRight");
        expect(called).toBe(false);
    });
});

describe("UiOtp", () => {
    it("按 length 渲染输入格", () => {
        const { container } = mount(h(UiOtp, { value: "", length: 4, ariaLabel: "验证码" }));
        expect($$(container, "ui-otp-input").length).toBe(4);
        expect($(container, "ui-otp")!.getAttribute("role")).toBe("group");
        expect($(container, "ui-otp")!.getAttribute("data-length")).toBe("4");
    });

    it("输入一位后回传当前验证码", () => {
        let next: string | undefined;
        const { container } = mount(h(UiOtp, { value: "", onChange: (v: string) => (next = v) }));
        typeInto($(container, "ui-otp-input input"), "1");
        expect(next).toBe("1");
    });

    it("numeric 过滤非数字", () => {
        let next: string | undefined;
        const { container } = mount(h(UiOtp, { value: "", onChange: (v: string) => (next = v) }));
        typeInto($(container, "ui-otp-input input"), "x");
        expect(next).toBe("");
    });
});

describe("UiNumberInput", () => {
    it("点击增加 / 减少按钮步进", () => {
        let next: number | undefined;
        const { container } = mount(h(UiNumberInput, { value: 2, onChange: (v: number) => (next = v) }));
        click($(container, "ui-number-button.up"));
        expect(next).toBe(3);
        click($(container, "ui-number-button.down"));
        expect(next).toBe(2);
    });

    it("受 min / max 限制", () => {
        let next: number | undefined;
        const { container } = mount(h(UiNumberInput, { value: 10, min: 0, max: 10, onChange: (v: number) => (next = v) }));
        click($(container, "ui-number-button.up"));
        expect(next).toBe(10);
    });
});

describe("UiTagInput", () => {
    it("回车生成标签并回传数组", () => {
        let next: string[] | undefined;
        const { container } = mount(h(UiTagInput, { value: [], onChange: (v: string[]) => (next = v) }));
        const field = $(container, "ui-tag-input input")!;
        typeInto(field, "前端");
        key(field, "Enter");
        expect(next).toEqual(["前端"]);
    });

    it("按 max 截断且去重", () => {
        let next: string[] | undefined;
        const { container } = mount(h(UiTagInput, { value: ["a"], max: 2, onChange: (v: string[]) => (next = v) }));
        const field = $(container, "ui-tag-input input")!;
        typeInto(field, "b");
        key(field, "Enter");
        expect(next).toEqual(["a", "b"]);
        typeInto(field, "a");
        key(field, "Enter");
        expect(next).toEqual(["a", "b"]);
    });

    it("点击删除按钮移除标签", () => {
        let next: string[] | undefined;
        const { container } = mount(h(UiTagInput, { value: ["a", "b"], onChange: (v: string[]) => (next = v) }));
        click($(container, "ui-tag-remove"));
        expect(next).toEqual(["b"]);
    });
});

describe("UiRating", () => {
    it("渲染 slider 语义与星标", () => {
        const { container } = mount(h(UiRating, { value: 3, max: 5, ariaLabel: "评分" }));
        const root = $(container, "ui-rating")!;
        expect(root.getAttribute("role")).toBe("slider");
        expect(root.getAttribute("aria-valuenow")).toBe("3");
        expect(root.getAttribute("aria-valuemax")).toBe("5");
        expect($$(container, "ui-rating-star").length).toBe(5);
    });

    it("键盘调整分数", () => {
        let next: number | undefined;
        const { container } = mount(h(UiRating, { value: 3, onChange: (v: number) => (next = v) }));
        key($(container, "ui-rating"), "ArrowRight");
        expect(next).toBe(4);
    });

    it("readOnly 时不可聚焦且无 onChange", () => {
        let called = false;
        const { container } = mount(h(UiRating, { value: 2, readOnly: true, onChange: () => (called = true) }));
        const root = $(container, "ui-rating")!;
        expect(root.className).toContain("readonly");
        expect(root.getAttribute("tabindex")).toBe("-1");
        key(root, "ArrowRight");
        expect(called).toBe(false);
    });
});

describe("UiFileUpload", () => {
    it("选择文件后加入队列", () => {
        let next: any[] | undefined;
        const { container } = mount(h(UiFileUpload, { value: [], onChange: (v: any[]) => (next = v) }));
        const input = $(container, 'input[type="file"]') as HTMLInputElement;
        const file = new File(["x"], "a.txt", { type: "text/plain" });
        Object.defineProperty(input, "files", { value: [file], configurable: true });
        input.dispatchEvent(new Event("change", { bubbles: true }));
        expect(next && next.length).toBe(1);
        expect(next && next[0].name).toBe("a.txt");
    });

    it("超出 maxSize 的文件被拒绝", () => {
        let rejected: string | undefined;
        const { container } = mount(h(UiFileUpload, {
            value: [], maxSize: 4,
            onChange: () => undefined,
            onReject: (_f: File, reason: string) => (rejected = reason)
        }));
        const input = $(container, 'input[type="file"]') as HTMLInputElement;
        const file = new File(["12345"], "big.txt", { type: "text/plain" });
        Object.defineProperty(file, "size", { value: 5 });
        Object.defineProperty(input, "files", { value: [file], configurable: true });
        input.dispatchEvent(new Event("change", { bubbles: true }));
        expect(rejected).toBeTruthy();
    });
});

describe("UiMention", () => {
    it("输入 @ 后出现候选面板", () => {
        const { container } = mount(h(UiMention, {
            value: "",
            options: [{ value: "alice", label: "Alice" }, { value: "bob", label: "Bob" }]
        }));
        const textarea = $(container, "ui-mention textarea")!;
        typeInto(textarea, "@a");
        expect(document.querySelector("ui-mention-item")).not.toBeNull();
        const items = $$(document.body, "ui-mention-item");
        expect(items[0].textContent).toContain("Alice");
    });
});
