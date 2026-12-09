import React, { useId } from "react";
import type { CollapsibleProps } from "../../types/Collapse";

/** 折叠面板：一个触发器 + 一块可开合的内容 */
export default function UiCollapsible(props: CollapsibleProps) {
    let open = Boolean(props.open);
    let disabled = Boolean(props.disabled);
    let baseId = useId();
    let contentId = baseId + "-content";

    let change = (next: boolean) => {
        if (props.onOpenChange) props.onOpenChange.call(null, next);
    };

    return (<ui-collapsible
        class={"ui-collapsible " + (open ? "open" : "closed") + (disabled ? " disabled" : "")}
        data-state={open ? "open" : "closed"}
        aria-disabled={disabled || undefined}
    >
        <ui-collapsible-trigger
            class="ui-collapsible-trigger"
            role="button"
            tabindex={disabled ? -1 : 0}
            aria-expanded={open}
            aria-controls={open ? contentId : undefined}
            onClick={() => { if (!disabled) change(!open); }}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (disabled) return;
                if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    change(!open);
                }
            }}
        >{props.trigger}</ui-collapsible-trigger>

        {open ? (<ui-collapsible-content
            class="ui-collapsible-content"
            id={contentId}
            role="region"
            aria-label={props.ariaLabel}
        >{props.children}</ui-collapsible-content>) : null}
    </ui-collapsible>);
}
