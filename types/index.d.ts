import * as React from 'react';

import type { SwitchProps } from './Switch';
import type { RadioProps, RadioGroupProps } from './Radio';
import type { CheckProps, CheckGroupProps } from './Check';
import type { PopupProps } from './Popup';
import type { InputProps } from './Input';
import type { SelectProps } from './Select';
import type { MultiSelectProps } from './MultiSelect';
import type { ComboboxProps } from './Combobox';
import type { SliderProps } from './Slider';
import type { OtpProps } from './Otp';
import type { NumberInputProps } from './NumberInput';
import type { TagInputProps } from './TagInput';
import type { RatingProps } from './Rating';
import type { FileUploadProps } from './FileUpload';
import type { MentionProps } from './Mention';
import type { DialogProps, AlertDialogProps, DrawerProps } from './Dialog';
import type { PopoverProps } from './Popover';

export const UiSwitch: React.FC<SwitchProps>;
export const UiRadio: React.FC<RadioProps>;
export const UiRadioGroup: React.FC<RadioGroupProps>;
export const UiCheck: React.FC<CheckProps>;
export const UiCheckGroup: React.FC<CheckGroupProps>;
export const UiPopup: React.FC<PopupProps>;
export const UiInput: React.FC<InputProps>;
export const UiSelect: React.FC<SelectProps>;
export const UiMultiSelect: React.FC<MultiSelectProps>;
export const UiCombobox: React.FC<ComboboxProps>;
export const UiSlider: React.FC<SliderProps>;
export const UiOtp: React.FC<OtpProps>;
export const UiNumberInput: React.FC<NumberInputProps>;
export const UiTagInput: React.FC<TagInputProps>;
export const UiRating: React.FC<RatingProps>;
export const UiFileUpload: React.FC<FileUploadProps>;
export const UiMention: React.FC<MentionProps>;
export const UiDialog: React.FC<DialogProps>;
export const UiAlertDialog: React.FC<AlertDialogProps>;
export const UiDrawer: React.FC<DrawerProps>;
export const UiPopover: React.FC<PopoverProps>;

export type { SwitchProps } from './Switch';
export type { RadioProps, RadioGroupProps } from './Radio';
export type { CheckProps, CheckGroupProps } from './Check';
export type { PopupProps } from './Popup';
export type { InputProps } from './Input';
export type { SelectProps, SelectOption } from './Select';
export type { MultiSelectProps, MultiSelectOption } from './MultiSelect';
export type { ComboboxProps, ComboboxOption } from './Combobox';
export type { SliderProps, SliderValue } from './Slider';
export type { OtpProps } from './Otp';
export type { NumberInputProps } from './NumberInput';
export type { TagInputProps } from './TagInput';
export type { RatingProps } from './Rating';
export type { FileUploadProps, UploadFileItem } from './FileUpload';
export type { MentionProps, MentionOption } from './Mention';
export type { DialogProps, AlertDialogProps, DrawerProps, DialogPlacement } from './Dialog';
export type { PopoverProps } from './Popover';

// 脚本标签 / UMD 全局：window.ReactHandlessUI

export as namespace ReactHandlessUI;
