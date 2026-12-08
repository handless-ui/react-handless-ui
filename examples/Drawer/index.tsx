import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiDrawer } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);
    let [placement, setPlacement] = useState<any>("right");

    return (<div>
        <h3>抽屉</h3>
        <button onClick={() => setOpen(true)}>打开抽屉</button>
                <button onClick={() => setPlacement(placement === "right" ? "left" : "right")}>切换方向</button>
                <UiDrawer open={open} onOpenChange={setOpen} placement={placement} title="筛选条件">
                    <p>抽屉从 {placement} 侧滑出，Esc 与遮罩都能关闭。</p>
                    <button onClick={() => setOpen(false)}>关闭</button>
                </UiDrawer>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
