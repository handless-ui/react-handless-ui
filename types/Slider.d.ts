/** 单值或 [起始值, 结束值] 的范围值 */
export type SliderValue = number | [number, number];

export interface SliderProps {
    /** 受控值；传数组即为范围模式 */
    value?: SliderValue;
    onChange?: (value: SliderValue) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    ariaLabel?: string;
}
