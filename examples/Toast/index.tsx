import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiToast } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);

    return (<div>
        <h3>轻提示</h3>
        <button onClick={() => setOpen(true)}>显示提示</button>
                <UiToast open={open} onClose={() => setOpen(false)} duration={2000} tone="success">
                    保存成功，2 秒后自动消失
                </UiToast>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
