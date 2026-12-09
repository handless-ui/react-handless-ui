import React, { useEffect, useId, useRef, useState } from "react";
import UiPortal from "../_shared/Portal";
import { useFloating } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { CascaderOption, CascaderProps } from "../../types/Cascade";

function childrenAt(options: CascaderOption[], path: string[], depth: number): CascaderOption[] {
    if (depth === 0) return options;
    let current = options;
    for (let index = 0; index < depth; index += 1) {
        let found = current.find((option) => option.value === path[index]);
        if (!found || !found.children) return [];
        current = found.children;
    }
    return current;
}

function labelsOf(options: CascaderOption[], path: string[]): string[] {
    let labels: string[] = [];
    let current = options;
    for (let index = 0; index < path.length; index += 1) {
        let found = current.find((option) => option.value === path[index]);
        if (!found) break;
        labels.push(found.label || found.value);
        current = found.children || [];
    }
    return labels;
}

/** 级联选择：多列联动，选中叶子（或开启 changeOnSelect 后的任意一级）才提交 */
export default function UiCascader(props: CascaderProps) {
    let options = props.options || [];
    let value = props.value || [];
    let disabled = Boolean(props.disabled);
    let [innerOpen, setInnerOpen] = useState(Boolean(props.open));
    let open = props.open === void 0 ? innerOpen : Boolean(props.open);
    let baseId = useId();

    useEffect(() => {
        if (props.open !== void 0) setInnerOpen(Boolean(props.open));
    }, [props.open]);

    let triggerRef = useRef<HTMLElement | null>(null);
    let contentRef = useRef<HTMLElement | null>(null);
    let [draft, setDraft] = useState<string[]>(value);

    let floating = useFloating({
        placement: "bottom-start",
        offset: 4,
        enabled: open
    });

    let roving = useRovingFocus({ orientation: "both", loop: true });

    let openChange = (next: boolean) => {
        if (props.open === void 0) setInnerOpen(next);
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    let commit = (path: string[]) => {
        if (props.onChange) props.onChange.call(null, path);
    };

    useEffect(() => {
        if (open) setDraft(value);
    }, [open]);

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

    let choose = (option: CascaderOption, depth: number) => {
        if (option.disabled) return;
        let next = draft.slice(0, depth).concat(option.value);
        let hasChildren = Boolean(option.children && option.children.length);

        if (hasChildren && !props.changeOnSelect) {
            setDraft(next);
            return;
        }

        setDraft(next);
        commit(next);

        if (!hasChildren || !props.changeOnSelect) openChange(false);
    };

    let columns: Array<{ depth: number; options: CascaderOption[] }> = [];
    let depth = 0;
    while (true) {
        let list = childrenAt(options, draft, depth);
        if (!list.length) break;
        columns.push({ depth: depth, options: list });
        depth += 1;
    }

    let selectedLabels = labelsOf(options, value);

    return (<ui-cascader class={"ui-cascader " + (open ? "open" : "closed")} data-state={open ? "open" : "closed"}>
        <ui-cascader-trigger
            ref={(element: HTMLElement | null) => {
                triggerRef.current = element;
                floating.referenceRef.current = element;
            }}
            class={"ui-cascader-trigger" + (disabled ? " disabled" : "")}
            role="combobox"
            tabindex={disabled ? -1 : 0}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? baseId + "-cascader" : undefined}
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
            {selectedLabels.length ? (<span className="ui-cascader-value">{selectedLabels.join(props.separator || " / ")}</span>) : (<span className="ui-cascader-placeholder">{props.placeholder || "请选择"}</span>)}
        </ui-cascader-trigger>

        <UiPortal>
            {open ? (<ui-cascader-content
                ref={(element: HTMLElement | null) => {
                    contentRef.current = element;
                    floating.floatingRef.current = element;
                    roving.ref.current = element;
                }}
                class="ui-cascader-content"
                id={baseId + "-cascader"}
                role="listbox"
                aria-label={props.ariaLabel}
                data-placement={floating.placement}
                style={floating.style}
                onKeyDown={roving.onKeyDown}
            >{
                    columns.map((column) => (<ui-cascader-column
                        key={column.depth}
                        class="ui-cascader-column"
                        data-depth={column.depth}
                        role="none"
                    >{
                            column.options.map((option) => {
                                let selected = draft[column.depth] === option.value;
                                return (<ui-cascader-option
                                    key={option.value}
                                    class={"ui-cascader-option" + (selected ? " selected" : "") + (option.disabled ? " disabled" : "")}
                                    role="option"
                                    tabindex={-1}
                                    data-ui-roving="true"
                                    data-value={option.value}
                                    data-depth={column.depth}
                                    aria-selected={selected}
                                    aria-disabled={option.disabled || undefined}
                                    onClick={() => choose(option, column.depth)}
                                    onKeyDown={(event: React.KeyboardEvent) => {
                                        if (event.key !== " " && event.key !== "Enter") return;
                                        event.preventDefault();
                                        choose(option, column.depth);
                                    }}
                                >{option.label || option.value}</ui-cascader-option>);
                            })
                        }</ui-cascader-column>))
                }</ui-cascader-content>) : null}
        </UiPortal>
    </ui-cascader>);
}
