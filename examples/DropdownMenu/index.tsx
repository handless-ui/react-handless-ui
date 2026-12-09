import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiDropdownMenu } from '../../src/index';

const ITEMS = [
    { key: "edit", label: "编辑" },
    { key: "copy", label: "复制链接" },
    { key: "delete", label: "删除", danger: true }
];

function App() {

    let [open, setOpen] = useState(false);
    let [last, setLast] = useState("");

    return (<div>
        <h3>下拉菜单</h3>
        <UiDropdownMenu open={open} onOpenChange={setOpen} trigger={<button>操作菜单</button>} items={ITEMS} onSelect={(key: string) => setLast(key)}></UiDropdownMenu>
                <p>最后选择：{last || "（无）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
