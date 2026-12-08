import React from "react";
import { DialogBase, type DialogPlacement } from "./base";
import type { DialogProps } from "../../types/Dialog";

export default function UiDialog(props: DialogProps) {
    let open = Boolean(props.open);

    return (<DialogBase
        kind="dialog"
        placement={(props.placement || "center") as DialogPlacement}
        open={open}
        onOpenChange={(next) => {
            if (props.onOpenChange) props.onOpenChange.call(null, next);
        }}
        title={props.title}
        description={props.description}
        ariaLabel={props.ariaLabel}
        closeOnEsc={props.closeOnEsc !== false}
        closeOnOverlay={props.closeOnOverlay !== false}
        lockScroll={props.lockScroll !== false}
        showClose={props.showClose !== false}
    >{props.children}</DialogBase>);
}
