import type * as React from "react";

/** 多选项：声明本选项的值 */
export interface CheckProps {
    /** 本选项的值，加入或移出 Group 的数组 */
    value?: string;
    /** 单独禁用本项，会与 Group 的 disabled 取并集 */
    disabled?: boolean;
    children?: React.ReactNode;
}

/** 多选组：持有选中值集合，负责 space 切换与 onChange */
export interface CheckGroupProps {
    /** 当前选中的值集合，默认空数组 */
    value?: Array<string>;
    children?: React.ReactNode;
    onChange?: (newValue: Array<string>) => void;
    /** 整组禁用 */
    disabled?: boolean;
    /** 无障碍名称，渲染为 group 的 aria-label */
    ariaLabel?: string;
    /** 组名，透传到子项的 name 属性 */
    name?: string;
}
