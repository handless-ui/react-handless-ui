export interface PopupProps {
    /** 是否显示 */
    value?: boolean;
    /** 点击遮罩层触发，通常在这里关闭弹层 */
    onClick?: () => void;
    children?: React.ReactNode;
}
