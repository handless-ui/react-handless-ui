import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiPopover } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);

    return (<div>
        <h3>气泡浮层</h3>
        <UiPopover open={open} onOpenChange={setOpen} trigger={<button>点我打开气泡</button>} ariaLabel="帮助">
                    <p>这里是气泡内容，点外部或按 Esc 关闭。</p>
                </UiPopover>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
