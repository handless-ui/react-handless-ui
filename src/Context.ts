import { createContext } from 'react';

/** 单选组向子项暴露的上下文 */
export interface RadioGroupContextValue {
    /** 组级禁用，子项继承 */
    disabled: boolean;
    /** 组名，渲染到子项的 name 属性上，方便表单语义 */
    name?: string;
    /** 当前选中值 */
    selected?: string;
    /** 选中某个值，由 Group 统一去重并回传 */
    select: (value: string) => void;
}

/** 多选组向子项暴露的上下文 */
export interface CheckGroupContextValue {
    /** 组级禁用，子项继承 */
    disabled: boolean;
    /** 组名，渲染到子项的 name 属性上，方便表单语义 */
    name?: string;
    /** 当前选中值集合（只读副本，改它不会影响 Group） */
    values: string[];
    /** 切换某个值 */
    toggle: (value: string) => void;
}

export const RadioContext = createContext<RadioGroupContextValue | null>(null);
export const CheckContext = createContext<CheckGroupContextValue | null>(null);
