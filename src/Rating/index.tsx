import React, { useEffect, useRef, useState } from "react";
import type { RatingProps } from "../../types/Rating";

export default function UiRating(props: RatingProps) {
    let max = props.max === void 0 ? 5 : props.max;
    let allowHalf = Boolean(props.allowHalf);
    let readOnly = Boolean(props.readOnly);
    let disabled = Boolean(props.disabled) || readOnly;

    let [value, setValue] = useState(props.value === void 0 ? 0 : props.value);
    let [hover, setHover] = useState<number | null>(null);

    useEffect(() => {
        if (props.value !== void 0) setValue(props.value);
    }, [props.value]);

    let rootRef = useRef<HTMLElement | null>(null);
    let hovering = useRef(false);

    let commit = (next: number) => {
        let clamped = Math.min(Math.max(next, 0), max);
        setValue(clamped);
        if (props.onChange) props.onChange.call(null, clamped);
    };

    let valueFromClient = (clientX: number) => {
        let root = rootRef.current;
        if (!root) return 0;

        let rect = root.getBoundingClientRect();
        if (!rect.width) return 0;

        let ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
        let raw = ratio * max;

        return allowHalf ? Math.ceil(raw * 2) / 2 : Math.ceil(raw);
    };

    let display = hover === null ? value : hover;
    let step = allowHalf ? 0.5 : 1;

    return (<ui-rating
        ref={rootRef as React.RefObject<HTMLElement>}
        class={"ui-rating" + (disabled ? " disabled" : "") + (readOnly ? " readonly" : "")}
        role="slider"
        tabindex={disabled ? -1 : 0}
        aria-label={props.ariaLabel}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value} / ${max}`}
        aria-readonly={readOnly || undefined}
        aria-disabled={disabled || undefined}
        data-max={max}
        data-value={value}
        data-hover={hover === null ? "" : hover}
        onPointerDown={(event: React.PointerEvent) => {
            if (disabled) return;

            hovering.current = true;
            (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
            commit(valueFromClient(event.clientX));
        }}
        onPointerMove={(event: React.PointerEvent) => {
            if (disabled) return;

            let next = valueFromClient(event.clientX);
            setHover(next);

            if (hovering.current) commit(next);
        }}
        onPointerUp={(event: React.PointerEvent) => {
            if (hovering.current) {
                hovering.current = false;
                (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
            }
        }}
        onPointerLeave={() => {
            hovering.current = false;
            setHover(null);
        }}
        onKeyDown={(event: React.KeyboardEvent) => {
            if (disabled) return;

            let delta = 0;
            if (event.key === "ArrowRight" || event.key === "ArrowUp") delta = step;
            else if (event.key === "ArrowLeft" || event.key === "ArrowDown") delta = -step;
            else if (event.key === "Home") delta = -value;
            else if (event.key === "End") delta = max - value;
            else return;

            event.preventDefault();
            commit(value + delta);
        }}
    >{
            Array.from({ length: max }).map((_, index) => {
                let filled = display >= index + 1;
                let half = !filled && allowHalf && display >= index + 0.5;

                return (<ui-rating-star
                    key={index}
                    class={"ui-rating-star" + (filled ? " filled" : "") + (half ? " half" : "")}
                    aria-hidden="true"
                    data-index={index}
                    data-filled={filled}
                    data-half={half}
                >
                    <ui-rating-star-half class="ui-rating-star-half"></ui-rating-star-half>
                    <ui-rating-star-full class="ui-rating-star-full"></ui-rating-star-full>
                </ui-rating-star>);
            })
        }</ui-rating>);
}
