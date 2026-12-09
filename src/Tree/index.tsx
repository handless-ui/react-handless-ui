import React, { useState } from "react";
import { useRovingFocus } from "../_shared/useRovingFocus";
import type { TreeNodeData, TreeProps } from "../../types/Tree";

/** 树形选择：层级展开 / 收起 + 单选或多选 */
export default function UiTree(props: TreeProps) {
    let items = props.items || [];
    let value = props.value || [];
    let multiple = Boolean(props.multiple);
    let disabled = Boolean(props.disabled);
    let roving = useRovingFocus({ orientation: "vertical", loop: false });

    let [innerExpanded, setInnerExpanded] = useState<string[]>(props.defaultExpanded || []);
    let expanded = props.expanded === void 0 ? innerExpanded : props.expanded;

    let isExpanded = (key: string) => expanded.indexOf(key) > -1;
    let isSelected = (key: string) => value.indexOf(key) > -1;

    let expandChange = (next: string[]) => {
        if (props.expanded === void 0) setInnerExpanded(next);
        if (props.onExpandedChange) props.onExpandedChange.call(null, next);
    };

    let toggleExpand = (key: string) => {
        expandChange(isExpanded(key) ? expanded.filter((item) => item !== key) : expanded.concat(key));
    };

    let select = (key: string) => {
        if (!props.onSelect) return;
        if (multiple) {
            props.onSelect.call(null, isSelected(key) ? value.filter((item) => item !== key) : value.concat(key));
        } else {
            props.onSelect.call(null, [key]);
        }
    };

    // 用扁平化的「可见节点」驱动键盘：嵌套结构不影响 roving 的上下移动
    let visible: TreeNodeData[] = [];
    let walk = (list: TreeNodeData[], depth: number) => {
        list.forEach((node) => {
            visible.push(node);
            if (node.children && node.children.length && isExpanded(node.key)) {
                walk(node.children, depth + 1);
            }
        });
    };
    walk(items, 0);

    let focusedKey = (): string => {
        let element = document.activeElement as HTMLElement | null;
        return element && element.getAttribute("data-key") ? element.getAttribute("data-key") as string : "";
    };

    let renderNodes = (list: TreeNodeData[], depth: number): React.ReactNode => list.map((node) => {
        let hasChildren = Boolean(node.children && node.children.length);
        let open = isExpanded(node.key);
        let selected = isSelected(node.key);
        let itemDisabled = disabled || Boolean(node.disabled);

        return (<ui-tree-item key={node.key} class="ui-tree-item" data-depth={depth} role="none">
            <ui-tree-node
                class={"ui-tree-node" + (open ? " open" : "") + (selected ? " selected" : "") + (itemDisabled ? " disabled" : "")}
                role="treeitem"
                aria-level={depth + 1}
                aria-expanded={hasChildren ? open : undefined}
                aria-selected={selected}
                aria-disabled={itemDisabled || undefined}
                data-ui-roving="true"
                data-key={node.key}
                data-has-children={hasChildren ? "true" : "false"}
                data-expanded={open ? "true" : "false"}
                tabindex={-1}
                onClick={() => {
                    if (itemDisabled) return;
                    if (hasChildren) toggleExpand(node.key);
                    if (!hasChildren || props.changeOnSelect) select(node.key);
                }}
            >
                {hasChildren ? (<ui-tree-toggle
                    class="ui-tree-toggle"
                    aria-hidden="true"
                >{open ? "−" : "+"}</ui-tree-toggle>) : (<ui-tree-toggle class="ui-tree-toggle empty" aria-hidden="true"></ui-tree-toggle>)}
                <ui-tree-label class="ui-tree-label">{node.label}</ui-tree-label>
            </ui-tree-node>

            {hasChildren && open ? (<ui-tree-group class="ui-tree-group" role="group" data-depth={depth + 1}>
                {renderNodes(node.children as TreeNodeData[], depth + 1)}
            </ui-tree-group>) : null}
        </ui-tree-item>);
    });

    return (<ui-tree
        class={"ui-tree" + (disabled ? " disabled" : "")}
        role="tree"
        tabindex={disabled ? -1 : 0}
        aria-label={props.ariaLabel}
        aria-multiselectable={multiple || undefined}
        ref={roving.ref as React.RefObject<HTMLElement>}
        onKeyDown={(event: React.KeyboardEvent) => {
            if (disabled) return;
            let key = focusedKey();

            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                if (!key) return;
                let element = document.activeElement as HTMLElement;
                let hasChildren = element.getAttribute("data-has-children") === "true";
                if (event.key === "ArrowRight" && hasChildren && element.getAttribute("data-expanded") !== "true") {
                    event.preventDefault();
                    toggleExpand(key);
                }
                if (event.key === "ArrowLeft" && element.getAttribute("data-expanded") === "true") {
                    event.preventDefault();
                    toggleExpand(key);
                }
                return;
            }

            if (event.key === "Enter" || event.key === " ") {
                if (!key) return;
                event.preventDefault();
                let element = document.activeElement as HTMLElement;
                let hasChildren = element.getAttribute("data-has-children") === "true";
                if (event.key === " ") {
                    if (hasChildren) toggleExpand(key);
                    else select(key);
                } else {
                    select(key);
                }
                return;
            }

            roving.onKeyDown(event);
        }}
    >{renderNodes(items, 0)}</ui-tree>);
}
