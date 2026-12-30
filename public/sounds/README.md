# 盲盒音效文件

请将你制作的音频文件放在当前目录（项目中的 `public/sounds/`），并使用以下文件名：

| 文件名 | 用途 |
| --- | --- |
| `click.mp3` | 点击选择盲盒 |
| `open.mp3` | 开始开盒 |
| `reveal.mp3` | 卡片翻转揭晓 |

目前代码默认读取 MP3。也可以修改 `src/utils/sound.ts` 中的 `SOUND_FILES` 路径，使用 WAV 或 OGG 文件。

音频通过网站根路径加载，例如 `/sounds/click.mp3`。文件放入这里后无需再修改组件中的 `playSound('click')` 等调用。
