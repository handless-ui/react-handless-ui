import type * as React from "react";

export interface SwitchProps {
    /** 开关当前状态 */
    value?: boolean;
    /** 点击或键盘切换后触发，参数为切换后的值 */
    onChange?: (newValue: boolean) => void;
    /** 是否禁用：禁用时不响应点击与键盘，渲染 disabled class 与 aria-disabled */
    disabled?: boolean;
    /** 无障碍名称，图标开关这类没有可见文案的场景必须传 */
    ariaLabel?: string;
    children?: React.ReactNode;
}
