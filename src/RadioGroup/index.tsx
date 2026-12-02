import React, { useEffect, useRef, useState } from "react";
import { RadioContext } from "../Context";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { RadioGroupProps } from "../../types/Radio";

export default function UiRadioGroup(props: RadioGroupProps) {
    let slots = React.Children.toArray(props.children);

    let disabled = Boolean(props.disabled);
    let [selected, setSelected] = useState<string | undefined>(props.value);

    // 受控值变化时同步；值没变就不再写入，避免父级重复传值引起多余渲染
    useEffect(() => {
        setSelected((current) => (current === props.value ? current : props.value));
    }, [props.value]);

    // 节流/回调都可能在事件之后才读状态，用 ref 保证拿到最新值
    let selectedRef = useRef(selected);
    selectedRef.current = selected;
    let disabledRef = useRef(disabled);
    disabledRef.current = disabled;

    let select = (value: string) => {
        if (disabledRef.current) return;
        if (selectedRef.current === value) return;

        selectedRef.current = value;
        setSelected(value);
        if (props.onChange) props.onChange.call(null, value);
    };

    // 左右（或上下）方向键在组内移动焦点，移动即选中，和原生 radio 一致
    let roving = useRovingFocus({
        orientation: props.orientation === "vertical" ? "vertical" : "horizontal",
        onMove: (element) => {
            let value = element.getAttribute("data-value");
            if (value !== null) select(value);
        }
    });

    // 一个都没选中时，把第一个可用项设成可聚焦，保证整组能被 Tab 进入
    useEffect(() => {
        let root = roving.ref.current;
        if (!root) return;

        let items = Array.from(root.querySelectorAll<HTMLElement>("[data-ui-roving]"))
            .filter((element) => element.getAttribute("aria-disabled") !== "true");
        if (!items.length) return;

        let hasChecked = items.some((element) => element.getAttribute("aria-checked") === "true");
        items.forEach((element, index) => {
            element.tabIndex = hasChecked ? (element.getAttribute("aria-checked") === "true" ? 0 : -1) : (index === 0 ? 0 : -1);
        });
    }, [selected, slots.length]);

    return (<RadioContext.Provider value={{
        disabled,
        name: props.name,
        selected,
        select
    }}>
        <ui-radio-group
            ref={roving.ref as React.RefObject<HTMLElement>}
            class={"ui-radio-group" + (disabled ? " disabled" : "")}
            role="radiogroup"
            aria-label={props.ariaLabel}
            aria-disabled={disabled || undefined}
            onKeyDown={roving.onKeyDown}
        >{
                slots.map((slot) => {
                    return slot;
                })
            }</ui-radio-group>
    </RadioContext.Provider>)
}
