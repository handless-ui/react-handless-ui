import React, { useEffect, useState } from "react";
import { useSelectList } from "../_shared/useSelectList";
import type { ComboboxOption, ComboboxProps } from "../../types/Combobox";

export default function UiCombobox(props: ComboboxProps) {
    let options: ComboboxOption[] = props.options || [];
    let disabled = Boolean(props.disabled);
    let placeholder = props.placeholder || "";

    let [value, setValue] = useState<string | undefined>(props.value);
    let [open, setOpen] = useState(false);
    let [query, setQuery] = useState("");
    let [typed, setTyped] = useState(false);

    let selected = options.find((option) => option.value === value);
    let selectedLabel = selected ? (selected.label || selected.value) : "";

    useEffect(() => {
        setValue(props.value);
        if (!typed) setQuery("");
    }, [props.value]);

    let openChange = (next: boolean) => {
        setOpen(next);
        if (!next) {
            // 关闭时把输入框内容恢复成已选项的文案，避免留下半截搜索词
            setQuery("");
            setTyped(false);
        }
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    let choose = (item: ComboboxOption) => {
        setValue(item.value);
        setTyped(false);
        setQuery("");
        if (props.onChange) props.onChange.call(null, item.value);
        openChange(false);
    };

    let filtered = query.trim()
        ? options.filter((option) => {
            let text = (option.label || option.value).toLowerCase();
            return text.indexOf(query.trim().toLowerCase()) > -1;
        })
        : options;

    let list = useSelectList({
        open,
        disabled,
        items: filtered,
        onOpenChange: openChange,
        onActivate: choose
    });

    // 过滤结果变了，把高亮拉回第一项
    useEffect(() => {
        if (open) list.setActiveIndex(filtered.length ? 0 : -1);
    }, [query, open]);

    return (<ui-combobox
        ref={list.rootRef as React.RefObject<HTMLElement>}
        class={"ui-combobox " + (open ? "open" : "closed") + (disabled ? " disabled" : "")}
        data-state={open ? "open" : "closed"}
    >
        <ui-combobox-input class="ui-combobox-input">
            <input
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={open ? list.listId : undefined}
                aria-activedescendant={list.activeDescendant}
                aria-label={props.ariaLabel}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                placeholder={placeholder}
                autoComplete="off"
                value={typed ? query : (open ? query : selectedLabel)}
                ref={list.triggerRef as unknown as React.RefObject<HTMLInputElement>}
                onFocus={() => {
                    if (disabled) return;
                    openChange(true);
                }}
                onBlur={() => {
                    if (open) openChange(false);
                }}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    let text = event.target.value;
                    setTyped(true);
                    setQuery(text);
                    if (!open) openChange(true);
                }}
                onKeyDown={list.onTriggerKeyDown}
            />
        </ui-combobox-input>

        {open ? (<ui-combobox-content
            ref={list.contentRef as React.RefObject<HTMLElement>}
            class="ui-combobox-content"
            id={list.listId}
            role="listbox"
            aria-label={props.ariaLabel}
            data-placement={list.placement}
            style={list.contentStyle}
        >{
                filtered.length ? filtered.map((option, index) => {
                    let checked = option.value === value;
                    let classes = ["ui-combobox-item", checked ? "selected" : "unselected"];
                    if (index === list.activeIndex) classes.push("active");
                    if (option.disabled) classes.push("disabled");

                    return (<ui-combobox-item
                        key={option.value}
                        id={list.itemId(index)}
                        class={classes.join(" ")}
                        role="option"
                        aria-selected={checked}
                        aria-disabled={option.disabled || undefined}
                        data-value={option.value}
                        onPointerDown={(event: React.PointerEvent) => event.preventDefault()}
                        onPointerEnter={() => {
                            if (!option.disabled) list.setActiveIndex(index);
                        }}
                        onClick={() => {
                            if (option.disabled) return;
                            choose(option);
                        }}
                    >{option.label || option.value}</ui-combobox-item>);
                }) : (<ui-combobox-empty class="ui-combobox-empty" role="status">没有匹配的选项</ui-combobox-empty>)
            }</ui-combobox-content>) : null}
    </ui-combobox>);
}
