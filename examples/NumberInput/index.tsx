import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiNumberInput } from '../../src/index';

function App() {

    let [val, setVal] = useState(3);

    return (<div>
        <h3>数字输入</h3>
        <UiNumberInput value={val} onChange={(v: any) => setVal(v)} min={0} max={10}></UiNumberInput>
                <p>当前值：{val}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
