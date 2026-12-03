import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiCombobox } from '../../src/index';

const OPTIONS = ["北京", "上海", "广州", "深圳", "杭州", "南京"].map((v) => ({ value: v, label: v }));

function App() {

    let [val, setVal] = useState("");

    return (<div>
        <h3>可输入下拉</h3>
        <UiCombobox options={OPTIONS} value={val} onChange={(v: string) => setVal(v)} placeholder="输入城市名搜索"></UiCombobox>
                <p>当前值：{val || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
