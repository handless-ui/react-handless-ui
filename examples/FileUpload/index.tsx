import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UiFileUpload } from '../../src/index';

function App() {

    let [files, setFiles] = useState<any[]>([]);

    return (<div>
        <h3>文件上传</h3>
        <UiFileUpload value={files} onChange={(v: any[]) => setFiles(v)} multiple maxSize={5 * 1024 * 1024}>
                    选择文件
                </UiFileUpload>
                <p>队列：{files.length ? files.map((item) => item.name).join("、") : "（空）"}</p>
    </div>);

}

createRoot(document.getElementById('app') as HTMLElement).render(<App />);
