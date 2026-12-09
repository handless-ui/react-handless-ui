import React from 'react';
import { createRoot } from 'react-dom/client';
import { UiVirtualList } from '../../src/index';

const ROWS = Array.from({ length: 500 }, (_, index) => "第 " + (index + 1) + " 行");

function App() {

    

    return (<div>
        <h3>虚拟列表</h3>
        <UiVirtualList items={ROWS} height={260} itemHeight={36} renderItem={(item: any, index: number) => (
                    <span style={{ display: "block", padding: "0 12px", lineHeight: "36px", borderBottom: "1px solid #f2f3f5" }}>
                        {index % 2 === 0 ? "偶" : "奇"} · {item}
                    </span>
                )}></UiVirtualList>
                <p>共 500 行，实际只渲染视口附近的行。</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
