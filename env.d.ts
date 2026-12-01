import * as React from 'react';

declare module 'react' {
    namespace JSX {
        interface IntrinsicElements {
            // 组件内部使用的 ui-* 无头标签，统一放行（含 Select / Slider / Rating 等新增标签）
            [tag: `ui-${string}`]: any;
        }
    }
}
