import { useEffect } from "react";

/**
 * 弹层打开时锁定背景滚动。
 *
 * 用计数而不是「开就设、关就还」，这样多层弹层叠加时
 * 只有最后一层关闭才恢复 body 的 overflow。
 */
let lockCount = 0;
let originOverflow: string | null = null;

export function useLockScroll(locked: boolean) {
    useEffect(() => {
        if (!locked || typeof document === "undefined") return;

        if (lockCount === 0) {
            originOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
        }
        lockCount += 1;

        return () => {
            lockCount -= 1;
            if (lockCount === 0) {
                document.body.style.overflow = originOverflow || "";
                originOverflow = null;
            }
        };
    }, [locked]);
}
