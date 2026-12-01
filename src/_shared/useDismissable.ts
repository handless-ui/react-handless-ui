import { useEffect } from "react";

/**
 * 点击外部 / 按 Esc 关闭弹层。
 *
 * 多层弹层（比如弹窗里再开一个下拉）叠加时，只有最上面一层响应，
 * 避免 ESC 一次把整摞都关掉。
 */
export type DismissReason = "outside" | "escape";

interface Layer {
    enabled: boolean;
    inside: (target: Node) => boolean;
    onDismiss: (reason: DismissReason) => void;
}

const layers: Layer[] = [];
let listening = false;

function topLayer(): Layer | undefined {
    for (let index = layers.length - 1; index >= 0; index -= 1) {
        if (layers[index].enabled) return layers[index];
    }
    return void 0;
}

function handlePointerDown(event: PointerEvent) {
    let layer = topLayer();
    if (!layer) return;
    if (event.target instanceof Node && layer.inside(event.target)) return;
    layer.onDismiss("outside");
}

function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape") return;
    let layer = topLayer();
    if (!layer) return;
    layer.onDismiss("escape");
}

function listen() {
    if (listening || typeof document === "undefined") return;
    listening = true;
    // 用捕获阶段，保证在业务自己的 onClick 之前拿到事件
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown, true);
}

function unlisten() {
    if (!listening || typeof document === "undefined") return;
    listening = false;
    document.removeEventListener("pointerdown", handlePointerDown, true);
    document.removeEventListener("keydown", handleKeyDown, true);
}

export interface DismissableOptions {
    /** 是否生效，一般接弹层的打开状态 */
    enabled: boolean;
    /** 弹层自身的 DOM，命中内部元素时不关闭 */
    ref: React.RefObject<HTMLElement | null>;
    onDismiss: (reason: DismissReason) => void;
}

export function useDismissable(options: DismissableOptions) {
    let { enabled, ref, onDismiss } = options;

    useEffect(() => {
        if (typeof document === "undefined") return;

        let layer: Layer = {
            enabled,
            inside: (target) => {
                let element = ref.current;
                return element ? element.contains(target) : false;
            },
            onDismiss: (reason) => {
                if (onDismiss) onDismiss(reason);
            }
        };

        layers.push(layer);
        listen();

        return () => {
            let index = layers.indexOf(layer);
            if (index > -1) layers.splice(index, 1);
            if (!layers.length) unlisten();
        };
    }, [enabled, onDismiss]);
}
