export interface TreeNodeData {
    key: string;
    label: string;
    disabled?: boolean;
    children?: TreeNodeData[];
}

export interface TreeProps {
    items?: TreeNodeData[];
    /** 当前选中的 key 列表 */
    value?: string[];
    /** 选中变化时回传完整 key 列表 */
    onSelect?: (value: string[]) => void;
    multiple?: boolean;
    /** 展开的 key 列表，传了就是受控 */
    expanded?: string[];
    onExpandedChange?: (expanded: string[]) => void;
    /** 非受控时的初始展开项 */
    defaultExpanded?: string[];
    /** 点击有子节点的节点时是否也选中 */
    changeOnSelect?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}
