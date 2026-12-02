import * as React from 'react';

import type { SwitchProps } from './Switch';
import type { RadioProps, RadioGroupProps } from './Radio';
import type { CheckProps, CheckGroupProps } from './Check';
import type { PopupProps } from './Popup';
import type { InputProps } from './Input';
import type { SelectProps } from './Select';
import type { MultiSelectProps } from './MultiSelect';

export const UiSwitch: React.FC<SwitchProps>;
export const UiRadio: React.FC<RadioProps>;
export const UiRadioGroup: React.FC<RadioGroupProps>;
export const UiCheck: React.FC<CheckProps>;
export const UiCheckGroup: React.FC<CheckGroupProps>;
export const UiPopup: React.FC<PopupProps>;
export const UiInput: React.FC<InputProps>;
export const UiSelect: React.FC<SelectProps>;
export const UiMultiSelect: React.FC<MultiSelectProps>;

export type { SwitchProps } from './Switch';
export type { RadioProps, RadioGroupProps } from './Radio';
export type { CheckProps, CheckGroupProps } from './Check';
export type { PopupProps } from './Popup';
export type { InputProps } from './Input';
export type { SelectProps, SelectOption } from './Select';
export type { MultiSelectProps, MultiSelectOption } from './MultiSelect';

// 脚本标签 / UMD 全局：window.ReactHandlessUI

export as namespace ReactHandlessUI;
