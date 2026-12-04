# DARK MOOD 3D 共用引擎

每一部 3D 版都是仓库里的一个子文件夹（`part1/`、`part2/`……），它们的 `index.html` 用相对路径 `../engine/...` 载入这里的引擎，所以直接双击打开 `partN/index.html`（file://）就能玩，不需要服务器。

## 目录

| 路径 | 内容 |
|---|---|
| `vendor/three.min.js` | three.js r170（固定版本，本地文件） |
| `css/style.css` | 原作界面样式（对话框、菜单、手账……） |
| `css/three.css` | 3D 版追加样式（3D 搜查标记、立体字幕、小游戏） |
| `js/engine/*` | 原作的剧本引擎：解析、状态、存档、音频、界面、解释器、菜单（与 2D 版基本一致） |
| `js/three/kit.js` | 体素 / 高清两种画风的几何、材质、程序化纹理、文字纹理 |
| `js/three/chars.js` | 3D 角色：由 `DM.CHARS` 的外观数据生成，表情、口型、眨眼、姿势、走路、坐姿 |
| `js/three/props.js` | 道具库（门、窗、书架、钟、船、神社……）与「锚点名 → 道具类型」规则 |
| `js/three/sets.js` | 把原作 `locations.js` 里每个场景的锚点矩形自动搭成 3D 房间 / 室外场景 |
| `js/three/hall.js` | 审判厅：`hall`（石造圆厅、站立证言台）与 `irori`（围炉而坐） |
| `js/three/world.js` | 渲染器 `DM.Render`（替换原作 2D 渲染器，接口不变）+ 镜头导演 |
| `js/three/art.js` | 人物胸像、证物图标、证物 3D 模型（替换原作 `Core.art`） |
| `js/three/explore.js` | 3D 搜查 / 自由行动、立体地图、自由时间 |
| `js/three/games.js` | 8 种审判小游戏的 3D 版 |
| `js/main.js` | 启动与主循环 |

## 一部作品需要提供的文件（`partN/`）

- `index.html`：照抄 `part1/index.html`，只改标题与本作的美术脚本。
- `js/data/game.js`：`DM.GAME`。3D 相关的字段：
  - `look`: `'voxel'`（体素像素风）或 `'hd'`（平滑高清）
  - `trialStyle`: `'hall'` 或 `'irori'`（也可以在 `hall.js` 里加新的审判厅，函数名即样式名）
  - `trialBg`、`judgeId`、`seats`、`fates`、`fateOverride`、`outdoor`、`titleBg`、`mapTitle`、`hpName`、`playerId`（默认 `ritsu`）
  - `fates`：沿用 2D 版手账的表 `{ id: [n, '死亡' | '鸦笼' | …] }`（从第 n 章起手账显示）。审判厅据此摆空位：状态含「死」的从第 n-1 章的审判起缺席（那次审判就是为他开的），其余（被关押等）从第 n 章起缺席。
  - `judgeId`：只靠广播 / 喇叭说话、从不在场的「主持者」（判官、白蛾）。审判厅里不给它实体座位，只在它说话时以半透明红色幻影浮现。
- `js/data/characters.js`、`locations.js`、`chapters/*.js`、`freetime.js`：原作剧情数据，原样复制。
- `js/data/endings.js`：`DM.ENDINGS`（没有分支结局就写空对象）。
- `js/data/sets3d.js`：`DM.SETS3D`（每个场景的 3D 配置，见 part1 的写法：`kind`、`W/D/H`、墙地面材质、`anchors3d` 覆盖自动摆放）与 `DM.MAP3D`（地图沙盘每个区域放什么模型）。没写配置的场景也能自动生成。
- `sets3d.js` 里户外场景可写 `snow: true`：树、屋顶、石灯笼、墓碑等道具自动加雪顶；`DM.MAP3D.snow` 同理作用于沙盘。
- 证物图标：第一部用 `js/art/{palette,pixel,icons}.js`（`DM.ArtIcons.draw(id)`）；第二部用原作的高清矢量图标 `js/hd/kit.js`（`DM.HK`）+ `js/hd/icons.js`（`DM.HDIcon`）。`art.js` 两种都认。

## 测试

```
node tools/autoplay.js prologue --game part1 [--fail] [--walk] [--all] [--shots 目录]
node tools/autoplay.js prologue --game part2 --all
node part1/tools/validate.js
node part2/tools/validate.js
```
`autoplay.js` 用无头浏览器自动推进对话、跑遍调查点、解开所有小游戏（引擎提供 `DM.Games.solve()` / `DM.Games.fail()` 与 `DM.Explore.debugTrigger(i)` 测试接口），报告控制台错误。

## 扩展点（第三部以后用）

引擎文件只由引擎维护者改；每部在自己的文件夹里用下面这些钩子加东西，在 `index.html` 里把自己的脚本放在引擎脚本之后、`js/main.js` 之前。

- **新剧本指令**：`DM.SCRIPT_COMMANDS.forum = 'words';`（参数格式：`words` / `text` / `first+text` / `words+text`），再注册执行函数 `DM.CMDS = DM.CMDS || {}; DM.CMDS.forum = function (args, op, sceneState) { … 返回 Promise 或 undefined };`。
- **新小游戏类型**：`DM.Games.register('frames', function (def, api) { … return Promise; })`。`api` 里有内部工具：`layer`、`closeLayer`、`viewDiv`、`banner`、`msg`、`wrong`（扣信念 + 按次数给提示）、`succeed`、`thresholds`、`mindSpace`、`mind`、`camPoint`、`q3d`、`placeQ`、`pin`、`onTick`、`chapterEvidence`、`evDesc`、`ease`、`setCtl({solve})`（给自动测试）、`setActive({key})`（键盘）。规则请照 2D 原版的 `games.js` 写。
- **新道具模型**：`DM.Props3D.B.myProp = function (g, w, h, d, P, o) { … }`，并往 `DM.Props3D.RULES` 前面插一条 `[/正则/, 'myProp', 'floor', { w, h, d }]` 让锚点名自动对应；也可以在 `sets3d.js` 的 `anchors3d` 里直接写 `type: 'myProp'`，或用 `extra(g, set, K, PR, variant)` 自由搭建。
- **新审判厅**：`DM.Hall3D.myStyle = function (withSeats) { … }`，`game.js` 里写 `trialStyle: 'myStyle'`（返回值的字段照 `hall.js` 里的 `hall` / `irori`）。
- **人物外观**：由 `characters.js` 的 `visual` 字段生成，不需要另外注册。
