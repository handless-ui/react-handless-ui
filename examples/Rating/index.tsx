import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiRating } from '../../src/index';

function App() {

    let [val, setVal] = useState(3);

    return (<div>
        <h3>评分</h3>
        <UiRating value={val} onChange={(v: number) => setVal(v)} max={5} ariaLabel="评分"></UiRating>
                <p>当前值：{val} 分</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
