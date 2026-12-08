import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiAlertDialog } from '../../src/index';

function App() {

    let [open, setOpen] = useState(false);
    let [result, setResult] = useState("");

    return (<div>
        <h3>确认弹窗</h3>
        <button onClick={() => setOpen(true)}>删除数据</button>
                <UiAlertDialog open={open} onOpenChange={setOpen} title="确认删除" description="删除后不可恢复，确定继续吗？">
                    <button onClick={() => { setResult("已删除"); setOpen(false); }}>确认删除</button>
                    <button onClick={() => { setResult("已取消"); setOpen(false); }}>取消</button>
                </UiAlertDialog>
                <p>结果：{result || "（未操作）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
