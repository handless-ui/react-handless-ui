import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiTreeSelect } from '../../src/index';

const TREE = [
    {
        key: "dept",
        label: "研发部",
        children: [{ key: "fe", label: "前端组" }, { key: "be", label: "后端组" }]
    },
    { key: "ops", label: "运维部" }
];

function App() {

    let [val, setVal] = useState("");

    return (<div>
        <h3>树形下拉</h3>
        <UiTreeSelect options={TREE} value={val} onSelect={(key: string) => setVal(key)} defaultExpanded={["dept"]} placeholder="选择部门"></UiTreeSelect>
                <p>当前值：{val || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
