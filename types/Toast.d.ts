export type ToastPlacement = "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right";

export interface ToastProps {
    /** 是否展示 */
    open?: boolean;
    /** 自动关闭时回调，也是「已关闭」的唯一出口 */
    onClose?: () => void;
    /** 自动关闭毫秒数，0 表示不自动关闭，默认 3000 */
    duration?: number;
    placement?: ToastPlacement;
    /** 语义色，error 会用 assertive 播报 */
    tone?: "info" | "success" | "error";
    ariaLabel?: string;
    /** 关闭按钮的无障碍名称，默认「关闭提示」 */
    closeLabel?: string;
    /** 是否显示关闭按钮，默认 true */
    showClose?: boolean;
    children?: React.ReactNode;
}
