import { describe, it, expect, afterEach } from "vitest";
import { UiTree, UiVirtualList, UiInfiniteScroll, UiCascader, UiTreeSelect } from "../src/index";
import { mount, cleanup, click, fire, $, $$, h } from "./helpers";

afterEach(cleanup);

const TREE = [
    {
        key: "src", label: "src", children: [
            { key: "src-a", label: "a.ts" },
            { key: "src-b", label: "b.ts" }
        ]
    },
    { key: "readme", label: "README" }
];

describe("UiTree", () => {
    it("输出 tree / treeitem 语义与层级", () => {
        const { container } = mount(h(UiTree, { items: TREE, defaultExpanded: ["src"], ariaLabel: "文件" }));
        const root = $(container, "ui-tree")!;
        expect(root.getAttribute("role")).toBe("tree");
        expect(root.getAttribute("aria-label")).toBe("文件");
        const nodes = $$(container, "ui-tree-node");
        expect(nodes[0].getAttribute("role")).toBe("treeitem");
        expect(nodes[0].getAttribute("aria-level")).toBe("1");
        expect(nodes[0].getAttribute("aria-expanded")).toBe("true");
        expect($$(container, "ui-tree-group").length).toBe(1);
    });

    it("点击有子节点的节点只展开，不选中", () => {
        let selected: string[] | undefined;
        const { container } = mount(h(UiTree, { items: TREE, onSelect: (v: string[]) => (selected = v) }));
        click($$(container, "ui-tree-node")[0]);
        expect(selected).toBeUndefined();
        expect($(container, "ui-tree-node")!.getAttribute("aria-expanded")).toBe("true");
    });

    it("点击叶子选中并回传 key 数组", () => {
        let selected: string[] | undefined;
        const { container } = mount(h(UiTree, { items: TREE, defaultExpanded: ["src"], onSelect: (v: string[]) => (selected = v) }));
        const leaf = $$(container, "ui-tree-node").find((el) => el.textContent!.includes("a.ts"))!;
        click(leaf);
        expect(selected).toEqual(["src-a"]);
    });

    it("multiple 时累加选中", () => {
        let selected: string[] | undefined;
        const { container } = mount(h(UiTree, {
            items: TREE, multiple: true, defaultExpanded: ["src"],
            onSelect: (v: string[]) => (selected = v)
        }));
        const leaf = $$(container, "ui-tree-node").find((el) => el.textContent!.includes("a.ts"))!;
        click(leaf);
        expect(selected).toEqual(["src-a"]);
    });
});

describe("UiVirtualList", () => {
    const items = Array.from({ length: 100 }, (_, i) => `第 ${i} 行`);

    it("只渲染视口附近的行并输出上下占位", () => {
        const { container } = mount(h(UiVirtualList, {
            items, height: 260, itemHeight: 36, overscan: 3,
            renderItem: (item: any) => item
        }));
        const root = $(container, "ui-virtual-list")!;
        expect(root.getAttribute("role")).toBe("list");
        const rows = $$(container, ".ui-virtual-list-item");
        expect(rows.length).toBeLessThan(items.length);
        expect(rows.length).toBeLessThanOrEqual(Math.ceil(260 / 36) + 6 + 1);
        expect(rows[0].getAttribute("data-index")).toBe("0");
        const spacers = $$(container, ".ui-virtual-list-spacer");
        expect(spacers.length).toBe(2);
        expect(spacers[0].style.height).toBe("0px");
        expect($(container, ".ui-virtual-list-inner")!.style.height).toBe(`${100 * 36}px`);
    });
});

describe("UiInfiniteScroll", () => {
    it("滚到距底部距离内触发 onLoadMore", () => {
        let loads = 0;
        const { container } = mount(h(UiInfiniteScroll, { onLoadMore: () => (loads += 1) }, "列表"));
        const root = $(container, "ui-infinite-scroll")!;
        Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
        Object.defineProperty(root, "clientHeight", { value: 200, configurable: true });
        root.scrollTop = 800;
        fire(root, "scroll");
        expect(loads).toBe(1);
        expect($(container, "ui-infinite-scroll-sentinel")).not.toBeNull();
    });

    it("loading 期间不重复触发", () => {
        let loads = 0;
        const { container } = mount(h(UiInfiniteScroll, { loading: true, onLoadMore: () => (loads += 1) }, "列表"));
        const root = $(container, "ui-infinite-scroll")!;
        expect(root.getAttribute("aria-busy")).toBe("true");
        Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
        Object.defineProperty(root, "clientHeight", { value: 200, configurable: true });
        root.scrollTop = 900;
        fire(root, "scroll");
        expect(loads).toBe(0);
    });

    it("未到底部不触发", () => {
        let loads = 0;
        const { container } = mount(h(UiInfiniteScroll, { onLoadMore: () => (loads += 1) }, "列表"));
        const root = $(container, "ui-infinite-scroll")!;
        Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
        Object.defineProperty(root, "clientHeight", { value: 200, configurable: true });
        root.scrollTop = 100;
        fire(root, "scroll");
        expect(loads).toBe(0);
    });
});

describe("UiCascader", () => {
    const options = [
        {
            value: "zj", label: "浙江", children: [
                { value: "hz", label: "杭州" },
                { value: "nb", label: "宁波" }
            ]
        },
        { value: "js", label: "江苏" }
    ];

    it("展开后按层级渲染列", () => {
        const { container } = mount(h(UiCascader, { open: true, options, placeholder: "请选择地区" }));
        const trigger = $(container, "ui-cascader-trigger")!;
        expect(trigger.getAttribute("role")).toBe("combobox");
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        // 面板 Portal 到 body
        expect(document.querySelector("ui-cascader-content")).not.toBeNull();
        expect($$(document.body, "ui-cascader-column").length).toBe(1);
        click($$(document.body, "ui-cascader-column")[0].children[0] as HTMLElement);
        expect($$(document.body, "ui-cascader-column").length).toBe(2);
    });

    it("选中叶子提交完整路径并关闭", () => {
        let path: string[] | undefined;
        let open: boolean | undefined;
        mount(h(UiCascader, {
            open: true,
            options,
            onChange: (v: string[]) => (path = v),
            onOpenChange: (v: boolean) => (open = v)
        }));
        click($$(document.body, "ui-cascader-column")[0].children[0] as HTMLElement);
        const leaf = $$(document.body, "ui-cascader-column")[1].children[0] as HTMLElement;
        click(leaf);
        expect(path).toEqual(["zj", "hz"]);
        expect(open).toBe(false);
    });

    it("空值时展示占位文案", () => {
        const { container } = mount(h(UiCascader, { options, placeholder: "请选择地区" }));
        expect(container.textContent).toContain("请选择地区");
    });
});

describe("UiTreeSelect", () => {
    it("展开后渲染树形面板", () => {
        mount(h(UiTreeSelect, { open: true, options: TREE, defaultExpanded: ["src"] }));
        const content = document.querySelector("ui-tree-select-content")!;
        expect(content.getAttribute("role")).toBe("tree");
        expect($$(document.body, "ui-tree-select-node").length).toBeGreaterThan(1);
    });

    it("点击叶子选中、回传 key 并收起", () => {
        let selected: string | undefined;
        let open: boolean | undefined;
        mount(h(UiTreeSelect, {
            open: true, options: TREE, defaultExpanded: ["src"],
            onSelect: (k: string) => (selected = k),
            onOpenChange: (v: boolean) => (open = v)
        }));
        const leaf = $$(document.body, "ui-tree-select-node").find((el) => el.textContent!.includes("a.ts"))!;
        click(leaf);
        expect(selected).toBe("src-a");
        expect(open).toBe(false);
    });

    it("点击父节点只展开/收起", () => {
        let selected: string | undefined;
        mount(h(UiTreeSelect, {
            open: true, options: TREE,
            onSelect: (k: string) => (selected = k)
        }));
        click($$(document.body, "ui-tree-select-node")[0]);
        expect(selected).toBeUndefined();
        expect($$(document.body, "ui-tree-select-node")[0].getAttribute("aria-expanded")).toBe("true");
    });
});
