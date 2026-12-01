import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * 把子树挂到 body（或指定容器）上，避免被父级的 overflow / transform / z-index 裁剪。
 *
 * 注意：服务端渲染时第一次 render 不输出内容，等到挂载后再落 Portal。
 */
export interface PortalProps {
    children?: React.ReactNode;
    /** 目标容器，默认 document.body */
    container?: HTMLElement | null;
}

export default function UiPortal(props: PortalProps) {
    let [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted) return null;

    let target = props.container || (typeof document !== "undefined" ? document.body : null);
    if (!target) return null;

    return createPortal(props.children, target);
}
