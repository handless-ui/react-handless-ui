import React, { useEffect, useRef, useState } from "react";
import type { SliderProps, SliderValue } from "../../types/Slider";

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
}

function roundToStep(value: number, min: number, step: number) {
    if (!step) return value;
    let offset = (value - min) / step;
    return min + Math.round(offset) * step;
}

export default function UiSlider(props: SliderProps) {
    let min = props.min === void 0 ? 0 : props.min;
    let max = props.max === void 0 ? 100 : props.max;
    let step = props.step === void 0 ? 1 : props.step;
    let disabled = Boolean(props.disabled);

    let initial: SliderValue = props.value === void 0
        ? (min + max) / 2
        : props.value;
    let [value, setValue] = useState<SliderValue>(initial);

    useEffect(() => {
        if (props.value !== void 0) setValue(props.value);
    }, [props.value]);

    let values: number[] = Array.isArray(value) ? value.slice() : [value];
    let shape = Array.isArray(value) ? "range" : "single";

    let rootRef = useRef<HTMLElement | null>(null);
    let dragging = useRef<number | null>(null);

    let percent = (item: number) => {
        if (max === min) return 0;
        return ((item - min) / (max - min)) * 100;
    };

    let commit = (next: number[]) => {
        let payload: SliderValue = shape === "range" ? [next[0], next[1]] : next[0];
        setValue(payload);
        if (props.onChange) props.onChange.call(null, payload);
    };

    let valueFromClient = (clientX: number) => {
        let root = rootRef.current;
        if (!root) return min;

        let rect = root.getBoundingClientRect();
        if (!rect.width) return min;

        let ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
        return clamp(roundToStep(min + ratio * (max - min), min, step), min, max);
    };

    let nearestIndex = (raw: number) => {
        if (values.length < 2) return 0;
        return Math.abs(values[0] - raw) <= Math.abs(values[1] - raw) ? 0 : 1;
    };

    let apply = (index: number, raw: number) => {
        let next = values.slice();

        if (next.length > 1) {
            if (index === 0) next[0] = Math.min(raw, next[1]);
            else next[1] = Math.max(raw, next[0]);
        } else {
            next[0] = raw;
        }

        commit(next);
    };

    return (<ui-slider
        ref={rootRef as React.RefObject<HTMLElement>}
        class={"ui-slider " + shape + (disabled ? " disabled" : "")}
        role="group"
        aria-label={props.ariaLabel}
        aria-disabled={disabled || undefined}
        data-shape={shape}
        data-values={values.join(",")}
        style={{
            "--ui-slider-from": percent(values[0]) + "%",
            "--ui-slider-to": percent(values[values.length - 1]) + "%"
        } as React.CSSProperties}
        onPointerDown={(event: React.PointerEvent) => {
            if (disabled) return;
            let raw = valueFromClient(event.clientX);
            let index = nearestIndex(raw);

            dragging.current = index;
            (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
            apply(index, raw);
        }}
        onPointerMove={(event: React.PointerEvent) => {
            if (disabled || dragging.current === null) return;
            apply(dragging.current, valueFromClient(event.clientX));
        }}
        onPointerUp={(event: React.PointerEvent) => {
            if (dragging.current === null) return;
            dragging.current = null;
            (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
        }}
        onPointerCancel={() => {
            dragging.current = null;
        }}
    >
        <ui-slider-track class="ui-slider-track"></ui-slider-track>
        {
            values.map((item, index) => (<ui-slider-thumb
                key={index}
                class="ui-slider-thumb"
                role="slider"
                tabindex={disabled ? -1 : 0}
                data-index={index}
                aria-label={values.length > 1 ? `${props.ariaLabel || "滑块"} ${index === 0 ? "起始值" : "结束值"}` : props.ariaLabel}
                aria-valuemin={values.length > 1 && index === 1 ? values[0] : min}
                aria-valuemax={values.length > 1 && index === 0 ? values[1] : max}
                aria-valuenow={item}
                aria-valuetext={String(item)}
                onKeyDown={(event: React.KeyboardEvent) => {
                    if (disabled) return;

                    let delta = 0;
                    if (event.key === "ArrowRight" || event.key === "ArrowUp") delta = step;
                    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") delta = -step;
                    else if (event.key === "PageUp") delta = step * 10;
                    else if (event.key === "PageDown") delta = -step * 10;
                    else if (event.key === "Home") delta = min - item;
                    else if (event.key === "End") delta = max - item;
                    else return;

                    event.preventDefault();
                    apply(index, clamp(roundToStep(item + delta, min, step), min, max));
                }}
            ></ui-slider-thumb>))
        }
    </ui-slider>);
}
