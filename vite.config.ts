import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    server: {
        port: 20000,
        host: "0.0.0.0"
    },
    plugins: [
        react({
            jsxRuntime: "classic"
        }),
    ],
    build: {
        rollupOptions: {
            // react-dom 也要外部化：Portal 用 createPortal，打进包里会变成两份运行时
            external: ["react", "react-dom"],
            output: {
                globals: {
                    react: "React",
                    "react-dom": "ReactDOM"
                }
            }
        },
        minify: false,
        sourcemap: true,
        cssCodeSplit: true,
        lib: {
            entry: "./src/index.ts",
            name: "ReactHandlessUI",
            fileName: "react-handless-ui",
            formats: ["es", "umd", "iife"]
        }
    }
});