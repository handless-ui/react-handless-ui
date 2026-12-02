import React, { useState, useEffect, useRef } from "react";
import { throttle } from "oipage/web/throttle/index";
import type { SwitchProps } from "../../types/Switch";

export default function UiSwitch(props: SwitchProps) {

    let slots = React.Children.toArray(props.children);

    let [isOn, setIsOn] = useState(Boolean(props.value));
    let disabled = Boolean(props.disabled);

    // 节流函数会跨渲染保留，用 ref 读最新状态，避免闭包里拿到旧值
    let stateRef = useRef(isOn);
    stateRef.current = isOn;
    let disabledRef = useRef(disabled);
    disabledRef.current = disabled;

    useEffect(() => {
        setIsOn(Boolean(props.value));
    }, [props.value]);

    let toggle = throttle(function () {

        if (disabledRef.current) return;

        let next = !stateRef.current;
        setIsOn(next);
        if (props.onChange) props.onChange.call(null, next);

    }, {
        keep: true,
        opportunity: "begin"
    });

    return (<ui-switch
        class={"ui-switch " + (isOn ? "on" : "off") + (disabled ? " disabled" : "")}
        role="switch"
        aria-checked={isOn}
        aria-label={props.ariaLabel}
        aria-disabled={disabled || undefined}
        tabindex={disabled ? -1 : 0}
        data-state={isOn ? "on" : "off"}
        style={{
            cursor: disabled ? "not-allowed" : "pointer",
            userSelect: "none"
        }}
        onClick={toggle}
        onKeyDown={function (event: React.KeyboardEvent) {
            if (event.key === " " || event.key === "Enter") {
                event.preventDefault();
                toggle();
            }
        }}
    >{
            slots.map((slot) => {
                return slot;
            })
        }</ui-switch>)
}
