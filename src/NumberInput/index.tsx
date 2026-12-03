import React, { useEffect, useRef, useState } from "react";
import type { NumberInputProps } from "../../types/NumberInput";

function clamp(value: number, min: number | undefined, max: number | undefined) {
    if (min !== void 0 && value < min) return min;
    if (max !== void 0 && value > max) return max;
    return value;
}

function fix(value: number, precision: number) {
    if (precision < 0) return value;
    let factor = Math.pow(10, precision);
    return Math.round(value * factor) / factor;
}

export default function UiNumberInput(props: NumberInputProps) {
    let min = props.min;
    let max = props.max;
    let step = props.step === void 0 ? 1 : props.step;
    let precision = props.precision === void 0 ? -1 : props.precision;
    let disabled = Boolean(props.disabled);

    let display = (value: number | undefined) => (value === void 0 || Number.isNaN(value) ? "" : String(value));

    let [text, setText] = useState(display(props.value));
    let textRef = useRef(text);
    textRef.current = text;

    useEffect(() => {
        setText(display(props.value));
    }, [props.value]);

    let commit = (value: number | undefined) => {
        if (value !== void 0) value = fix(clamp(value, min, max), precision);

        setText(display(value));
        if (props.onChange) props.onChange.call(null, value);
    };

    let stepTo = (direction: 1 | -1, times: number) => {
        if (disabled) return;

        let current = Number(textRef.current);
        if (Number.isNaN(current) || textRef.current.trim() === "") {
            current = min === void 0 ? 0 : min;
        }

        commit(current + step * direction * times);
    };

    let press = (direction: 1 | -1) => {
        // 按钮保持可聚焦，用 keydown 复用同一套步进逻辑
        stepTo(direction, 1);
    };

    return (<ui-number
        class={"ui-number" + (disabled ? " disabled" : "")}
        role="group"
        aria-label={props.ariaLabel}
        aria-disabled={disabled || undefined}
        data-value={props.value === void 0 ? "" : props.value}
    >
        <ui-number-input class="ui-number-input">
            <input
                type="text"
                inputMode="decimal"
                role="spinbutton"
                aria-valuemin={min}
                aria-valuemax={max}
                aria-valuenow={typeof props.value === "number" ? props.value : undefined}
                aria-label={props.ariaLabel}
                disabled={disabled}
                value={text}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    let raw = event.target.value;
                    // 只允许数字、负号、小数点，其余字符直接丢弃
                    if (/^[+-]?\d*\.?\d*$/.test(raw) || raw === "") {
                        setText(raw);
                        let parsed = raw === "" || raw === "-" || raw === "." ? void 0 : Number(raw);
                        if (parsed === void 0) {
                            if (props.onChange) props.onChange.call(null, undefined);
                        } else {
                            commit(parsed);
                            setText(raw);
                        }
                    }
                }}
                onBlur={() => {
                    let parsed = Number(textRef.current);
                    if (textRef.current.trim() === "" || Number.isNaN(parsed)) {
                        setText(display(props.value));
                        return;
                    }
                    commit(parsed);
                }}
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === "ArrowUp") {
                        event.preventDefault();
                        stepTo(1, event.shiftKey ? 10 : 1);
                    } else if (event.key === "ArrowDown") {
                        event.preventDefault();
                        stepTo(-1, event.shiftKey ? 10 : 1);
                    } else if (event.key === "PageUp") {
                        event.preventDefault();
                        stepTo(1, 10);
                    } else if (event.key === "PageDown") {
                        event.preventDefault();
                        stepTo(-1, 10);
                    }
                }}
            />
        </ui-number-input>

        <ui-number-stepper class="ui-number-stepper">
            <ui-number-button
                class="ui-number-button up"
                role="button"
                aria-label="增加"
                aria-disabled={disabled || undefined}
                tabindex={disabled ? -1 : 0}
                data-direction="up"
                onClick={() => press(1)}
                onKeyDown={(event: React.KeyboardEvent) => {
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        press(1);
                    }
                }}
            ></ui-number-button>
            <ui-number-button
                class="ui-number-button down"
                role="button"
                aria-label="减少"
                aria-disabled={disabled || undefined}
                tabindex={disabled ? -1 : 0}
                data-direction="down"
                onClick={() => press(-1)}
                onKeyDown={(event: React.KeyboardEvent) => {
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        press(-1);
                    }
                }}
            ></ui-number-button>
        </ui-number-stepper>
    </ui-number>);
}
