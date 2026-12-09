import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiCollapsible } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);

    return (<div>
        <h3>折叠面板</h3>
        <UiCollapsible open={open} onOpenChange={setOpen} trigger={<span>展开更多说明</span>} ariaLabel="说明">
                    <p>这里是折叠内容：组件只负责开合状态与 aria，样式全部由你决定。</p>
                </UiCollapsible>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
