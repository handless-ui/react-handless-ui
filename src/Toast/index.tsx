import React, { useEffect } from "react";
import UiPortal from "../_shared/Portal";
import type { ToastProps } from "../../types/Toast";

export default function UiToast(props: ToastProps) {
    let open = Boolean(props.open);
    let duration = props.duration === void 0 ? 3000 : props.duration;
    let tone = props.tone || "info";
    let polite = tone !== "error";

    let close = () => {
        if (props.onClose) props.onClose.call(null);
    };

    useEffect(() => {
        if (!open || duration <= 0) return;
        let timer = setTimeout(() => {
            if (props.onClose) props.onClose.call(null);
        }, duration);

        return () => clearTimeout(timer);
    }, [open, duration]);

    return (<UiPortal>
        <ui-toast-region
            class="ui-toast-region"
            data-placement={props.placement || "top-right"}
            role="status"
            aria-live={polite ? "polite" : "assertive"}
            aria-atomic="true"
        >
            {open ? (<ui-toast class="ui-toast open" data-state="open" data-tone={tone} aria-label={props.ariaLabel}>
                <ui-toast-content class="ui-toast-content">{props.children}</ui-toast-content>
                {props.showClose === false ? null : (<ui-toast-close
                    class="ui-toast-close"
                    role="button"
                    tabindex={0}
                    aria-label={props.closeLabel || "关闭提示"}
                    onClick={close}
                    onKeyDown={(event: React.KeyboardEvent) => {
                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            close();
                        }
                    }}
                >×</ui-toast-close>)}
            </ui-toast>) : null}
        </ui-toast-region>
    </UiPortal>);
}
