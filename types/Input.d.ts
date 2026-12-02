export interface InputProps {
    /** 输入框的值 */
    value?: string | number;
    /** 每次输入或值被 pipe 修正后触发 */
    onInput?: (newValue: any) => void;
    /** 仅在失焦展示时调用；聚焦时显示原始值，默认恒等 */
    format?: (input: any) => any;
    /** 每次输入时调用，返回值写回输入框，默认原样返回 */
    pipe?: (newInput: any, oldInput: any) => any;
    /** 原生 input 的 type，默认 text */
    type?: string;
    /** 原生 id，便于和 <label for> 关联 */
    id?: string;
    /** 原生 name，便于表单提交 */
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    readOnly?: boolean;
    /** 无障碍名称，没有可见 label 时传 */
    ariaLabel?: string;
    /** 关联的说明元素 id */
    ariaDescribedby?: string;
    /** 是否处于校验失败状态，透传为 aria-invalid */
    ariaInvalid?: boolean;
}
