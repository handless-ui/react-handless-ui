/**
 * React 组件测试辅助：把组件挂到 jsdom 里，并统一 act / 事件派发 / 清理。
 * 测试用 createElement 而不是 JSX，避免依赖 jsx 编译配置。
 */
import * as React from "react";
import { createRoot, type Root } from "react-dom/client";
import * as TestUtils from "react-dom/test-utils";

const act: (fn: () => void) => void = (React as any).act || (TestUtils as any).act;

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

type Mounted = { container: HTMLElement; root: Root; update: (node: React.ReactElement) => void };

const mounted: Mounted[] = [];

export const h = React.createElement;

export function mount(node: React.ReactElement): Mounted {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root: Root = createRoot(container);
    act(() => root.render(node));
    const entry: Mounted = {
        container,
        root,
        update(next: React.ReactElement) {
            act(() => root.render(next));
        }
    };
    mounted.push(entry);
    return entry;
}

export function cleanup() {
    while (mounted.length) {
        const entry = mounted.pop()!;
        act(() => entry.root.unmount());
        entry.container.remove();
    }
    document.body.innerHTML = "";
}

export function click(el: Element | null) {
    if (!el) throw new Error("click: element not found");
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

export function pointer(el: Element | null, type: "pointerdown" | "pointermove" | "pointerup", clientX = 0) {
    if (!el) throw new Error("pointer: element not found");
    act(() => {
        const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX });
        el.dispatchEvent(event);
    });
}

export function key(el: Element | Document | null, name: string, init: KeyboardEventInit = {}) {
    if (!el) throw new Error("key: element not found");
    act(() => {
        el.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true, ...init }));
    });
}

export function typeInto(el: Element | null, value: string) {
    if (!el) throw new Error("typeInto: element not found");
    const input = el as HTMLInputElement | HTMLTextAreaElement;
    // React 用 valueTracker 拦截受控输入的 change 事件：必须走原型 setter 才能让 React 感知变化
    const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")!.set!;
    act(() => {
        setter.call(input, value);
        if (typeof input.setSelectionRange === "function") input.setSelectionRange(value.length, value.length);
        input.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

export function fire(el: Element | null, type: string) {
    if (!el) throw new Error("fire: element not found");
    act(() => {
        el.dispatchEvent(new Event(type, { bubbles: true }));
    });
}

export function $(container: ParentNode, selector: string): HTMLElement | null {
    return container.querySelector(selector) as HTMLElement | null;
}

export function $$(container: ParentNode, selector: string): HTMLElement[] {
    return Array.from(container.querySelectorAll(selector)) as HTMLElement[];
}
