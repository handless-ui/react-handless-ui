import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiOtp } from '../../src/index';

function App() {

    let [val, setVal] = useState("");

    return (<div>
        <h3>验证码</h3>
        <UiOtp value={val} onChange={(v: string) => setVal(v)} length={6} ariaLabel="验证码"></UiOtp>
                <p>当前值：{val || "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
