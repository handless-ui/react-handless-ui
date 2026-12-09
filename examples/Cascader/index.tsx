import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiCascader } from '../../src/index';

const REGIONS = [
    { value: "zj", label: "浙江", children: [{ value: "hz", label: "杭州" }, { value: "nb", label: "宁波" }] },
    { value: "js", label: "江苏", children: [{ value: "nj", label: "南京" }, { value: "sz", label: "苏州" }] }
];

function App() {

    let [val, setVal] = useState<string[]>([]);

    return (<div>
        <h3>级联选择</h3>
        <UiCascader options={REGIONS} value={val} onChange={(path: string[]) => setVal(path)} placeholder="选择地区" separator=" / "></UiCascader>
                <p>已选路径：{val.length ? val.join(" / ") : "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
