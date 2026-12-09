import type React from "react";

export interface VirtualListProps {
    items?: unknown[];
    /** 视口高度（px），默认 260 */
    height?: number;
    /** 每行固定高度（px），默认 36 */
    itemHeight?: number;
    /** 视口外额外渲染的行数，默认 3 */
    overscan?: number;
    renderItem?: (item: unknown, index: number) => React.ReactNode;
    ariaLabel?: string;
}

export interface InfiniteScrollProps {
    /** 滚动到距底部 distance 之内时触发 */
    onLoadMore?: () => void;
    /** 与底部的触发距离，默认 80 */
    distance?: number;
    /** 加载中，置 true 可避免重复触发 */
    loading?: boolean;
    disabled?: boolean;
    height?: number;
    ariaLabel?: string;
    children?: React.ReactNode;
}
