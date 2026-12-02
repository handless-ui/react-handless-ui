import React, { useState, useEffect } from "react";
import type { InputProps } from "../../types/Input";

export default function UiInput(props: InputProps) {

  let [value, setValue] = useState(props.value === void 0 || props.value === null ? "" : String(props.value));

  // 输入框是否处于输入状态
  let [isInput, setIsInput] = useState(false);

  // 输入格式化
  let formatFun = props.format || ((input: string) => input);

  // 输入控制
  let pipeFun = props.pipe || ((newInput: string, oldInput: string) => newInput);

  useEffect(() => {
    // value 是展示值，可能带格式；拿它当旧值继续 pipe 才能保持幂等
    let newInput = pipeFun(props.value, value);
    let next = newInput === void 0 || newInput === null ? "" : String(newInput);
    setValue(next);

    if (next !== String(props.value === void 0 || props.value === null ? "" : props.value)) {
      props.onInput?.call(null, next);
    }
  }, [props.value]);

  return (
    <input
      className="ui-input"
      type={props.type || "text"}
      id={props.id}
      name={props.name}
      placeholder={props.placeholder}
      disabled={props.disabled}
      readOnly={props.readOnly}
      aria-label={props.ariaLabel}
      aria-describedby={props.ariaDescribedby}
      aria-invalid={props.ariaInvalid || undefined}
      value={isInput ? value : formatFun(value)}
      onFocus={() => setIsInput(true)}
      onBlur={() => setIsInput(false)}
      onInput={function (event: any) {
        let newInput = pipeFun(event.target.value, value);
        let next = newInput === void 0 || newInput === null ? "" : String(newInput);
        setValue(next);
        if (props.onInput) props.onInput.call(null, next);
      }}
    />
  );
}
