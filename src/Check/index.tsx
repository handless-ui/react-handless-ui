import React, { useContext } from "react";
import { CheckContext } from "../Context";
import { throttle } from "oipage/web/throttle/index";
import type { CheckProps } from "../../types/Check";

export default function UiCheck(props: CheckProps) {
    let slots = React.Children.toArray(props.children);

    let context = useContext(CheckContext);
    if (!context) {
        throw new Error("UiCheck 必须放在 UiCheckGroup 内使用");
    }

    let value = props.value === void 0 ? "" : String(props.value);
    let disabled = Boolean(props.disabled) || context.disabled;
    // 选中与否直接由 Group 的值集合推导，不再维护本地副本
    let isChecked = context.values.indexOf(value) > -1;

    let toggle = throttle(function () {
        if (disabled) return;
        context.toggle(value);
    }, {
        keep: true,
        opportunity: "begin"
    });

    return (<ui-check
        class={"ui-check " + (isChecked ? "checked" : "unchecked") + (disabled ? " disabled" : "")}
        role="checkbox"
        aria-checked={isChecked}
        aria-disabled={disabled || undefined}
        name={context.name}
        tabindex={disabled ? -1 : 0}
        data-state={isChecked ? "checked" : "unchecked"}
        data-value={value}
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
            slots.map(slot => {
                return slot;
            })
        }</ui-check>)
}
