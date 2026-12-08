import React, { useEffect, useId, useRef } from "react";
import UiPortal from "../_shared/Portal";
import { useFloating } from "../_shared/useFloating";
import type { PopoverProps } from "../../types/Popover";

export default function UiPopover(props: PopoverProps) {
    let open = Boolean(props.open);
    let baseId = useId();
    let contentId = baseId + "-popover";

    let triggerRef = useRef<HTMLElement | null>(null);
    let contentRef = useRef<HTMLElement | null>(null);

    let floating = useFloating({
        placement: props.placement || "bottom-start",
        offset: props.offset === void 0 ? 6 : props.offset,
        enabled: open
    });

    let close = () => {
        if (props.onOpenChange) props.onOpenChange.call(null, false);
    };

    // 内容在 Portal 里，不在触发器子树内，所以自己判断「两边之外」
    useEffect(() => {
        if (!open || typeof document === "undefined") return;

        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.current && triggerRef.current.contains(target)) return;
            if (contentRef.current && contentRef.current.contains(target)) return;
            close();
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            close();
        };

        document.addEventListener("pointerdown", onPointerDown, true);
        document.addEventListener("keydown", onKeyDown, true);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("keydown", onKeyDown, true);
        };
    }, [open]);

    return (<ui-popover class={"ui-popover " + (open ? "open" : "closed")} data-state={open ? "open" : "closed"}>
        <ui-popover-trigger
            ref={(element: HTMLElement | null) => {
                triggerRef.current = element;
                floating.referenceRef.current = element;
            }}
            class="ui-popover-trigger"
            role="button"
            tabindex={0}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? contentId : undefined}
            onClick={() => {
                if (props.onOpenChange) props.onOpenChange.call(null, !open);
            }}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    if (props.onOpenChange) props.onOpenChange.call(null, !open);
                }
            }}
        >{props.trigger}</ui-popover-trigger>

        <UiPortal>
            {open ? (<ui-popover-content
                ref={(element: HTMLElement | null) => {
                    contentRef.current = element;
                    floating.floatingRef.current = element;
                }}
                class="ui-popover-content"
                id={contentId}
                role="dialog"
                aria-label={props.ariaLabel}
                data-placement={floating.placement}
                style={floating.style}
            >{props.children}</ui-popover-content>) : null}
        </UiPortal>
    </ui-popover>);
}
