import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiInfiniteScroll } from '../../src/index';

function App() {

    let [rows, setRows] = useState<number[]>(Array.from({ length: 20 }, (_, i) => i + 1));
    let [loading, setLoading] = useState(false);
    let loadMore = () => {
        if (loading) return;
        setLoading(true);
        setTimeout(() => {
            setRows((list) => list.concat(list.length + 1));
            setLoading(false);
        }, 600);
    };

    return (<div>
        <h3>触底加载</h3>
        <UiInfiniteScroll onLoadMore={loadMore} loading={loading} height={260} distance={40}>
                    {rows.map((row) => (<div key={row} style={{ padding: 10, borderBottom: "1px solid #f2f3f5", fontSize: 13 }}>第 {row} 项</div>))}
                    {loading ? <p style={{ textAlign: "center" }}>加载中…</p> : null}
                </UiInfiniteScroll>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
