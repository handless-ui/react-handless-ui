import { useRef } from "react";

/**
 * 组内键盘导航（roving tabindex）的公共逻辑。
 *
 * 约定：参与导航的子项必须带 `data-ui-roving` 属性，
 * 且把 `aria-disabled="true"` 的元素视为不可聚焦。
 * 组件只负责「焦点移动 + 通知」，具体要不要顺带选中由调用方决定。
 */
export type RovingOrientation = "horizontal" | "vertical" | "both";

export interface RovingFocusOptions {
    /** 方向键的方向：横向组用左右，纵向用上下，both 四个方向都认 */
    orientation?: RovingOrientation;
    /** 走到头之后是否回到另一端 */
    loop?: boolean;
    /** 焦点移动后回调，通常用来把「获得焦点」变成「选中」 */
    onMove?: (element: HTMLElement, index: number) => void;
}

const ITEM_SELECTOR = "[data-ui-roving]";

function collectItems(root: HTMLElement | null): HTMLElement[] {
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter((element) => {
        if (element.getAttribute("aria-disabled") === "true") return false;
        if (element.hasAttribute("disabled")) return false;
        return true;
    });
}

export function useRovingFocus(options: RovingFocusOptions = {}) {
    let { orientation = "horizontal", loop = true, onMove } = options;
    let ref = useRef<HTMLElement | null>(null);

    let focusItem = (element: HTMLElement, index: number) => {
        element.focus();
        if (onMove) onMove(element, index);
    };

    let onKeyDown = (event: React.KeyboardEvent) => {
        let items = collectItems(ref.current);
        if (!items.length) return;

        let current = items.findIndex((element) => element === document.activeElement);

        let steps: Array<{ key: string; step: 1 | -1 }> = [];
        if (orientation === "vertical") {
            steps.push({ key: "ArrowDown", step: 1 }, { key: "ArrowUp", step: -1 });
        } else if (orientation === "horizontal") {
            steps.push({ key: "ArrowRight", step: 1 }, { key: "ArrowLeft", step: -1 });
        } else {
            steps.push(
                { key: "ArrowRight", step: 1 },
                { key: "ArrowLeft", step: -1 },
                { key: "ArrowDown", step: 1 },
                { key: "ArrowUp", step: -1 }
            );
        }

        if (event.key === "Home") {
            event.preventDefault();
            focusItem(items[0], 0);
            return;
        }
        if (event.key === "End") {
            event.preventDefault();
            focusItem(items[items.length - 1], items.length - 1);
            return;
        }

        let matched = steps.find((item) => item.key === event.key);
        if (!matched) return;

        event.preventDefault();

        let from = current;
        if (from < 0) {
            // 焦点还没落在任何子项上：往前后退一步，让下一次计算落到第一个/最后一个
            from = matched.step === 1 ? -1 : 0;
        }

        let next = from + matched.step;
        if (loop) {
            next = (next + items.length) % items.length;
        } else if (next < 0 || next >= items.length) {
            return;
        }

        focusItem(items[next], next);
    };

    return { ref, onKeyDown };
}
