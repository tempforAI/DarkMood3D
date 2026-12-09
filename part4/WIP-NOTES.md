# 第四部 3D 版：暂停时的工作笔记（完成后删除本文件）

暂停于 2026-12-05（用户要求暂停）。

## 已完成
- 目录、index.html、patch.js（高清图标、读档前载入前章）
- props4.js（监狱道具：喇叭、杜鹃钟、拱门、看守台、工作灯、香炉等）
- chars4.js（御堂轮椅；柏木右眼眼罩、银袖扣一对、nolink 隐左袖扣；圆城念珠在左手、右袖卷起三道白痕；吉良相机+左臂红袖章；杜鹃面具兜帽）
- world4.js（广播红光、喇叭闪动；台风雨+闪电与 @se thunder 同步；场景模式钟摆）
- hall4.js（中央看守所：看守台居中、木穹顶+天窗、一～五舍铁栅门、南入口铁栅门、椅背朝外人站椅后、番号卡、各章灯光 lamp/work/none、追悼会布置、柱子与杜鹃钟在雏的椅子后）
  已截图确认：全景、坐席镜头、裁判（喇叭）镜头、场景模式。

## 未完成（按顺序）
1. js/data/sets3d.js：34 个地点及变体（bridge clear/past, button_room clock, front_gate clear, punish_corridor flood, tunnel collapse, punish_cell flood, courtyard flood, temple past, sawmill past），室内挂喇叭，室外锚点要写 h；MAP3D。对照章节文本核对地点描述。
2. js/p4/games4.js：frames / sequence / compare 三种 3D 小游戏 + 跨章出示。对照原作规则。
3. css/part4.css（.fx-broadcast, .fx-lightning, 小游戏面板）
4. README.md（中文设计说明 + 核对与更正清单）、tools/validate.js
5. 全章 autoplay（tools/autoplay.js --game part4，启动需改 executablePath），截图、控制台错误
6. rebase 到 claude/darkmood3d-engine，推送，开草稿 PR，subscribe

## 已核对并更正（写进最终报告）
- 圆城：念珠与卷袖左右弄反 → 念珠左手、右袖卷起
- 柏木：袖扣原写金色 → 银色，一对
- 鸣泷「1123」番号是我编的 → 删除
- 中央看守所：看守台在北→正中；砖穹顶→木穹顶+天窗；门牌「第X舍」→「一～五」；入口实心门→铁栅门；人站椅前→站椅后、椅背朝外、有扶手；椅上名牌→番号卡；追悼会遗照 2→3（黒須、鬼塚、城之内）；追悼会照明=看守台四角工作灯；椅子 14 张靠墙、8 座围圈；吊灯为环形；喇叭灰色左上；柱子为八角木柱在雏的椅子处；地面同心石环；第四章只有工作灯、第五章停电；第五章审判全员坐下
- 未在原作写明、属于我的安排：雏靠柱子、御堂在律旁边以外的座次分组

## 要报告的引擎改动建议
- chars.js 的 white_glove_right_hand_only 用 side>0，手套左右镜像反了（沙夜）
- 审判厅裁判镜头偏移应可按席位配置（现在用 headWorld 的 λ 技巧绕开）

## 测试
- 截图脚本 halltest.js（Playwright + chrome-headless-shell，swiftshader），计划 JSON {ch, steps:[{name, js, wait}]}
- 现在控制台只有 3 个缺文件错误：sets3d.js、games4.js、part4.css 尚未写

## 引擎线程的说明（2026-12-04 收到，继续时核对）
- 每部 js/data/ 放 2D 原版数据原样不动，另加 game.js 与 sets3d.js（DM.SETS3D 每个背景 id 的 3D 修正 + DM.MAP3D 沙盘）
- 扩展点见 engine/README.md 末尾：DM.Games.register('compare', fn(def, api))；DM.SCRIPT_COMMANDS / DM.CMDS；DM.Props3D.B.x + RULES；DM.Hall3D.样式名
- 引擎改动：fates 表示死亡者从第 n-1 章审判起空位；judgeId 不在厅里坐着，只在说话时以红色幻影出现 —— 继续前要检查 hall4.js 的喇叭代理在新引擎下是否仍生效
- 引擎分支已前进（含第二部进度），继续前先 rebase 到最新的 claude/darkmood3d-engine


## 2026-12-09 第二次暂停时的进度
- 已重新跟上共用引擎最新版（rebase 到 1503c65，无冲突）。
- 新写 js/data/sets3d.js：全部场所 + 变体 + 广播喇叭 helper + 木工场锥子 state + MAP3D。只过了语法检查，还没截图验证。
- props4.js：分区开关板改为第三章/第五章列出的分区并集（去掉了臆造的「食堂」）；工具架锥子槽加白漆轮廓、o.full。
- 下一步：截图逐个场景检查（个别 anchors3d 的 type 名还要对照引擎 PR.B 确认存在：radio, phone, kettle, knifeRack, stove, sink, mic, safe, organ, lantern, futon, lowtable, gauge, generator, boiler, tools, baskets, hatch, blueprints, stoneLantern, bench, road, plate, clockface）；然后 games4.js、part4.css、README、autoplay。
