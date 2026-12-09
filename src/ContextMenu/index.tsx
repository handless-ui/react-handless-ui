import React, { useEffect, useId, useRef, useState } from "react";
import UiPortal from "../_shared/Portal";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { ContextMenuProps } from "../../types/Menu";

export default function UiContextMenu(props: ContextMenuProps) {
    let open = Boolean(props.open);
    let items = props.items || [];
    let baseId = useId();

    let [position, setPosition] = useState({ x: 0, y: 0 });
    let rootRef = useRef<HTMLElement | null>(null);
    let roving = useRovingFocus({ orientation: "vertical", loop: true });

    let openChange = (next: boolean) => {
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    let openAt = (x: number, y: number) => {
        setPosition({ x, y });
        openChange(true);
    };

    let choose = (key: string) => {
        if (props.onSelect) props.onSelect.call(null, key);
        openChange(false);
    };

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
            if (roving.ref.current && roving.ref.current.contains(event.target as Node)) return;
            openChange(false);
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            openChange(false);
            if (rootRef.current) rootRef.current.focus();
        };

        document.addEventListener("pointerdown", onPointerDown, true);
        document.addEventListener("keydown", onKeyDown, true);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("keydown", onKeyDown, true);
        };
    }, [open]);

    return (<ui-context-menu
        ref={rootRef as React.RefObject<HTMLElement>}
        class={"ui-context-menu " + (open ? "open" : "closed")}
        data-state={open ? "open" : "closed"}
        tabindex={0}
        aria-label={props.ariaLabel}
        onContextMenu={(event: React.MouseEvent) => {
            event.preventDefault();
            openAt(event.clientX, event.clientY);
        }}
        onKeyDown={(event: React.KeyboardEvent) => {
            // 键盘呼出：Shift+F10 或右侧菜单键
            if (event.key === "F10" && event.shiftKey || event.key === "ContextMenu") {
                event.preventDefault();

                let root = rootRef.current;
                if (!root) return;
                let rect = root.getBoundingClientRect();
                openAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
        }}
    >
        {props.children}

        <UiPortal>
            {open ? (<ui-context-menu-content
                ref={(element: HTMLElement | null) => {
                    roving.ref.current = element;
                }}
                class="ui-context-menu-content"
                id={baseId + "-context-menu"}
                role="menu"
                aria-label={props.ariaLabel}
                style={{ position: "fixed", left: position.x, top: position.y }}
                onKeyDown={roving.onKeyDown}
            >{
                    items.map((item) => (<ui-context-menu-item
                        key={item.key}
                        class={"ui-context-menu-item " + (item.danger ? "danger" : "") + (item.disabled ? " disabled" : "")}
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
                    >{item.label}</ui-context-menu-item>))
                }</ui-context-menu-content>) : null}
        </UiPortal>
    </ui-context-menu>);
}
