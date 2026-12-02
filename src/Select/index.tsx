import React, { useEffect, useState } from "react";
import { useSelectList } from "../_shared/useSelectList";
import type { SelectOption, SelectProps } from "../../types/Select";

export default function UiSelect(props: SelectProps) {
    let options: SelectOption[] = props.options || [];
    let disabled = Boolean(props.disabled);
    let placeholder = props.placeholder || "请选择";

    let [value, setValue] = useState<string | undefined>(props.value);
    useEffect(() => {
        setValue(props.value);
    }, [props.value]);

    let [open, setOpen] = useState(Boolean(props.open));
    useEffect(() => {
        setOpen(Boolean(props.open));
    }, [props.open]);

    let openChange = (next: boolean) => {
        setOpen(next);
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    let select = (item: SelectOption) => {
        setValue(item.value);
        if (props.onChange) props.onChange.call(null, item.value);
        openChange(false);
    };

    let list = useSelectList({ open, disabled, items: options, onOpenChange: openChange, onActivate: select });

    let current = options.find((option) => option.value === value);

    return (<ui-select
        ref={list.rootRef as React.RefObject<HTMLElement>}
        class={"ui-select " + (open ? "open" : "closed") + (disabled ? " disabled" : "")}
        data-state={open ? "open" : "closed"}
    >
        <ui-select-trigger
            ref={list.triggerRef as React.RefObject<HTMLElement>}
            class={"ui-select-trigger " + (current ? "filled" : "placeholder")}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? list.listId : undefined}
            aria-activedescendant={list.activeDescendant}
            aria-label={props.ariaLabel}
            aria-disabled={disabled || undefined}
            tabindex={disabled ? -1 : 0}
            onClick={() => {
                if (disabled) return;
                openChange(!open);
            }}
            onKeyDown={list.onTriggerKeyDown}
        >{props.children ? props.children : (current ? (current.label || current.value) : placeholder)}</ui-select-trigger>

        {open ? (<ui-select-content
            ref={list.contentRef as React.RefObject<HTMLElement>}
            class="ui-select-content"
            id={list.listId}
            role="listbox"
            aria-label={props.ariaLabel}
            data-placement={list.placement}
            style={list.contentStyle}
        >{
                options.map((option, index) => {
                    let classes = ["ui-select-item"];
                    classes.push(option.value === value ? "selected" : "unselected");
                    if (index === list.activeIndex) classes.push("active");
                    if (option.disabled) classes.push("disabled");

                    return (<ui-select-item
                        key={option.value}
                        id={list.itemId(index)}
                        class={classes.join(" ")}
                        role="option"
                        aria-selected={option.value === value}
                        aria-disabled={option.disabled || undefined}
                        data-value={option.value}
                        data-state={option.value === value ? "selected" : "unselected"}
                        onPointerDown={(event: React.PointerEvent) => event.preventDefault()}
                        onPointerEnter={() => {
                            if (!option.disabled) list.setActiveIndex(index);
                        }}
                        onClick={() => {
                            if (option.disabled) return;
                            select(option);
                        }}
                    >{option.label || option.value}</ui-select-item>);
                })
            }</ui-select-content>) : null}
    </ui-select>);
}
