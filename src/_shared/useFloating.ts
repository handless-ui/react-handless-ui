import { useCallback, useLayoutEffect, useRef, useState } from "react";

/**
 * 浮层定位：算锚点旁边的位置，处理翻转（flip）与贴边平移（shift）。
 *
 * 只输出坐标与最终朝向，不写样式；要固定定位的话把 `style` 拿去用即可。
 */
export type FloatingSide = "top" | "bottom" | "left" | "right";
export type FloatingAlign = "start" | "center" | "end";
export type FloatingPlacement = FloatingSide | `${FloatingSide}-${FloatingAlign}`;

export interface FloatingOptions {
    /** 期望的朝向，实际朝向可能因为放不下而翻转 */
    placement?: FloatingPlacement;
    /** 与锚点的间距 */
    offset?: number;
    /** 距视口边缘的最小安全距离 */
    padding?: number;
    /** 主方向放不下时是否翻到对面 */
    flip?: boolean;
    /** 交叉方向是否贴边平移 */
    shift?: boolean;
    /** 是否启用，一般接弹层的打开状态 */
    enabled?: boolean;
}

export interface FloatingResult {
    referenceRef: React.MutableRefObject<HTMLElement | null>;
    floatingRef: React.MutableRefObject<HTMLElement | null>;
    /** 相对视口左上角的坐标 */
    x: number;
    y: number;
    /** 翻转之后实际采用的朝向 */
    placement: FloatingPlacement;
    /** 手动重算，适合内容高度变化后调用 */
    update: () => void;
    /** 现成的定位样式（position: fixed + transform） */
    style: React.CSSProperties;
}

interface Box {
    width: number;
    height: number;
}

function splitPlacement(placement: FloatingPlacement): { side: FloatingSide; align: FloatingAlign } {
    let parts = placement.split("-");
    return {
        side: parts[0] as FloatingSide,
        align: (parts[1] as FloatingAlign) || "center"
    };
}

function oppositeSide(side: FloatingSide): FloatingSide {
    if (side === "top") return "bottom";
    if (side === "bottom") return "top";
    if (side === "left") return "right";
    return "left";
}

function calc(anchor: DOMRect, box: Box, side: FloatingSide, align: FloatingAlign, offset: number) {
    let x = 0;
    let y = 0;

    if (side === "top" || side === "bottom") {
        y = side === "top" ? anchor.top - box.height - offset : anchor.bottom + offset;
        if (align === "start") x = anchor.left;
        else if (align === "end") x = anchor.right - box.width;
        else x = anchor.left + anchor.width / 2 - box.width / 2;
    } else {
        x = side === "left" ? anchor.left - box.width - offset : anchor.right + offset;
        if (align === "start") y = anchor.top;
        else if (align === "end") y = anchor.bottom - box.height;
        else y = anchor.top + anchor.height / 2 - box.height / 2;
    }

    return { x, y };
}

function overflows(side: FloatingSide, x: number, y: number, box: Box, width: number, height: number, padding: number) {
    if (side === "top") return y < padding;
    if (side === "bottom") return y + box.height > height - padding;
    if (side === "left") return x < padding;
    return x + box.width > width - padding;
}

export function useFloating(options: FloatingOptions = {}): FloatingResult {
    let {
        placement = "bottom-start",
        offset = 6,
        padding = 8,
        flip = true,
        shift = true,
        enabled = true
    } = options;

    let referenceRef = useRef<HTMLElement | null>(null);
    let floatingRef = useRef<HTMLElement | null>(null);
    let [state, setState] = useState<{ x: number; y: number; placement: FloatingPlacement; anchorWidth: number }>({
        x: 0,
        y: 0,
        placement,
        anchorWidth: 0
    });

    let update = useCallback(() => {
        let reference = referenceRef.current;
        let floating = floatingRef.current;
        if (!reference || !floating) return;

        let anchor = reference.getBoundingClientRect();
        let box: Box = {
            width: floating.offsetWidth || floating.getBoundingClientRect().width,
            height: floating.offsetHeight || floating.getBoundingClientRect().height
        };
        let viewportWidth = window.innerWidth;
        let viewportHeight = window.innerHeight;

        let { side, align } = splitPlacement(placement);
        let position = calc(anchor, box, side, align, offset);
        let resolvedSide = side;

        if (flip && overflows(side, position.x, position.y, box, viewportWidth, viewportHeight, padding)) {
            let flipped = oppositeSide(side);
            let flippedPosition = calc(anchor, box, flipped, align, offset);
            if (!overflows(flipped, flippedPosition.x, flippedPosition.y, box, viewportWidth, viewportHeight, padding)) {
                resolvedSide = flipped;
                position = flippedPosition;
            }
        }

        let x = position.x;
        let y = position.y;

        if (shift) {
            if (resolvedSide === "top" || resolvedSide === "bottom") {
                x = Math.min(Math.max(x, padding), viewportWidth - box.width - padding);
            } else {
                y = Math.min(Math.max(y, padding), viewportHeight - box.height - padding);
            }
        }

        setState({
            x: Math.round(x),
            y: Math.round(y),
            placement: (align === "center" ? resolvedSide : `${resolvedSide}-${align}`) as FloatingPlacement,
            anchorWidth: Math.round(anchor.width)
        });
    }, [placement, offset, padding, flip, shift]);

    useLayoutEffect(() => {
        if (!enabled || typeof window === "undefined") return;

        update();

        // 锚点或浮层尺寸变化都要重算，滚动用捕获阶段以覆盖内部滚动容器
        window.addEventListener("scroll", update, true);
        window.addEventListener("resize", update);

        let observers: ResizeObserver[] = [];
        if (typeof ResizeObserver !== "undefined") {
            [referenceRef.current, floatingRef.current].forEach((target) => {
                if (!target) return;
                let observer = new ResizeObserver(update);
                observer.observe(target);
                observers.push(observer);
            });
        }

        return () => {
            window.removeEventListener("scroll", update, true);
            window.removeEventListener("resize", update);
            observers.forEach((observer) => observer.disconnect());
        };
    }, [enabled, update]);

    return {
        referenceRef,
        floatingRef,
        x: state.x,
        y: state.y,
        placement: state.placement,
        update,
        style: {
            position: "fixed",
            left: 0,
            top: 0,
            transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
            "--ui-anchor-width": `${state.anchorWidth}px`
        } as React.CSSProperties
    };
}
