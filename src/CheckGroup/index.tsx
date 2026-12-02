import React, { useEffect, useRef, useState } from "react";
import { CheckContext } from "../Context";
import type { CheckGroupProps } from "../../types/Check";

function sameValues(current: string[], next: string[]) {
    if (current.length !== next.length) return false;
    for (let index = 0; index < current.length; index += 1) {
        if (current[index] !== next[index]) return false;
    }
    return true;
}

export default function UiCheckGroup(props: CheckGroupProps) {
    let slots = React.Children.toArray(props.children);

    let disabled = Boolean(props.disabled);
    let [values, setValues] = useState<string[]>(props.value ? props.value.slice() : []);

    // 受控值变化时同步；内容一致就不再写入，避免父级每次重建数组带来的多余渲染
    useEffect(() => {
        let next = props.value ? props.value.slice() : [];
        setValues((current) => (sameValues(current, next) ? current : next));
    }, [props.value]);

    let valuesRef = useRef(values);
    valuesRef.current = values;
    let disabledRef = useRef(disabled);
    disabledRef.current = disabled;

    let toggle = (value: string) => {
        if (disabledRef.current) return;

        let current = valuesRef.current;
        let next = current.indexOf(value) > -1
            ? current.filter((item) => item !== value)
            : current.concat(value);

        // 始终给出新数组，父级 state 不会被就地改写
        valuesRef.current = next;
        setValues(next);
        if (props.onChange) props.onChange.call(null, next.slice());
    };

    return (<CheckContext.Provider value={{
        disabled,
        name: props.name,
        values,
        toggle
    }}>
        <ui-check-group
            class={"ui-check-group" + (disabled ? " disabled" : "")}
            role="group"
            aria-label={props.ariaLabel}
            aria-disabled={disabled || undefined}
        >{
                slots.map((slot) => {
                    return slot;
                })
            }</ui-check-group>
    </CheckContext.Provider>)
}
