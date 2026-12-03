export interface OtpProps {
    /** 已输入的验证码，长度不足时按左侧对齐 */
    value?: string;
    /** 每次输入、删除、粘贴后触发 */
    onChange?: (value: string) => void;
    /** 位数，默认 6 */
    length?: number;
    /** 只允许数字（numeric，默认）或任意文本（text） */
    type?: "numeric" | "text";
    /** 以密码形式展示 */
    mask?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}
