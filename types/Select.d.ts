export interface SelectOption {
    /** 选项值，同时作为选中后回传的标识 */
    value: string;
    /** 展示文案，缺省时直接显示 value */
    label?: string;
    /** 不可选 */
    disabled?: boolean;
}

export interface SelectProps {
    /** 选项列表，组件内部据此渲染 ui-select-item */
    options?: SelectOption[];
    /** 当前选中的值 */
    value?: string;
    /** 选中某一项时触发 */
    onChange?: (value: string) => void;
    /** 受控展开状态；不传则由组件内部维护 */
    open?: boolean;
    /** 展开状态变化时触发 */
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    /** 没有选中项时的占位文案 */
    placeholder?: string;
    /** 无障碍名称，没有可见 label 时传 */
    ariaLabel?: string;
    /** 自定义触发器内容，不传则显示选中项文案 */
    children?: React.ReactNode;
}
