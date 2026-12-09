import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiAccordion } from '../../src/index';

const ITEMS = [
    { key: "intro", title: "组件介绍" },
    { key: "usage", title: "使用方式" },
    { key: "faq", title: "常见问题" }
];

function App() {

    let [val, setVal] = useState<string[]>(["intro"]);

    return (<div>
        <h3>手风琴</h3>
        <UiAccordion items={ITEMS} value={val} onChange={(v: string[]) => setVal(v)}>
                    {(item: any, open: boolean) => (<p>{open ? item.title + "：这里是展开内容" : "（收起）"}</p>)}
                </UiAccordion>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
