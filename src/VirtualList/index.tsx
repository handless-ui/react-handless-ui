import React, { useState } from "react";
import type { VirtualListProps } from "../../types/Data";

/** 虚拟滚动列表：只渲染视口附近的行，行高固定 */
export default function UiVirtualList(props: VirtualListProps) {
    let items = props.items || [];
    let height = props.height || 260;
    let itemHeight = props.itemHeight || 36;
    let overscan = props.overscan === void 0 ? 3 : props.overscan;

    let [scrollTop, setScrollTop] = useState(0);

    let total = items.length * itemHeight;
    let start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    let visibleCount = Math.ceil(height / itemHeight) + overscan * 2;
    let end = Math.min(items.length, start + visibleCount);

    let rows: React.ReactNode[] = [];
    for (let index = start; index < end; index += 1) {
        rows.push(<div className="ui-virtual-list-item" role="listitem" data-index={index} key={index}>
            {props.renderItem ? props.renderItem(items[index], index) : String(items[index])}
        </div>);
    }

    return (<ui-virtual-list
        class="ui-virtual-list"
        role="list"
        aria-label={props.ariaLabel}
        style={{ height: height + "px", overflowY: "auto" }}
        onScroll={(event: React.UIEvent) => setScrollTop((event.target as HTMLElement).scrollTop)}
    >
        <ui-virtual-list-inner class="ui-virtual-list-inner" style={{ height: total + "px" }}>
            <div className="ui-virtual-list-spacer" aria-hidden="true" style={{ height: start * itemHeight + "px" }}></div>
            {rows}
            <div className="ui-virtual-list-spacer" aria-hidden="true" style={{ height: Math.max(0, total - end * itemHeight) + "px" }}></div>
        </ui-virtual-list-inner>
    </ui-virtual-list>);
}
