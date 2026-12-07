export interface TagInputProps {
    /** 已添加的标签 */
    value?: string[];
    onChange?: (value: string[]) => void;
    /** 最多允许的标签数 */
    max?: number;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
