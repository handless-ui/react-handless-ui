import React, { useEffect, useId, useRef } from "react";
import UiPortal from "../_shared/Portal";
import { useFocusScope } from "../_shared/FocusScope";
import { useLockScroll } from "../_shared/useLockScroll";

/**
 * Dialog / AlertDialog / Drawer 共用的结构。
 *
 * 三者只是「标签名 + 默认行为」不同：
 *   Dialog       role=dialog       Esc 关闭、点遮罩关闭
 *   AlertDialog  role=alertdialog  Esc 与遮罩都不关闭，必须点按钮
 *   Drawer       从侧边滑出        默认贴右侧
 */
export type DialogPlacement = "center" | "top" | "bottom" | "left" | "right";

export interface DialogBaseProps {
    /** 内部区分，不对外 */
    kind: "dialog" | "alertdialog" | "drawer";
    placement: DialogPlacement;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: React.ReactNode;
    description?: React.ReactNode;
    ariaLabel?: string;
    closeOnEsc: boolean;
    closeOnOverlay: boolean;
    lockScroll: boolean;
    showClose: boolean;
    children?: React.ReactNode;
}

export function DialogBase(props: DialogBaseProps) {
    let { kind, placement, open, onOpenChange } = props;
    let baseId = useId();
    let contentRef = useRef<HTMLDivElement | null>(null);

    let titleId = baseId + "-title";
    let descId = baseId + "-desc";

    useLockScroll(open && props.lockScroll);

    useFocusScope(contentRef, { trapped: true, autoFocus: true });

    useEffect(() => {
        if (!open || !props.closeOnEsc) return;
        if (typeof document === "undefined") return;

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.stopPropagation();
                onOpenChange(false);
            }
        };

        document.addEventListener("keydown", onKeyDown, true);
        return () => document.removeEventListener("keydown", onKeyDown, true);
    }, [open, props.closeOnEsc, onOpenChange]);

    let close = () => onOpenChange(false);

    return (<UiPortal>
        {open ? (<div
            className={"ui-" + kind + " open"}
            data-placement={placement}
            data-state="open"
            role={kind === "alertdialog" ? "alertdialog" : "dialog"}
            aria-modal="true"
            aria-labelledby={props.title ? titleId : undefined}
            aria-describedby={props.description ? descId : undefined}
            aria-label={props.title || props.description ? undefined : props.ariaLabel}
        >
            <div
                className={"ui-" + kind + "-overlay"}
                aria-hidden="true"
                onClick={() => {
                    if (props.closeOnOverlay) close();
                }}
            ></div>

            <div className={"ui-" + kind + "-content"} ref={contentRef} tabIndex={-1}>
                {props.title ? (<div id={titleId} className={"ui-" + kind + "-title"}>{props.title}</div>) : null}
                {props.description ? (<div id={descId} className={"ui-" + kind + "-description"}>{props.description}</div>) : null}

                <div className={"ui-" + kind + "-body"}>{props.children}</div>

                {props.showClose ? (<div
                    className={"ui-" + kind + "-close"}
                    role="button"
                    tabIndex={0}
                    aria-label="关闭"
                    onClick={close}
                    onKeyDown={(event: React.KeyboardEvent) => {
                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            close();
                        }
                    }}
                >×</div>) : null}
            </div>
        </div>) : null}
    </UiPortal>);
}
