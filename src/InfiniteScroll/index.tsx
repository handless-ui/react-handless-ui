import React from "react";
import type { InfiniteScrollProps } from "../../types/Data";

/** 触底加载：滚到距底部 distance 之内时回调一次，loading 期间不重复触发 */
export default function UiInfiniteScroll(props: InfiniteScrollProps) {
    let disabled = Boolean(props.disabled);
    let loading = Boolean(props.loading);
    let distance = props.distance === void 0 ? 80 : props.distance;

    return (<ui-infinite-scroll
        class={"ui-infinite-scroll" + (loading ? " loading" : "")}
        aria-busy={loading || undefined}
        aria-label={props.ariaLabel}
        style={{ overflowY: "auto", height: props.height ? props.height + "px" : "auto" }}
        onScroll={(event: React.UIEvent) => {
            if (disabled || loading) return;
            let element = event.target as HTMLElement;
            if (element.scrollHeight - element.scrollTop - element.clientHeight > distance) return;
            if (props.onLoadMore) props.onLoadMore.call(null);
        }}
    >
        {props.children}
        <ui-infinite-scroll-sentinel class="ui-infinite-scroll-sentinel" aria-hidden="true"></ui-infinite-scroll-sentinel>
    </ui-infinite-scroll>);
}
