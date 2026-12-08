import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiDialog } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);

    return (<div>
        <h3>对话框</h3>
        <button onClick={() => setOpen(true)}>打开对话框</button>
                <UiDialog open={open} onOpenChange={setOpen} title="编辑资料" description="修改后点击保存生效">
                    <p>这里是对话框正文，Esc、遮罩和右上角关闭按钮都可以关掉它。</p>
                    <button onClick={() => setOpen(false)}>关闭</button>
                </UiDialog>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
