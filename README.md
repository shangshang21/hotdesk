# Hotdesk · 报馆

**一座会工作的报馆，一篇有来处的文章。**

Hotdesk 是一个本地优先、可由 Agent 驱动的交互电影式自媒体生产工作台。将《一条街》里的手绘报馆与实际编辑流水线连起来：每一幕随本次选题的实际来源、核验事实、写作角度、当前稿件与审查结果更新，最后阅读真正通过检查的文章。它不是模拟报馆经营的游戏，而是一间看得见生产过程的工作室。

![报馆开场实机画面，夜街与稿签](docs/screenshots/01-opening.jpg)

<sub>实际运行页面 · 离线合成演练 · 非真实新闻。此截图使用真实 3D 场景制作的静音 30 FPS 预渲染镜头；画面内的示意与本次实况稿签有明确区分。</sub>

## 一夜之间

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/02-archive.jpg" alt="资料核实幕：原稿与来源" />
      <b>查证</b> · 不是热搜说了什么，而是材料能证明什么。
    </td>
    <td width="50%">
      <img src="docs/screenshots/03-editorial.jpg" alt="编辑圆桌幕：三人讨论稿件" />
      <b>圆桌</b> · 把同一份事实放到不同读者面前。
    </td>
  </tr>
  <tr>
    <td>
      <img src="docs/screenshots/04-press.jpg" alt="印刷间幕：三平台校样" />
      <b>印刷间</b> · 为今日头条、企鹅号、百家号分别成稿。
    </td>
    <td>
      <img src="docs/screenshots/05-proof.jpg" alt="报纸交付幕与实存稿件" />
      <b>交付</b> · 有效稿件通过审稿后，才展开报纸。
    </td>
  </tr>
</table>

<sub>画面为同一离线合成演练的实机截图。人物动作是工序的叙事表达，不代表实际真人操作。</sub>

[实际文章阅读界面](docs/screenshots/08-article.jpg) · [后台工作站](docs/screenshots/07-workbench.jpg)

### 同一座报馆，不同的选题

![两份合成选题的真实 WebGL 内容对照](docs/screenshots/09-live-sync.jpg)

同一 WebGL 场景连续切换两条离线合成选题，来源、核验计数、圆桌纸签及三平台稿件随后台有效记录变更；没有对应稿件的平台保持排版中。[上游修改后清空旧事实与稿件](docs/screenshots/10-invalidated.jpg)。

## 开馆

需要 **Node.js 24 或更新版本**。无需配置外部数据库。

```bash
git clone https://github.com/shangshang21/hotdesk.git
cd hotdesk
npm ci
npm start
```

打开 [http://127.0.0.1:4317/](http://127.0.0.1:4317/)。

1. 在稿签选择已有选题，或新建一个，点击「今晚开馆」。
2. 在「工作站」提供可核实的真实来源、连接外部 Agent，或配置自己的模型；没有来源或处理者时，报馆会等待。
3. 随实际工序观看八幕。可暂停画面而让任务继续，也可跳至当前真实工位。
4. 有效稿件通过审稿后，展开并阅读文章。需要修改、人工确认或交付时，进入工作站；发布仍由创作者本人决定。

原版图文/短视频工作坊保留在 [`/studio/`](http://127.0.0.1:4317/studio/)，详细工序工作站在 [`/newsroom/workbench/`](http://127.0.0.1:4317/newsroom/workbench/)。

### 不接模型，先看完整演练

演练使用独立的 SQLite 数据目录与明确标注的合成材料。真实执行工序提交、规则校验和版本检查，不调用外部模型，不采集实时新闻，也不发布。

在完成上面的 `npm ci` 后，另开终端并在仓库根目录运行：

```bash
node scripts/newsroom-film-seed.mjs ../demo-data-film-local-01
HOTDESK_DATA=../demo-data-film-local-01 HOTDESK_NEWSROOM_DEMO=1 HOTDESK_PORT=4318 node src/server.mjs
```

Windows PowerShell：

```powershell
node scripts/newsroom-film-seed.mjs ../demo-data-film-local-01
$env:HOTDESK_DATA="../demo-data-film-local-01"
$env:HOTDESK_NEWSROOM_DEMO="1"
$env:HOTDESK_PORT="4318"
node src/server.mjs
```

打开 [http://127.0.0.1:4318/newsroom/?demo=1&film=clips](http://127.0.0.1:4318/newsroom/?demo=1&film=clips)。选择标有「合成演示」的选题，点击开馆。重复观看可使用新的演练目录（名称以 `demo-data-film-` 开头），不会碰现有 `data/`。

<img src="docs/screenshots/06-mobile.jpg" alt="报馆移动端实机画面" width="250" />

横版与移动端共享同一生产状态；关键场景另有竖屏镜头。

## 镜头跟着工序走

不是展示一段固定时长的宣传片。后台的有效产物决定画面能否进入下一站，画面的播放时间只决定如何讲述已经发生的工序。本次来源、事实状态、已选角度、当前稿件标题与审查结果在实况稿签中显示，不把示意镜头里的字当作当前的生产结果。

```text
开馆 → 素材 → 初筛 → 核实 → 圆桌 → 成稿 → 审稿 → 报纸
                             讨论 / 对标 / 角度
```

素材先进数据库，工序由 Agent 领取、提交并校验。失败、中断、待料或返修时不伪造进度；后台快于画面时，用户可看完已完成工序的回放，也可跳到真实工位。修改上游材料会使相关下游稿件、审稿和人工确认失效。

**人工确认和发布始终是独立的决定。** 片尾出现的是通过程序审稿的清样，并非已人工签字、已发布或已取得收益。

## 盖章，收进档案架

稿子过审以后，桌上是一张**清样**：正面是报纸，翻过来是每句话的出处。看完按住印章，压到底才算数，中途松手不作数。

- 盖章就是人工确认。这一稿印成一期报纸，编上期号，收进**档案架**。
- 印出来不等于发出去。发布仍由创作者自己决定。
- 架上存的是当天的样子。以后改稿、补来源，旧的那期不会跟着变。
- 盖章的瞬间稿子刚好换了版，会退回来请你重看，不会印错稿。
- 只有网页上的人能盖章，Agent 和命令行没有这个入口。

## 接入真正的编辑

Hotdesk 既可作为网页使用，也提供 MCP 和 CLI，外部 Agent 与工作站共享同一份本地数据。

```bash
npm run cli -- tools
npm run cli -- list_topics
npm run mcp
```

MCP 客户端可配置 `node /绝对路径/hotdesk/src/mcp.mjs`（stdio）；在同一工作目录、同一 `HOTDESK_DATA` 下调用 `get_topic`、`claim_task`、`submit_result`，逐步处理选题。操作规则见 [AGENT_RULES.md](AGENT_RULES.md) 和 [Hotdesk Skill](skills/hotdesk/SKILL.md)。

如果希望 Hotdesk 独立调用模型，可按 [`.env.example`](.env.example) 配置兼容的模型接口。此方式依赖真实来源和服务可用性，不自动补造素材。

交付支持独立三平台稿件、引用/事实依据、审稿 Markdown，以及满足条件时的图文 ZIP（正文、插图需求/说明、核验材料及版本清单）。图片授权、事实含义和最终发布资格仍须由创作者核查。

## 技术与复现

- **画面**：继承 [one-street / newsroom](https://shangshang21.github.io/one-street/newsroom/)，使用 Three.js、手绘几何、GLSL 纸墨光影。默认 WebGL 实景可随数据绘制，`?film=clips` 为真逐帧 GPU 渲染的静音 30 FPS 示意镜头，当前生产内容由动态稿签单独呈现；不支持实时渲染时可降级静帧。
- **声音**：报馆原来的音效都在，右上角打开才下载，默认静音；只跟着画面响，不代表后台进度。
- **字体**：三套字体都收全了 GB2312 常用汉字，换什么选题都不会缺字。
- **导演层**：真实工序与媒体时钟分离，镜头状态来自服务端投影。
- **后端**：Node.js + SQLite，本地存储原始材料、工序版本、领取记录与审稿；同源 HTTP 写操作需要会话 Token。
- **工作台**：现有图文及短视频工坊保留。短视频处理依赖原有工具链和实际素材条件。

进一步了解：[技术架构与复现](docs/NEWSROOM_ARCHITECTURE.md) · [原作与字体来源](source/newsroom/PROVENANCE.md) · [原版操作手册](docs/OPERATOR_COLD_START.md) · [既有历史验证](VERIFICATION.md)。

```bash
npm test
npm run check
```

旧版 README 与迭代记录见 [原始历史版本](https://github.com/shangshang21/hotdesk/blob/97052a20a718fbfba46958a25268576e48e4e77d/README.md)，其历史数据不是新版本的演练结果。

---

画面负责让人愿意走进来，事实负责让人放心把文章带走。
