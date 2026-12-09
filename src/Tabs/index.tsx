import React, { useId } from "react";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { TabsProps } from "../../types/Collapse";

/** 标签页：横向 / 纵向标签列表 + 对应面板，方向键切换即选中 */
export default function UiTabs(props: TabsProps) {
    let items = props.items || [];
    let value = props.value;
    let orientation = props.orientation === "vertical" ? "vertical" as const : "horizontal" as const;
    let baseId = useId();

    let roving = useRovingFocus({
        orientation,
        loop: true,
        onMove: (element) => {
            let key = element.getAttribute("data-key");
            if (!key) return;
            if (key === value) return;
            if (props.onChange) props.onChange.call(null, key);
        }
    });

    let active = items.find((item) => item.key === value) || items[0];

    return (<ui-tabs
        class={"ui-tabs " + orientation}
        data-orientation={orientation}
    >
        <ui-tabs-list
            ref={roving.ref as React.RefObject<HTMLElement>}
            class="ui-tabs-list"
            role="tablist"
            aria-orientation={orientation}
            aria-label={props.ariaLabel}
            onKeyDown={roving.onKeyDown}
        >{
                items.map((item) => {
                    let selected = active ? item.key === active.key : false;
                    return (<ui-tabs-trigger
                        key={item.key}
                        class={"ui-tabs-trigger " + (selected ? "selected" : "") + (item.disabled ? " disabled" : "")}
                        id={baseId + "-" + item.key + "-tab"}
                        role="tab"
                        tabindex={selected ? 0 : -1}
                        data-ui-roving="true"
                        data-key={item.key}
                        aria-selected={selected}
                        aria-controls={baseId + "-" + item.key + "-panel"}
                        aria-disabled={item.disabled || undefined}
                        onClick={() => {
                            if (item.disabled) return;
                            if (props.onChange) props.onChange.call(null, item.key);
                        }}
                        onKeyDown={(event: React.KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                if (props.onChange) props.onChange.call(null, item.key);
                            }
                        }}
                    >{item.label}</ui-tabs-trigger>);
                })
            }</ui-tabs-list>

        {active ? (<ui-tabs-panel
            class="ui-tabs-panel"
            id={baseId + "-" + active.key + "-panel"}
            role="tabpanel"
            aria-labelledby={baseId + "-" + active.key + "-tab"}
            tabindex={0}
        >{props.children ? props.children(active) : null}</ui-tabs-panel>) : null}
    </ui-tabs>);
}
