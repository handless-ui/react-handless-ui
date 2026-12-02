import React, { useContext } from "react";
import { RadioContext } from "../Context";
import type { RadioProps } from "../../types/Radio";

export default function UiRadio(props: RadioProps) {
    let slots = React.Children.toArray(props.children);

    let context = useContext(RadioContext);
    if (!context) {
        throw new Error("UiRadio 必须放在 UiRadioGroup 内使用");
    }

    let value = props.value === void 0 ? "" : String(props.value);
    let disabled = Boolean(props.disabled) || context.disabled;
    // 选中与否由 Group 的当前值推导，组件不再维护一份会漂移的本地状态
    let isChecked = context.selected !== void 0 && context.selected === value;

    return (<ui-radio
        class={"ui-radio " + (isChecked ? "checked" : "unchecked") + (disabled ? " disabled" : "")}
        role="radio"
        aria-checked={isChecked}
        aria-disabled={disabled || undefined}
        name={context.name}
        tabindex={disabled ? -1 : (isChecked ? 0 : -1)}
        data-state={isChecked ? "checked" : "unchecked"}
        data-ui-roving=""
        data-value={value}
        style={{
            cursor: disabled ? "not-allowed" : "pointer",
            userSelect: "none"
        }}
        onClick={function () {
            if (disabled || isChecked) return;
            context.select(value);
        }}
        onKeyDown={function (event: React.KeyboardEvent) {
            if (disabled) return;
            if (event.key === " " || event.key === "Enter") {
                event.preventDefault();
                if (!isChecked) context.select(value);
            }
        }}
    >{
            slots.map(slot => {
                return slot;
            })
        }</ui-radio>)
}
