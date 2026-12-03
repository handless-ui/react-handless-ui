import React, { useEffect, useRef, useState } from "react";
import type { OtpProps } from "../../types/Otp";

function toChars(value: string | undefined, length: number, type: "numeric" | "text") {
    let source = (value || "").replace(type === "numeric" ? /[^\d]/g : /[\r\n\t]/g, "").slice(0, length);
    let chars: string[] = [];
    for (let index = 0; index < length; index += 1) chars.push(source[index] || "");
    return chars;
}

export default function UiOtp(props: OtpProps) {
    let length = props.length === void 0 ? 6 : props.length;
    let type: "numeric" | "text" = props.type === "text" ? "text" : "numeric";
    let disabled = Boolean(props.disabled);

    let [chars, setChars] = useState<string[]>(toChars(props.value, length, type));
    let refs = useRef<Array<HTMLInputElement | null>>([]);

    useEffect(() => {
        setChars(toChars(props.value, length, type));
    }, [props.value, length, type]);

    let commit = (next: string[]) => {
        let normalized = toChars(next.join(""), length, type);
        setChars(normalized);
        if (props.onChange) props.onChange.call(null, normalized.join(""));
    };

    let focusAt = (index: number) => {
        let target = refs.current[Math.min(Math.max(index, 0), length - 1)];
        if (target) {
            target.focus();
            target.select();
        }
    };

    let write = (index: number, text: string) => {
        let next = chars.slice();
        next[index] = text.slice(-1);
        commit(next);
    };

    return (<ui-otp
        class={"ui-otp" + (disabled ? " disabled" : "")}
        role="group"
        aria-label={props.ariaLabel || "验证码"}
        aria-disabled={disabled || undefined}
        data-length={length}
        data-filled={chars.filter((char) => char !== "").length}
    >{
            chars.map((char, index) => (<ui-otp-input
                key={index}
                class={"ui-otp-input " + (char ? "filled" : "empty")}
                data-index={index}
            >
                <input
                    ref={(element) => {
                        refs.current[index] = element;
                    }}
                    type={props.mask ? "password" : "text"}
                    inputMode={type === "numeric" ? "numeric" : "text"}
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    disabled={disabled}
                    aria-label={`${props.ariaLabel || "验证码"}第 ${index + 1} 位`}
                    value={char}
                    onFocus={(event) => event.target.select()}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                        let raw = event.target.value;

                        if (!raw) {
                            write(index, "");
                            return;
                        }

                        if (type === "numeric") raw = raw.replace(/[^\d]/g, "");
                        if (!raw) {
                            write(index, "");
                            return;
                        }

                        // 一次输入多个字符（输入法 / 浏览器自动填充）时向后铺开
                        if (raw.length > 1) {
                            let next = chars.slice();
                            for (let offset = 0; offset < raw.length; offset += 1) {
                                if (index + offset < length) next[index + offset] = raw[offset];
                            }
                            commit(next);
                            focusAt(index + raw.length);
                            return;
                        }

                        write(index, raw);
                        focusAt(index + 1);
                    }}
                    onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                        if (event.key === "Backspace") {
                            event.preventDefault();
                            if (char) {
                                write(index, "");
                            } else if (index > 0) {
                                let next = chars.slice();
                                next[index - 1] = "";
                                commit(next);
                                focusAt(index - 1);
                            }
                            return;
                        }

                        if (event.key === "Delete") {
                            event.preventDefault();
                            write(index, "");
                            return;
                        }

                        if (event.key === "ArrowLeft") {
                            event.preventDefault();
                            focusAt(index - 1);
                            return;
                        }

                        if (event.key === "ArrowRight") {
                            event.preventDefault();
                            focusAt(index + 1);
                            return;
                        }

                        if (event.key === "Home") {
                            event.preventDefault();
                            focusAt(0);
                            return;
                        }

                        if (event.key === "End") {
                            event.preventDefault();
                            focusAt(length - 1);
                        }
                    }}
                    onPaste={(event: React.ClipboardEvent<HTMLInputElement>) => {
                        let text = event.clipboardData.getData("text");
                        if (!text) return;

                        event.preventDefault();
                        let next = chars.slice();
                        let source = type === "numeric" ? text.replace(/[^\d]/g, "") : text.replace(/[\r\n\t]/g, "");

                        for (let offset = 0; offset < source.length; offset += 1) {
                            if (index + offset < length) next[index + offset] = source[offset];
                        }

                        commit(next);
                        focusAt(index + source.length);
                    }}
                />
            </ui-otp-input>))
        }</ui-otp>);
}
