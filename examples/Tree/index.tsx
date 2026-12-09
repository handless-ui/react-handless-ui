import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiTree } from '../../src/index';

const TREE = [
    {
        key: "src",
        label: "src",
        children: [
            { key: "src-a", label: "a.ts" },
            { key: "src-b", label: "b.ts" }
        ]
    },
    { key: "readme", label: "README.md" }
];

function App() {

    let [val, setVal] = useState<string[]>([]);

    return (<div>
        <h3>树形选择</h3>
        <UiTree items={TREE} value={val} onSelect={(v: string[]) => setVal(v)} defaultExpanded={["src"]} ariaLabel="文件树"></UiTree>
                <p>已选：{val.join("、") || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
