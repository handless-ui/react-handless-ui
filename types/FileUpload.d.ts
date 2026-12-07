export interface UploadFileItem {
    /** 稳定的标识，用于列表 key */
    id?: string;
    name: string;
    size?: number;
    type?: string;
    /** 原始 File 对象，便于调用方自行上传 */
    file?: File;
}

export interface FileUploadProps {
    /** 文件队列 */
    value?: UploadFileItem[];
    onChange?: (files: UploadFileItem[]) => void;
    /** 与原生 input 的 accept 一致 */
    accept?: string;
    multiple?: boolean;
    /** 单文件体积上限（字节） */
    maxSize?: number;
    /** 队列数量上限 */
    maxCount?: number;
    disabled?: boolean;
    ariaLabel?: string;
    /** 被拒绝的文件（超出体积 / 数量）回调 */
    onReject?: (file: File, reason: string) => void;
    /** 自定义触发器内容 */
    children?: React.ReactNode;
}
