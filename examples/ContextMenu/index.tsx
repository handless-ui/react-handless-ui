import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiContextMenu } from '../../src/index';

const ITEMS = [
    { key: "copy", label: "复制" },
    { key: "rename", label: "重命名" },
    { key: "delete", label: "删除", danger: true }
];

function App() {

    let [open, setOpen] = useState(false);
    let [last, setLast] = useState("");

    return (<div>
        <h3>右键菜单</h3>
        <UiContextMenu open={open} onOpenChange={setOpen} items={ITEMS} onSelect={(key: string) => setLast(key)}>
                    <div style={{ padding: 40, border: "1px dashed #dcdfe6", borderRadius: 10, textAlign: "center", color: "#909399" }}>
                        在这个区域点右键（或按 Shift+F10）呼出菜单
                    </div>
                </UiContextMenu>
                <p>最后选择：{last || "（无）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
