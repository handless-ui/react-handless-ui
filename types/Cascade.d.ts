import type { TreeNodeData } from "./Tree";

export interface CascaderOption {
    value: string;
    label?: string;
    disabled?: boolean;
    children?: CascaderOption[];
}

export interface CascaderProps {
    options?: CascaderOption[];
    /** 已提交的路径（每一级一个 value） */
    value?: string[];
    /** 选中叶子（或 changeOnSelect 下的任意一级）时提交 */
    onChange?: (path: string[]) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    placeholder?: string;
    separator?: string;
    /** 点到有子节点的层级也立刻提交，默认只在叶子提交 */
    changeOnSelect?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}

export interface TreeSelectProps {
    options?: TreeNodeData[];
    /** 当前选中的节点 key */
    value?: string;
    onSelect?: (key: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    placeholder?: string;
    defaultExpanded?: string[];
    disabled?: boolean;
    ariaLabel?: string;
}
