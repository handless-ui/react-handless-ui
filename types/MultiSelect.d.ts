export interface MultiSelectOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface MultiSelectProps {
    options?: MultiSelectOption[];
    /** 已选中的值列表 */
    value?: string[];
    /** 勾选 / 取消勾选时触发，回传新数组 */
    onChange?: (value: string[]) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
    children?: React.ReactNode;
}
