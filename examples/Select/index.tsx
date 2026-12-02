import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiSelect } from '../../src/index';

const OPTIONS = [
    { value: "apple", label: "苹果" },
    { value: "banana", label: "香蕉" },
    { value: "cherry", label: "樱桃" }
];

function App() {

    let [val, setVal] = useState("apple");

    return (<div>
        <h3>下拉选择</h3>
        <UiSelect options={OPTIONS} value={val} onChange={(v: string) => setVal(v)} placeholder="选择水果"></UiSelect>
                <p>当前值：{val}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
