import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiTabs } from '../../src/index';

const ITEMS = [
    { key: "a", label: "概览" },
    { key: "b", label: "配置" },
    { key: "c", label: "日志" }
];

function App() {

    let [val, setVal] = useState("a");

    return (<div>
        <h3>标签页</h3>
        <UiTabs items={ITEMS} value={val} onChange={(key: string) => setVal(key)} ariaLabel="面板">
                    {(item: any) => (<p>{item.label} 面板内容，方向键可切换标签。</p>)}
                </UiTabs>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
