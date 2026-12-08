export interface PopoverProps {
    /** 是否打开 */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 触发器内容，组件会把它放进 ui-popover-trigger */
    trigger?: React.ReactNode;
    /** 期望朝向，默认 bottom-start */
    placement?: "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end" | "left-start" | "left-end" | "right-start" | "right-end";
    /** 与触发器的间距，默认 6 */
    offset?: number;
    /** 内容面板的无障碍名称 */
    ariaLabel?: string;
    children?: React.ReactNode;
}
