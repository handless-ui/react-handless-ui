import React, { useEffect, useId, useRef, useState } from "react";
import UiPortal from "../_shared/Portal";
import { useFloating } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { TreeNodeData } from "../../types/Tree";
import type { TreeSelectProps } from "../../types/Cascade";

function findLabel(items: TreeNodeData[], key: string): string {
    for (let index = 0; index < items.length; index += 1) {
        if (items[index].key === key) return items[index].label;
        if (items[index].children) {
            let nested = findLabel(items[index].children as TreeNodeData[], key);
            if (nested) return nested;
        }
    }
    return "";
}

/** 树形下拉选择：触发器 + 面板里的一棵可选树 */
export default function UiTreeSelect(props: TreeSelectProps) {
    let options = props.options || [];
    let disabled = Boolean(props.disabled);
    let [innerOpen, setInnerOpen] = useState(Boolean(props.open));
    let open = props.open === void 0 ? innerOpen : Boolean(props.open);
    let baseId = useId();

    useEffect(() => {
        if (props.open !== void 0) setInnerOpen(Boolean(props.open));
    }, [props.open]);

    let triggerRef = useRef<HTMLElement | null>(null);
    let contentRef = useRef<HTMLElement | null>(null);
    let roving = useRovingFocus({ orientation: "vertical", loop: false });

    let [expanded, setExpanded] = useState<string[]>(props.defaultExpanded || []);

    let floating = useFloating({
        placement: "bottom-start",
        offset: 4,
        enabled: open
    });

    let openChange = (next: boolean) => {
        if (props.open === void 0) setInnerOpen(next);
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    useEffect(() => {
        if (!open || typeof document === "undefined") return;

        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.current && triggerRef.current.contains(target)) return;
            if (contentRef.current && contentRef.current.contains(target)) return;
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

    let toggle = (key: string) => {
        setExpanded(expanded.indexOf(key) > -1 ? expanded.filter((item) => item !== key) : expanded.concat(key));
    };

    let choose = (node: TreeNodeData) => {
        let hasChildren = Boolean(node.children && node.children.length);
        if (hasChildren) {
            toggle(node.key);
            return;
        }
        if (props.onSelect) props.onSelect.call(null, node.key);
        openChange(false);
        if (triggerRef.current) triggerRef.current.focus();
    };

    let renderNodes = (list: TreeNodeData[], depth: number): React.ReactNode => list.map((node) => {
        let hasChildren = Boolean(node.children && node.children.length);
        let isOpen = expanded.indexOf(node.key) > -1;

        return (<ui-tree-select-item key={node.key} class="ui-tree-select-item" data-depth={depth} role="none">
            <ui-tree-select-node
                class={"ui-tree-select-node" + (node.key === props.value ? " selected" : "") + (isOpen ? " open" : "")}
                role="treeitem"
                aria-level={depth + 1}
                aria-expanded={hasChildren ? isOpen : undefined}
                aria-selected={node.key === props.value}
                data-ui-roving="true"
                data-key={node.key}
                data-has-children={hasChildren ? "true" : "false"}
                tabindex={-1}
                onClick={() => choose(node)}
            >
                {hasChildren ? (<ui-tree-select-toggle class="ui-tree-select-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</ui-tree-select-toggle>) : (<ui-tree-select-toggle class="ui-tree-select-toggle empty" aria-hidden="true"></ui-tree-select-toggle>)}
                <ui-tree-select-label class="ui-tree-select-label">{node.label}</ui-tree-select-label>
            </ui-tree-select-node>
            {hasChildren && isOpen ? (<ui-tree-select-group class="ui-tree-select-group" role="group">
                {renderNodes(node.children as TreeNodeData[], depth + 1)}
            </ui-tree-select-group>) : null}
        </ui-tree-select-item>);
    });

    let label = props.value ? findLabel(options, props.value) : "";

    return (<ui-tree-select class={"ui-tree-select " + (open ? "open" : "closed")} data-state={open ? "open" : "closed"}>
        <ui-tree-select-trigger
            ref={(element: HTMLElement | null) => {
                triggerRef.current = element;
                floating.referenceRef.current = element;
            }}
            class={"ui-tree-select-trigger" + (disabled ? " disabled" : "")}
            role="combobox"
            tabindex={disabled ? -1 : 0}
            aria-haspopup="tree"
            aria-expanded={open}
            aria-controls={open ? baseId + "-tree-select" : undefined}
            aria-disabled={disabled || undefined}
            aria-label={props.ariaLabel}
            onClick={() => { if (!disabled) openChange(!open); }}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (disabled) return;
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
        >
            {label ? (<span className="ui-tree-select-value">{label}</span>) : (<span className="ui-tree-select-placeholder">{props.placeholder || "请选择"}</span>)}
            <span className="ui-tree-select-arrow" aria-hidden="true">▾</span>
        </ui-tree-select-trigger>

        <UiPortal>
            {open ? (<ui-tree-select-content
                ref={(element: HTMLElement | null) => {
                    contentRef.current = element;
                    floating.floatingRef.current = element;
                    roving.ref.current = element;
                }}
                class="ui-tree-select-content"
                id={baseId + "-tree-select"}
                role="tree"
                aria-label={props.ariaLabel}
                data-placement={floating.placement}
                style={floating.style}
                onKeyDown={(event: React.KeyboardEvent) => {
                    let element = document.activeElement as HTMLElement | null;
                    let key = element && element.getAttribute("data-key") ? element.getAttribute("data-key") as string : "";
                    let hasChildren = element && element.getAttribute("data-has-children") === "true";

                    if (key && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
                        let isOpen = element && element.getAttribute("aria-expanded") === "true";
                        if (event.key === "ArrowRight" && hasChildren && !isOpen) {
                            event.preventDefault();
                            toggle(key);
                            return;
                        }
                        if (event.key === "ArrowLeft" && isOpen) {
                            event.preventDefault();
                            toggle(key);
                            return;
                        }
                    }

                    if (key && (event.key === " " || event.key === "Enter")) {
                        event.preventDefault();
                        let nodes: TreeNodeData[] = [];
                        let walk = (list: TreeNodeData[]) => list.forEach((node) => {
                            nodes.push(node);
                            if (node.children && expanded.indexOf(node.key) > -1) walk(node.children as TreeNodeData[]);
                        });
                        walk(options);
                        let node = nodes.find((item) => item.key === key);
                        if (node) choose(node);
                        return;
                    }

                    roving.onKeyDown(event);
                }}
            >{renderNodes(options, 0)}</ui-tree-select-content>) : null}
        </UiPortal>
    </ui-tree-select>);
}
