import React, { useEffect, useState } from "react";
import { useSelectList } from "../_shared/useSelectList";
import type { MultiSelectOption, MultiSelectProps } from "../../types/MultiSelect";

function sameValues(current: string[], next: string[]) {
    if (current.length !== next.length) return false;
    for (let index = 0; index < current.length; index += 1) {
        if (current[index] !== next[index]) return false;
    }
    return true;
}

export default function UiMultiSelect(props: MultiSelectProps) {
    let options: MultiSelectOption[] = props.options || [];
    let disabled = Boolean(props.disabled);
    let placeholder = props.placeholder || "请选择";

    let [values, setValues] = useState<string[]>(props.value ? props.value.slice() : []);
    useEffect(() => {
        let next = props.value ? props.value.slice() : [];
        setValues((current) => (sameValues(current, next) ? current : next));
    }, [props.value]);

    let [open, setOpen] = useState(Boolean(props.open));
    useEffect(() => {
        setOpen(Boolean(props.open));
    }, [props.open]);

    let openChange = (next: boolean) => {
        setOpen(next);
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    // 多选不关闭面板，选中/取消后继续留在列表里
    let toggle = (item: MultiSelectOption) => {
        let next = values.indexOf(item.value) > -1
            ? values.filter((value) => value !== item.value)
            : values.concat(item.value);

        setValues(next);
        if (props.onChange) props.onChange.call(null, next.slice());
    };

    let list = useSelectList({ open, disabled, items: options, onOpenChange: openChange, onActivate: toggle });

    let selectedOptions = options.filter((option) => values.indexOf(option.value) > -1);
    let summary = selectedOptions.map((option) => option.label || option.value).join("、");

    return (<ui-select
        ref={list.rootRef as React.RefObject<HTMLElement>}
        class={"ui-multi-select " + (open ? "open" : "closed") + (disabled ? " disabled" : "")}
        data-state={open ? "open" : "closed"}
    >
        <ui-select-trigger
            ref={list.triggerRef as React.RefObject<HTMLElement>}
            class={"ui-select-trigger " + (selectedOptions.length ? "filled" : "placeholder")}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? list.listId : undefined}
            aria-activedescendant={list.activeDescendant}
            aria-label={props.ariaLabel}
            aria-disabled={disabled || undefined}
            aria-multiselectable="true"
            tabindex={disabled ? -1 : 0}
            data-count={values.length}
            onClick={() => {
                if (disabled) return;
                openChange(!open);
            }}
            onKeyDown={list.onTriggerKeyDown}
        >{props.children ? props.children : (selectedOptions.length ? summary : placeholder)}</ui-select-trigger>

        {open ? (<ui-select-content
            ref={list.contentRef as React.RefObject<HTMLElement>}
            class="ui-select-content"
            id={list.listId}
            role="listbox"
            aria-label={props.ariaLabel}
            aria-multiselectable="true"
            data-placement={list.placement}
            style={list.contentStyle}
        >{
                options.map((option, index) => {
                    let checked = values.indexOf(option.value) > -1;
                    let classes = ["ui-select-item", checked ? "checked" : "unchecked"];
                    if (index === list.activeIndex) classes.push("active");
                    if (option.disabled) classes.push("disabled");

                    return (<ui-select-item
                        key={option.value}
                        id={list.itemId(index)}
                        class={classes.join(" ")}
                        role="option"
                        aria-selected={checked}
                        aria-disabled={option.disabled || undefined}
                        data-value={option.value}
                        data-state={checked ? "checked" : "unchecked"}
                        onPointerDown={(event: React.PointerEvent) => event.preventDefault()}
                        onPointerEnter={() => {
                            if (!option.disabled) list.setActiveIndex(index);
                        }}
                        onClick={() => {
                            if (option.disabled) return;
                            toggle(option);
                        }}
                    >{option.label || option.value}</ui-select-item>);
                })
            }</ui-select-content>) : null}
    </ui-select>);
}
