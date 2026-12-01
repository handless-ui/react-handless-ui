import { useEffect, useState } from "react";

/**
 * 让「关闭」晚一步发生：元素先留在 DOM 里播完退出动画，再真正卸载。
 *
 * 只负责「什么时候还在」，样式和动画时长交给消费者的 CSS。
 */
export interface PresenceOptions {
    /** 退出动画的兜底时长（毫秒），动画没触发 transitionend 时按它收尾 */
    duration?: number;
}

export function usePresence(open: boolean, options: PresenceOptions = {}) {
    let { duration = 300 } = options;
    let [present, setPresent] = useState(Boolean(open));

    useEffect(() => {
        if (open) {
            setPresent(true);
            return;
        }
        if (!present) return;

        let timer = window.setTimeout(() => setPresent(false), duration);
        return () => window.clearTimeout(timer);
    }, [open, present, duration]);

    let onTransitionEnd = (event: React.TransitionEvent) => {
        if (open) return;
        // 忽略子元素冒泡上来的动画
        if (event.target !== event.currentTarget) return;
        setPresent(false);
    };

    return { present, onTransitionEnd };
}
