import React, { useEffect, useRef, useState } from "react";
import type { TagInputProps } from "../../types/TagInput";

export default function UiTagInput(props: TagInputProps) {
    let max = props.max === void 0 ? Infinity : props.max;
    let disabled = Boolean(props.disabled);

    let [tags, setTags] = useState<string[]>(props.value ? props.value.slice() : []);
    let [text, setText] = useState("");
    let inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        setTags(props.value ? props.value.slice() : []);
    }, [props.value]);

    let emit = (next: string[]) => {
        setTags(next);
        setText("");
        if (props.onChange) props.onChange.call(null, next.slice());
    };

    let append = (source: string) => {
        let pieces = source
            .split(/[,，]/)
            .map((item) => item.trim())
            .filter((item) => Boolean(item));

        if (!pieces.length) return;

        let next = tags.slice();

        pieces.forEach((piece) => {
            if (next.length >= max) return;
            if (next.indexOf(piece) > -1) return;   // 默认去重，避免重复标签
            next.push(piece);
        });

        emit(next);
    };

    let remove = (index: number) => {
        let next = tags.filter((_, position) => position !== index);
        emit(next);
    };

    let removeLast = () => {
        if (!tags.length) return;
        emit(tags.slice(0, tags.length - 1));
    };

    return (<ui-tag-input
        class={"ui-tag-input" + (disabled ? " disabled" : "") + (tags.length >= max ? " full" : "")}
        role="group"
        aria-label={props.ariaLabel}
        aria-disabled={disabled || undefined}
        data-count={tags.length}
        onClick={() => {
            if (!disabled && inputRef.current) inputRef.current.focus();
        }}
    >
        {
            tags.map((tag, index) => (<ui-tag
                key={tag + "@" + index}
                class="ui-tag"
                data-index={index}
                data-value={tag}
            >
                <ui-tag-text class="ui-tag-text">{tag}</ui-tag-text>
                <ui-tag-remove
                    class="ui-tag-remove"
                    role="button"
                    tabindex={disabled ? -1 : 0}
                    aria-label={`删除标签 ${tag}`}
                    aria-disabled={disabled || undefined}
                    onClick={(event: React.MouseEvent) => {
                        event.stopPropagation();
                        if (disabled) return;
                        remove(index);
                    }}
                    onKeyDown={(event: React.KeyboardEvent) => {
                        if (disabled) return;
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            remove(index);
                            if (inputRef.current) inputRef.current.focus();
                        }
                    }}
                >×</ui-tag-remove>
            </ui-tag>))
        }

        <ui-tag-input-field class="ui-tag-input-field">
            <input
                ref={inputRef}
                type="text"
                disabled={disabled || tags.length >= max}
                aria-label={props.ariaLabel || "添加标签"}
                placeholder={tags.length ? "" : (props.placeholder || "输入后回车添加")}
                value={text}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    let raw = event.target.value;

                    // 输入中文逗号或英文逗号时立刻成词
                    if (raw.indexOf(",") > -1 || raw.indexOf("，") > -1) {
                        let tail = raw.split(/[,，]/).pop() || "";
                        append(raw);
                        setText(tail);
                        return;
                    }

                    setText(raw);
                }}
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (disabled) return;

                    if (event.key === "Enter") {
                        event.preventDefault();
                        append(text);
                        return;
                    }

                    if (event.key === "Backspace" && text === "") {
                        event.preventDefault();
                        removeLast();
                    }
                }}
                onPaste={(event: React.ClipboardEvent<HTMLInputElement>) => {
                    let raw = event.clipboardData.getData("text");
                    if (!raw || raw.indexOf(",") < 0 && raw.indexOf("，") < 0) return;

                    // 粘贴多值时直接拆分，不做逐字输入
                    event.preventDefault();
                    append(raw);
                }}
            />
        </ui-tag-input-field>
    </ui-tag-input>);
}
