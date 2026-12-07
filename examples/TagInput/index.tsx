import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiTagInput } from '../../src/index';

function App() {

    let [val, setVal] = useState<string[]>(["React"]);

    return (<div>
        <h3>标签输入</h3>
        <UiTagInput value={val} onChange={(v: string[]) => setVal(v)} max={5} placeholder="输入后回车添加"></UiTagInput>
                <p>标签：{val.join("、") || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
