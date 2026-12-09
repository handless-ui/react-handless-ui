import React, { useEffect, useId, useRef } from "react";
import UiPortal from "../_shared/Portal";
import { useFloating } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { DropdownMenuProps } from "../../types/Menu";

export default function UiDropdownMenu(props: DropdownMenuProps) {
    let open = Boolean(props.open);
    let items = props.items || [];
    let baseId = useId();

    let triggerRef = useRef<HTMLElement | null>(null);
    let roving = useRovingFocus({ orientation: "vertical", loop: true });

    let floating = useFloating({
        placement: props.placement || "bottom-start",
        offset: 6,
        enabled: open
    });

    let openChange = (next: boolean) => {
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    let choose = (key: string) => {
        if (props.onSelect) props.onSelect.call(null, key);
        openChange(false);
        if (triggerRef.current) triggerRef.current.focus();
    };

    // 打开后把焦点送到第一项，菜单才有「菜单感」
    useEffect(() => {
        if (!open) return;
        let timer = setTimeout(() => {
            let content = roving.ref.current;
            if (!content) return;
            let first = content.querySelector<HTMLElement>("[data-ui-roving]");
            if (first) first.focus();
        }, 0);

        return () => clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open || typeof document === "undefined") return;

        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.current && triggerRef.current.contains(target)) return;
            if (roving.ref.current && roving.ref.current.contains(target)) return;
            openChange(false);
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            openChange(false);
            if (triggerRef.current) triggerRef.current.focus();
        };

        document.addEventListener("pointerdown", onPointerDown, true);
        document.addEventListener("keydown", onKeyDown, true);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("keydown", onKeyDown, true);
        };
    }, [open]);

    return (<ui-dropdown class={"ui-dropdown " + (open ? "open" : "closed")} data-state={open ? "open" : "closed"}>
        <ui-dropdown-trigger
            ref={(element: HTMLElement | null) => {
                triggerRef.current = element;
                floating.referenceRef.current = element;
            }}
            class="ui-dropdown-trigger"
            role="button"
            tabindex={0}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={open ? baseId + "-menu" : undefined}
            onClick={() => openChange(!open)}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    if (!open) openChange(true);
                    return;
                }

                if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    openChange(!open);
                }
            }}
        >{props.trigger}</ui-dropdown-trigger>

        <UiPortal>
            {open ? (<ui-dropdown-content
                ref={(element: HTMLElement | null) => {
                    roving.ref.current = element;
                    floating.floatingRef.current = element;
                }}
                class="ui-dropdown-content"
                id={baseId + "-menu"}
                role="menu"
                aria-label={props.ariaLabel}
                data-placement={floating.placement}
                style={floating.style}
                onKeyDown={roving.onKeyDown}
            >{
                    items.map((item) => (<ui-dropdown-item
                        key={item.key}
                        class={"ui-dropdown-item " + (item.danger ? "danger" : "") + (item.disabled ? " disabled" : "")}
                        role="menuitem"
                        tabindex={-1}
                        data-ui-roving="true"
                        data-key={item.key}
                        aria-disabled={item.disabled || undefined}
                        onClick={() => {
                            if (item.disabled) return;
                            choose(item.key);
                        }}
                        onKeyDown={(event: React.KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                choose(item.key);
                            }
                        }}
                    >{item.label}</ui-dropdown-item>))
                }</ui-dropdown-content>) : null}
        </UiPortal>
    </ui-dropdown>);
}
