import type React from "react";

export interface CollapsibleProps {
    /** 是否展开 */
    open?: boolean;
    /** 展开状态变化时触发，由你决定要不要接 */
    onOpenChange?: (open: boolean) => void;
    /** 触发器内容 */
    trigger?: React.ReactNode;
    disabled?: boolean;
    /** 内容区的无障碍名称（面板没有标题时用） */
    ariaLabel?: string;
    children?: React.ReactNode;
}

export interface AccordionItemData {
    key: string;
    title: string;
    disabled?: boolean;
}

export interface AccordionProps {
    items?: AccordionItemData[];
    /** 当前展开的 key 列表 */
    value?: string[];
    /** 展开项变化时回传完整 key 列表 */
    onChange?: (value: string[]) => void;
    /** 是否允许多项同时展开 */
    multiple?: boolean;
    /** 面板内容，按 (item, open) => ReactNode 渲染 */
    children?: (item: AccordionItemData, open: boolean) => React.ReactNode;
}

export interface TabItemData {
    key: string;
    label: string;
    disabled?: boolean;
}

export interface TabsProps {
    items?: TabItemData[];
    /** 当前选中的 key */
    value?: string;
    onChange?: (key: string) => void;
    /** 标签排列方向，默认 horizontal */
    orientation?: "horizontal" | "vertical";
    ariaLabel?: string;
    /** 面板内容，按 (item) => ReactNode 渲染 */
    children?: (item: TabItemData) => React.ReactNode;
}
