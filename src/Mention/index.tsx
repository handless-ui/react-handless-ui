import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { useFloating } from "../_shared/useFloating";
import { useDismissable } from "../_shared/useDismissable";
import type { MentionOption, MentionProps } from "../../types/Mention";

interface MentionState {
    open: boolean;
    query: string;
    start: number;
    caret: number;
    indexes: number[];
    active: number;
}

let emptyState: MentionState = { open: false, query: "", start: -1, caret: -1, indexes: [], active: -1 };

export default function UiMention(props: MentionProps) {
    let trigger = props.trigger || "@";
    let disabled = Boolean(props.disabled);
    let options: MentionOption[] = props.options || [];

    let [value, setValue] = useState(props.value || "");
    let [state, setState] = useState<MentionState>(emptyState);

    useEffect(() => {
        if (props.value !== void 0 && props.value !== value) setValue(props.value);
    }, [props.value]);

    let rootRef = useRef<HTMLElement | null>(null);
    let textareaRef = useRef<HTMLTextAreaElement | null>(null);
    let baseId = useId();

    let floating = useFloating({
        placement: "bottom-start",
        offset: 4,
        enabled: state.open && !disabled
    });

    useDismissable({
        enabled: state.open,
        ref: rootRef,
        onDismiss: () => setState(emptyState)
    });

    // 从光标往回找触发符，遇到空白或换行就认为不在提及上下文中
    let detect = useCallback((text: string, caret: number) => {
        let head = text.slice(0, caret);
        let start = head.lastIndexOf(trigger);

        if (start < 0) {
            setState(emptyState);
            return;
        }

        // 触发符前面必须是开头或空白，避免把 a@b 这种邮箱当成提及
        if (start > 0 && !/[\s(（,，]/.test(head[start - 1])) {
            setState(emptyState);
            return;
        }

        let query = head.slice(start + trigger.length);
        if (/[\s\n]/.test(query)) {
            setState(emptyState);
            return;
        }

        let indexes: number[] = [];
        let lower = query.toLowerCase();

        options.forEach((option, index) => {
            if (option.disabled) return;
            let text2 = (option.label || option.value).toLowerCase();
            if (!lower || text2.indexOf(lower) > -1) indexes.push(index);
        });

        setState({
            open: indexes.length > 0,
            query,
            start,
            caret,
            indexes,
            active: indexes.length ? indexes[0] : -1
        });
    }, [options, trigger]);

    let change = (text: string) => {
        setValue(text);
        if (props.onChange) props.onChange.call(null, text);
    };

    let insert = (index: number) => {
        let option = options[index];
        if (!option) return;

        let label = option.label || option.value;
        let suffix = value.slice(state.caret);
        let text = value.slice(0, state.start) + trigger + label + " " + suffix.replace(/^\s+/, "");
        let caret = state.start + trigger.length + label.length + 1;

        change(text);
        setState(emptyState);

        let textarea = textareaRef.current;
        if (textarea) {
            textarea.focus();
            // 值已经变了，等 DOM 同步后重新定位光标
            setTimeout(() => {
                textarea.setSelectionRange(caret, caret);
            }, 0);
        }
    };

    let listId = baseId + "-mention-list";
    let activeId = state.open && state.active > -1 ? baseId + "-mention-" + state.active : void 0;

    return (<ui-mention
        ref={rootRef as React.RefObject<HTMLElement>}
        class={"ui-mention " + (state.open ? "open" : "closed") + (disabled ? " disabled" : "")}
        data-state={state.open ? "open" : "closed"}
    >
        <ui-mention-input class="ui-mention-input">
            <textarea
                ref={(element) => {
                    textareaRef.current = element;
                    floating.referenceRef.current = element;
                }}
                className="ui-mention-textarea"
                rows={props.rows === void 0 ? 3 : props.rows}
                disabled={disabled}
                placeholder={props.placeholder}
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={state.open}
                aria-controls={state.open ? listId : undefined}
                aria-activedescendant={activeId}
                aria-label={props.ariaLabel}
                value={value}
                onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
                    let text = event.target.value;
                    change(text);
                    detect(text, event.target.selectionStart || 0);
                }}
                onClick={(event: React.MouseEvent<HTMLTextAreaElement>) => {
                    let target = event.target as HTMLTextAreaElement;
                    detect(target.value, target.selectionStart || 0);
                }}
                onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
                    if (disabled || !state.open) return;

                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                        event.preventDefault();
                        let offset = state.indexes.indexOf(state.active);
                        let step = event.key === "ArrowDown" ? 1 : -1;
                        let next = offset < 0
                            ? 0
                            : (offset + step + state.indexes.length) % state.indexes.length;
                        setState(Object.assign({}, state, { active: state.indexes[next] }));
                        return;
                    }

                    if (event.key === "Enter" || event.key === "Tab") {
                        event.preventDefault();
                        insert(state.active);
                        return;
                    }

                    if (event.key === "Escape") {
                        event.preventDefault();
                        setState(emptyState);
                    }
                }}
                onBlur={() => setState(emptyState)}
            />
        </ui-mention-input>

        {state.open ? (<ui-mention-content
            ref={floating.floatingRef as React.RefObject<HTMLElement>}
            class="ui-mention-content"
            id={listId}
            role="listbox"
            aria-label={props.ariaLabel}
            style={floating.style}
        >{
                state.indexes.map((index) => {
                    let option = options[index];

                    return (<ui-mention-item
                        key={option.value + "-" + index}
                        id={baseId + "-mention-" + index}
                        class={"ui-mention-item" + (state.active === index ? " active" : "")}
                        role="option"
                        aria-selected={state.active === index}
                        data-value={option.value}
                        onPointerDown={(event: React.PointerEvent) => event.preventDefault()}
                        onPointerEnter={() => setState(Object.assign({}, state, { active: index }))}
                        onClick={() => insert(index)}
                    >{option.label || option.value}</ui-mention-item>);
                })
            }</ui-mention-content>) : null}
    </ui-mention>);
}
