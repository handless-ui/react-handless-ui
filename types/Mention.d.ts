export interface MentionOption {
    value: string;
    /** 插入到文本中的文案，缺省时用 value */
    label?: string;
    disabled?: boolean;
}

export interface MentionProps {
    /** 文本内容 */
    value?: string;
    onChange?: (value: string) => void;
    /** 候选列表 */
    options?: MentionOption[];
    /** 触发符，默认 @ */
    trigger?: string;
    disabled?: boolean;
    ariaLabel?: string;
    placeholder?: string;
    /** 文本域行数，默认 3 */
    rows?: number;
}
