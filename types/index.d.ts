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
import type { DropdownMenuProps, ContextMenuProps } from './Menu';
import type { ToastProps } from './Toast';
import type { CollapsibleProps, AccordionProps, TabsProps } from './Collapse';
import type { TreeProps } from './Tree';
import type { VirtualListProps, InfiniteScrollProps } from './Data';
import type { CascaderProps, TreeSelectProps } from './Cascade';

/** 开关 */
export const UiSwitch: React.FC<SwitchProps>;
/** 单选项（需配合 UiRadioGroup 使用） */
export const UiRadio: React.FC<RadioProps>;
/** 单选组 */
export const UiRadioGroup: React.FC<RadioGroupProps>;
/** 多选项（需配合 UiCheckGroup 使用） */
export const UiCheck: React.FC<CheckProps>;
/** 多选组 */
export const UiCheckGroup: React.FC<CheckGroupProps>;
/** 弹出层遮罩 */
export const UiPopup: React.FC<PopupProps>;
/** 文本输入框 */
export const UiInput: React.FC<InputProps>;

/** 下拉选择 */
export const UiSelect: React.FC<SelectProps>;
/** 下拉多选 */
export const UiMultiSelect: React.FC<MultiSelectProps>;
/** 可输入的下拉选择 */
export const UiCombobox: React.FC<ComboboxProps>;
/** 滑块，支持范围值 */
export const UiSlider: React.FC<SliderProps>;
/** 验证码输入 */
export const UiOtp: React.FC<OtpProps>;
/** 数字输入 */
export const UiNumberInput: React.FC<NumberInputProps>;
/** 标签输入 */
export const UiTagInput: React.FC<TagInputProps>;
/** 评分 */
export const UiRating: React.FC<RatingProps>;
/** 文件上传队列 */
export const UiFileUpload: React.FC<FileUploadProps>;
/** 提及输入 */
export const UiMention: React.FC<MentionProps>;

/** 对话框（带焦点锁定与 Esc / 遮罩关闭） */
export const UiDialog: React.FC<DialogProps>;
/** 确认型对话框（role=alertdialog，必须显式点按钮） */
export const UiAlertDialog: React.FC<AlertDialogProps>;
/** 侧边抽屉 */
export const UiDrawer: React.FC<DrawerProps>;
/** 气泡卡片 */
export const UiPopover: React.FC<PopoverProps>;
/** 下拉菜单 */
export const UiDropdownMenu: React.FC<DropdownMenuProps>;
/** 右键菜单 */
export const UiContextMenu: React.FC<ContextMenuProps>;
/** 轻提示 */
export const UiToast: React.FC<ToastProps>;

/** 折叠面板 */
export const UiCollapsible: React.FC<CollapsibleProps>;
/** 手风琴 */
export const UiAccordion: React.FC<AccordionProps>;
/** 标签页 */
export const UiTabs: React.FC<TabsProps>;
/** 树形选择 */
export const UiTree: React.FC<TreeProps>;
/** 虚拟滚动列表 */
export const UiVirtualList: React.FC<VirtualListProps>;
/** 触底加载 */
export const UiInfiniteScroll: React.FC<InfiniteScrollProps>;
/** 级联选择 */
export const UiCascader: React.FC<CascaderProps>;
/** 树形下拉选择 */
export const UiTreeSelect: React.FC<TreeSelectProps>;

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
export type { DropdownMenuProps, ContextMenuProps, MenuItem } from './Menu';
export type { ToastProps, ToastPlacement } from './Toast';
export type { CollapsibleProps, AccordionProps, AccordionItemData, TabsProps, TabItemData } from './Collapse';
export type { TreeProps, TreeNodeData } from './Tree';
export type { VirtualListProps, InfiniteScrollProps } from './Data';
export type { CascaderProps, CascaderOption, TreeSelectProps } from './Cascade';

// 脚本标签 / UMD 全局：window.ReactHandlessUI
export as namespace ReactHandlessUI;
