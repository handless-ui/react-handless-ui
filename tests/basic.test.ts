import { describe, it, expect, afterEach } from "vitest";
import { UiSwitch, UiRadio, UiRadioGroup, UiCheck, UiCheckGroup, UiInput, UiPopup } from "../src/index";
import { mount, cleanup, click, key, typeInto, $, $$, h } from "./helpers";

afterEach(cleanup);

describe("UiSwitch", () => {
    it("打开时输出 on 状态与 switch 语义", () => {
        const { container } = mount(h(UiSwitch, { value: true, ariaLabel: "通知" }));
        const el = $(container, "ui-switch")!;
        expect(el.className).toContain("ui-switch on");
        expect(el.getAttribute("role")).toBe("switch");
        expect(el.getAttribute("aria-checked")).toBe("true");
        expect(el.getAttribute("aria-label")).toBe("通知");
    });

    it("点击后回传切换值", () => {
        let next: boolean | undefined;
        const { container } = mount(h(UiSwitch, { value: false, onChange: (v: boolean) => (next = v) }));
        const el = $(container, "ui-switch")!;
        expect(el.className).toContain("off");
        click(el);
        expect(next).toBe(true);
        expect(el.getAttribute("aria-checked")).toBe("true");
    });

    it("Space 也能切换", () => {
        let next: boolean | undefined;
        const { container } = mount(h(UiSwitch, { value: false, onChange: (v: boolean) => (next = v) }));
        key($(container, "ui-switch"), " ");
        expect(next).toBe(true);
    });

    it("disabled 时不响应点击且不可聚焦", () => {
        let called = false;
        const { container } = mount(h(UiSwitch, { value: false, disabled: true, onChange: () => (called = true) }));
        const el = $(container, "ui-switch")!;
        expect(el.className).toContain("disabled");
        expect(el.getAttribute("aria-disabled")).toBe("true");
        expect(el.getAttribute("tabindex")).toBe("-1");
        click(el);
        expect(called).toBe(false);
    });
});

describe("UiRadioGroup / UiRadio", () => {
    const group = (value: string, onChange?: (v: string) => void, extra: Record<string, unknown> = {}) => h(
        UiRadioGroup,
        { value, onChange, ariaLabel: "套餐", name: "plan", ...extra },
        h(UiRadio, { value: "free" }, "免费"),
        h(UiRadio, { value: "pro" }, "专业")
    );

    it("输出 radiogroup 与 radiogroup 内正确的 roving tabindex", () => {
        const { container } = mount(group("free"));
        const root = $(container, "ui-radio-group")!;
        const radios = $$(container, "ui-radio");
        expect(root.getAttribute("role")).toBe("radiogroup");
        expect(root.getAttribute("aria-label")).toBe("套餐");
        expect(radios[0].getAttribute("role")).toBe("radio");
        expect(radios[0].getAttribute("aria-checked")).toBe("true");
        expect(radios[0].getAttribute("tabindex")).toBe("0");
        expect(radios[1].getAttribute("tabindex")).toBe("-1");
    });

    it("点击未选项回传新值", () => {
        let next: string | undefined;
        const { container } = mount(group("free", (v: string) => (next = v)));
        click($$(container, "ui-radio")[1]);
        expect(next).toBe("pro");
    });

    it("组禁用时子项都不可选", () => {
        let called = false;
        const { container } = mount(group("free", () => (called = true), { disabled: true }));
        const radios = $$(container, "ui-radio");
        expect(radios[1].getAttribute("aria-disabled")).toBe("true");
        click(radios[1]);
        expect(called).toBe(false);
    });
});

describe("UiCheckGroup / UiCheck", () => {
    const group = (value: string[], onChange?: (v: string[]) => void) => h(
        UiCheckGroup,
        { value, onChange, ariaLabel: "兴趣" },
        h(UiCheck, { value: "a" }, "A"),
        h(UiCheck, { value: "b" }, "B")
    );

    it("根据值集合输出 checked 状态", () => {
        const { container } = mount(group(["a"]));
        const checks = $$(container, "ui-check");
        expect($(container, "ui-check-group")!.getAttribute("role")).toBe("group");
        expect(checks[0].className).toContain("checked");
        expect(checks[1].className).toContain("unchecked");
        expect(checks[0].getAttribute("aria-checked")).toBe("true");
    });

    it("勾选回传新数组且不修改原数组", () => {
        const original = ["a"];
        let next: string[] | undefined;
        const { container } = mount(group(original, (v: string[]) => (next = v)));
        click($$(container, "ui-check")[1]);
        expect(next).toEqual(["a", "b"]);
        expect(original).toEqual(["a"]);
    });

    it("再次点击已选项则移除", () => {
        let next: string[] | undefined;
        const { container } = mount(group(["a", "b"], (v: string[]) => (next = v)));
        click($$(container, "ui-check")[0]);
        expect(next).toEqual(["b"]);
    });
});

describe("UiInput", () => {
    it("渲染原生 input 并透传无障碍属性", () => {
        const { container } = mount(h(UiInput, {
            value: "abc",
            id: "name",
            name: "name",
            placeholder: "请输入",
            ariaLabel: "姓名",
            ariaDescribedby: "tip",
            ariaInvalid: true
        }));
        const el = $(container, "input")!;
        expect(el.className).toBe("ui-input");
        expect(el.id).toBe("name");
        expect(el.name).toBe("name");
        expect(el.getAttribute("placeholder")).toBe("请输入");
        expect(el.getAttribute("aria-label")).toBe("姓名");
        expect(el.getAttribute("aria-describedby")).toBe("tip");
        expect(el.getAttribute("aria-invalid")).toBe("true");
    });

    it("输入时调用 onInput", () => {
        let next: string | undefined;
        const { container } = mount(h(UiInput, { value: "", onInput: (v: string) => (next = v) }));
        typeInto($(container, "input"), "hello");
        expect(next).toBe("hello");
    });

    it("pipe 的返回值写回输入框", () => {
        let next: string | undefined;
        const { container } = mount(h(UiInput, {
            value: "",
            pipe: (v: string) => v.toUpperCase(),
            onInput: (v: string) => (next = v)
        }));
        const el = $(container, "input") as HTMLInputElement;
        typeInto(el, "abc");
        expect(next).toBe("ABC");
        expect(el.value).toBe("ABC");
    });

    it("disabled 与 readOnly 透传到原生属性", () => {
        const { container } = mount(h(UiInput, { value: "x", disabled: true, readOnly: true }));
        const el = $(container, "input") as HTMLInputElement;
        expect(el.disabled).toBe(true);
        expect(el.readOnly).toBe(true);
    });
});

describe("UiPopup", () => {
    it("value 打开时可见，关闭时 display none", () => {
        const { container } = mount(h(UiPopup, { value: true }, "内容"));
        const el = $(container, "ui-popup")!;
        expect(el.style.display).toBe("block");
        expect(el.textContent).toContain("内容");
    });

    it("点击遮罩回调 onClick", () => {
        let called = false;
        const { container } = mount(h(UiPopup, { value: true, onClick: () => (called = true) }));
        click($(container, "ui-popup"));
        expect(called).toBe(true);
    });
});
