import React from "react";
import { DialogBase, type DialogPlacement } from "./base";
import type { DrawerProps } from "../../types/Dialog";

/**
 * 侧边抽屉：和 Dialog 同一套底座，默认从右侧滑出，
 * placement 传 left / right / bottom 即可换方向。
 */
export default function UiDrawer(props: DrawerProps) {
    let open = Boolean(props.open);

    return (<DialogBase
        kind="drawer"
        placement={(props.placement || "right") as DialogPlacement}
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
