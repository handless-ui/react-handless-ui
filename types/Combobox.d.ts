export interface ComboboxOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface ComboboxProps {
    options?: ComboboxOption[];
    value?: string;
    onChange?: (value: string) => void;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
