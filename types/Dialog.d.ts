/** 弹层位置：center 居中，top/bottom/left/right 贴边 */
export type DialogPlacement = "center" | "top" | "bottom" | "left" | "right";

export interface DialogProps {
    /** 是否打开 */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 出现位置，默认 center */
    placement?: DialogPlacement;
    /** 标题，会作为 aria-labelledby 的目标 */
    title?: React.ReactNode;
    /** 说明文案，会作为 aria-describedby 的目标 */
    description?: React.ReactNode;
    /** 没有标题也没有说明时用它做无障碍名称 */
    ariaLabel?: string;
    /** Esc 关闭，默认 true */
    closeOnEsc?: boolean;
    /** 点遮罩关闭，默认 true */
    closeOnOverlay?: boolean;
    /** 打开时锁背景滚动，默认 true */
    lockScroll?: boolean;
    /** 右上角关闭按钮，默认 true */
    showClose?: boolean;
    children?: React.ReactNode;
}

export interface AlertDialogProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: React.ReactNode;
    description?: React.ReactNode;
    ariaLabel?: string;
    children?: React.ReactNode;
}

export interface DrawerProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 从哪边滑出，默认 right */
    placement?: "left" | "right" | "bottom" | "top";
    title?: React.ReactNode;
    description?: React.ReactNode;
    ariaLabel?: string;
    closeOnEsc?: boolean;
    closeOnOverlay?: boolean;
    lockScroll?: boolean;
    showClose?: boolean;
    children?: React.ReactNode;
}
