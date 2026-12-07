# NovelAI Studio (`nai.studio`) v0.4.0

NeuroBook(https://github.com/notnotype/neuro-book) 的 NovelAI 文生图工作室插件。

## 主要功能

- **多套配置预设**：独立管理模型、画幅、采样参数（Steps / CFG / Rescale / Sampler / Noise / UC Preset / Variety+）、画师串与全局负面词。
- **V4 / V4.5 / V5 多角色独立槽位（`char_captions`）**：角色库 + 服装预设 + 交互式 2D 站位舞台与 5×5 宫格 / XY 坐标微调，防止多角色串色。
- **批量抽卡与可靠请求**：支持 1~4 张连抽与底部缩略条挑选、生成中随时取消、429/5xx 自动退避重试、API 连通性测试与 Anlas 余额查询。
- **本地 14 万条 Danbooru 词库**：支持英文前缀、首字母缩写、中文反查、别名一键修正，以及 NAI V4 `source#`/`target#`/`mutual#` 与 A1111 权重一键转换。
- **完整历史与作品工作流**：历史缩略图与大图灯箱预览、完整参数一键还原、自动清理缓存、一键写入作品 `插图/` 目录并插入到任意 Markdown 文件（末尾或一级标题正下方）。
- **Agent 原生集成**：向 NeuroBook Agent 提供 `nai_list_presets`、`nai_save_character`、`nai_generate` 三个工具，与侧栏面板实时同步。

## 安装方法

1. 解压本压缩包，得到 `nai.studio` 文件夹（内含 `package.json`、`browser.js`、`server.js`、`project.js` 等文件）。
2. 打开 NeuroBook，进入 **设置 → 插件**，点击 **安装…**。
3. 填入解压后的 `nai.studio` 文件夹完整路径并确认安装。
4. 重启 NeuroBook 后，打开任意作品即可在侧栏看到 **NovelAI 文生图** 面板（也可在命令面板搜索「打开 NovelAI 文生图面板」）。

## 首次配置

1. 切换到面板的 **「预设与密钥」** 页，填写 NovelAI API Key（`pst-...`）及调用地址（默认官方地址 `https://image.novelai.net/ai/generate-image`）。
2. 点击 **「测试连接 / 查询 Anlas 余额」** 验证可用性后点击保存。
3. 根据你的作品自由添加画师串、全局负面词与角色/服装预设。
