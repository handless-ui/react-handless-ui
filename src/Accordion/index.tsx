import React, { useId } from "react";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { AccordionProps } from "../../types/Collapse";

/** 手风琴：多个可折叠项，支持单开 / 多开 */
export default function UiAccordion(props: AccordionProps) {
    let items = props.items || [];
    let value = props.value || [];
    let multiple = Boolean(props.multiple);
    let baseId = useId();
    let roving = useRovingFocus({ orientation: "vertical", loop: true });

    let isOpen = (key: string) => value.indexOf(key) > -1;

    let toggle = (key: string) => {
        if (!props.onChange) return;
        if (isOpen(key)) {
            props.onChange.call(null, value.filter((item) => item !== key));
        } else {
            props.onChange.call(null, multiple ? value.concat(key) : [key]);
        }
    };

    return (<ui-accordion
        ref={roving.ref as React.RefObject<HTMLElement>}
        class="ui-accordion"
        role="presentation"
        onKeyDown={roving.onKeyDown}
    >{
            items.map((item) => {
                let open = isOpen(item.key);
                let triggerId = baseId + "-" + item.key + "-trigger";
                let panelId = baseId + "-" + item.key + "-panel";

                return (<ui-accordion-item
                    key={item.key}
                    class={"ui-accordion-item " + (open ? "open" : "closed") + (item.disabled ? " disabled" : "")}
                    data-state={open ? "open" : "closed"}
                    data-key={item.key}
                >
                    <ui-accordion-trigger
                        class="ui-accordion-trigger"
                        id={triggerId}
                        role="button"
                        tabindex={item.disabled ? -1 : 0}
                        data-ui-roving="true"
                        data-key={item.key}
                        aria-expanded={open}
                        aria-controls={panelId}
                        aria-disabled={item.disabled || undefined}
                        onClick={() => {
                            if (item.disabled) return;
                            toggle(item.key);
                        }}
                        onKeyDown={(event: React.KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                toggle(item.key);
                            }
                        }}
                    >{item.title}</ui-accordion-trigger>

                    {open ? (<ui-accordion-panel
                        class="ui-accordion-panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                    >{props.children ? props.children(item, open) : null}</ui-accordion-panel>) : null}
                </ui-accordion-item>);
            })
        }</ui-accordion>);
}
