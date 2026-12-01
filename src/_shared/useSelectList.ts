import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useFloating } from "./useFloating";
import { useDismissable } from "./useDismissable";

/**
 * 下拉类组件（Select / MultiSelect / Combobox）共用的列表逻辑：
 * 开关态、当前高亮项、键盘导航、外部点击关闭、浮层定位、ARIA 关联。
 *
 * 选中之后做什么由调用方决定，这里只管「高亮哪一项」和「什么时候触发选中」。
 */
export interface SelectItemData {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface SelectListOptions {
    open: boolean;
    disabled?: boolean;
    items: SelectItemData[];
    onOpenChange: (open: boolean) => void;
    onActivate: (item: SelectItemData) => void;
}

export function useSelectList(options: SelectListOptions) {
    let { open, disabled = false, items, onOpenChange, onActivate } = options;

    let rootRef = useRef<HTMLElement | null>(null);
    let [activeIndex, setActiveIndex] = useState(-1);
    let baseId = useId();

    let floating = useFloating({
        placement: "bottom-start",
        offset: 4,
        enabled: open && !disabled
    });

    useDismissable({
        enabled: open,
        ref: rootRef,
        onDismiss: () => onOpenChange(false)
    });

    // 可选项（跳过禁用项）的下标集合，方向键只在里面游走
    let enabledIndexes = useMemo(
        () => items.map((item, index) => (item.disabled ? -1 : index)).filter((index) => index > -1),
        [items]
    );

    useEffect(() => {
        setActiveIndex(open ? (enabledIndexes.length ? enabledIndexes[0] : -1) : -1);
    }, [open]);

    let move = (step: 1 | -1) => {
        if (!enabledIndexes.length) return;
        let current = enabledIndexes.indexOf(activeIndex);
        let next = current < 0
            ? (step === 1 ? 0 : enabledIndexes.length - 1)
            : (current + step + enabledIndexes.length) % enabledIndexes.length;
        setActiveIndex(enabledIndexes[next]);
    };

    let edge = (where: "first" | "last") => {
        if (!enabledIndexes.length) return;
        setActiveIndex(where === "first" ? enabledIndexes[0] : enabledIndexes[enabledIndexes.length - 1]);
    };

    let activate = (index: number) => {
        let item = items[index];
        if (!item || item.disabled) return;
        onActivate(item);
    };

    let onTriggerKeyDown = useCallback((event: React.KeyboardEvent) => {
        if (disabled) return;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                if (!open) onOpenChange(true);
                else move(1);
                break;
            case "ArrowUp":
                event.preventDefault();
                if (!open) onOpenChange(true);
                else move(-1);
                break;
            case "Home":
                if (!open) return;
                event.preventDefault();
                edge("first");
                break;
            case "End":
                if (!open) return;
                event.preventDefault();
                edge("last");
                break;
            case "Enter":
                if (!open) {
                    event.preventDefault();
                    onOpenChange(true);
                    break;
                }
                // 交给外层的 onKeyDown（Combobox 需要先处理输入）
                event.preventDefault();
                if (activeIndex > -1) activate(activeIndex);
                break;
            case " ":
                if (!open) {
                    event.preventDefault();
                    onOpenChange(true);
                }
                break;
            case "Escape":
                if (!open) return;
                onOpenChange(false);
                break;
            case "Tab":
                if (open) onOpenChange(false);
                break;
            default:
                break;
        }
    }, [disabled, open, activeIndex, onOpenChange, items]);

    let itemId = (index: number) => `${baseId}-item-${index}`;
    let listId = `${baseId}-list`;
    let activeDescendant = open && activeIndex > -1 ? itemId(activeIndex) : undefined;

    return {
        rootRef,
        triggerRef: floating.referenceRef,
        contentRef: floating.floatingRef,
        contentStyle: floating.style,
        placement: floating.placement,
        update: floating.update,
        listId,
        itemId,
        activeDescendant,
        activeIndex,
        setActiveIndex,
        onTriggerKeyDown,
        activate
    };
}
