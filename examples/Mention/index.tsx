import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiMention } from '../../src/index';

const OPTIONS = [
    { value: "alice", label: "Alice" },
    { value: "bob", label: "Bob" },
    { value: "carol", label: "Carol" }
];

function App() {

    let [val, setVal] = useState("");

    return (<div>
        <h3>提及输入</h3>
        <UiMention value={val} onChange={(v: string) => setVal(v)} options={OPTIONS} rows={4} placeholder="输入 @ 提及成员"></UiMention>
                <p>内容：{val || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
