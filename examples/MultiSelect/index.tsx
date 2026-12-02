import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiMultiSelect } from '../../src/index';

const OPTIONS = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" }
];

function App() {

    let [val, setVal] = useState<string[]>(["react"]);

    return (<div>
        <h3>下拉多选</h3>
        <UiMultiSelect options={OPTIONS} value={val} onChange={(v: string[]) => setVal(v)} placeholder="选择框架"></UiMultiSelect>
                <p>已选：{val.join("、") || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
