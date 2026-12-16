# 网页简历前端

React 18 + TypeScript + Vite。运行 `npm ci` 安装依赖，再运行 `npm run dev`，打开 http://127.0.0.1:5178。

问答接口 `/api/chat` 通过 Vite 转发到本机 8791 端口。使用问答前，在桌面的 `resume-agent-backend` 目录运行 `./start.sh`。

- `src/main.tsx` 挂载 React 并加载样式。
- `src/App.tsx` 组装页面、控制问答窗口。
- `src/components/` 存放公共页面组件。
- `src/features/resume/` 存放简历内容、项目卡片及各区块。
- `src/features/chat/` 存放问答界面、消息状态及 SSE 接口逻辑。
- `src/styles/` 存放全局样式。

运行 `npm run typecheck` 单独检查类型，或运行 `npm run build` 检查类型并生成 `dist/`。
