import { useEffect, useRef } from "react";

/**
 * 焦点管理：进入容器时聚焦第一个可聚焦元素，Tab 在容器内循环，离开时把焦点还回去。
 *
 * 做成 hook 而不是组件，是为了不额外包一层 DOM——无头组件不该偷偷改结构。
 */
const FOCUSABLE = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[contenteditable='true']",
    "[tabindex]:not([tabindex='-1'])"
].join(",");

export interface FocusScopeOptions {
    /** 是否把 Tab 锁在容器内，默认 true */
    trapped?: boolean;
    /** 是否在挂载时自动聚焦容器内第一个可聚焦元素，默认 true */
    autoFocus?: boolean;
    /** 卸载后是否把焦点还给打开前的元素，默认 true */
    restoreFocus?: boolean;
}

function focusables(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((element) => {
        if (element.hasAttribute("disabled")) return false;
        if (element.getAttribute("aria-hidden") === "true") return false;
        return true;
    });
}

export function useFocusScope(ref: React.RefObject<HTMLElement | null>, options: FocusScopeOptions = {}) {
    let { trapped = true, autoFocus = true, restoreFocus = true } = options;
    let previous = useRef<HTMLElement | null>(null);

    useEffect(() => {
        let root = ref.current;
        if (!root || typeof document === "undefined") return;

        previous.current = document.activeElement as HTMLElement | null;

        if (autoFocus) {
            let list = focusables(root);
            if (list.length) list[0].focus();
            else {
                root.tabIndex = -1;
                root.focus();
            }
        }

        let onKeyDown = (event: KeyboardEvent) => {
            if (!trapped || event.key !== "Tab") return;
            let list = focusables(root);
            if (!list.length) {
                event.preventDefault();
                return;
            }

            let first = list[0];
            let last = list[list.length - 1];
            let active = document.activeElement as HTMLElement | null;

            if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
            } else if (event.shiftKey && (active === first || !root.contains(active))) {
                event.preventDefault();
                last.focus();
            }
        };

        root.addEventListener("keydown", onKeyDown);

        return () => {
            root.removeEventListener("keydown", onKeyDown);
            if (restoreFocus && previous.current && previous.current !== document.body) {
                previous.current.focus();
            }
        };
    }, [ref, trapped, autoFocus, restoreFocus]);
}
