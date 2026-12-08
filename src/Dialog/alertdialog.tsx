import React from "react";
import { DialogBase } from "./base";
import type { AlertDialogProps } from "../../types/Dialog";

/**
 * 确认型弹窗：读屏会以 alertdialog 播报，Esc 与点遮罩都不关闭，
 * 必须由里面的按钮显式确认或取消。
 */
export default function UiAlertDialog(props: AlertDialogProps) {
    let open = Boolean(props.open);

    return (<DialogBase
        kind="alertdialog"
        placement="center"
        open={open}
        onOpenChange={(next) => {
            if (props.onOpenChange) props.onOpenChange.call(null, next);
        }}
        title={props.title}
        description={props.description}
        ariaLabel={props.ariaLabel}
        closeOnEsc={false}
        closeOnOverlay={false}
        lockScroll
        showClose={false}
    >{props.children}</DialogBase>);
}
