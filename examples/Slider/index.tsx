import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiSlider } from '../../src/index';

function App() {

    let [val, setVal] = useState(40);

    return (<div>
        <h3>滑块</h3>
        <UiSlider value={val} onChange={(v: any) => setVal(v)} min={0} max={100} step={10} ariaLabel="音量"></UiSlider>
                <p>当前值：{val}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
