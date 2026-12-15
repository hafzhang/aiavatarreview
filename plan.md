# Nuance Labs Avatar Review & Guide — 产品方案

> 生成日期：2026-12-15
> 来源：`product.md` 搜索数据 + `EMMA.md` / `NORA.MD` 实测对话 + 2026-12-15 官网核实
> 上次修改：2026-12-15（域名 / 入口 / 官方缺口 / 正文语言 / 验收节奏共 10 处硬改）

---

## 一、定位

一个面向 Nuance Labs 真人 AI 应用的英文第三方实测指南站，解决用户三个核心问题：

1. **Emma 性格是什么、真实实测体验如何** → `/emma`
2. **Nora 是谁、跟 Emma 有什么区别** → `/nora`（官方完全没做，这是最大空白）
3. **怎么进去用、免费吗、有 API 吗** → `/access` + `/free` + `/pricing`

**核心差异化**：

- 官方有 Emma 介绍页（2026-11-09 研究文章「Meet Emma, the First Nuplex Persona」），但**没有 Nora 的介绍页、没有 Emma 和 Nora 的对比、没有任何第三方实测记录、没有额度限制说明、没有 API 价格**
- 其他目录站（如 powerfulai.tools）只有拼凑信息，没有真实对话记录
- 我们已有真实的 Emma / Nora 对话原文（`EMMA.md` / `NORA.MD`），这是内容护城河

**主轴风险控制**：产品仍在 research preview 阶段，**可能改名、换入口、甚至关停**。因此站点主轴放在「两个人物的实测记录」上，不要全压在「入口教程」上——入口一变 `/access` 要整页重写，但 `/emma`、`/nora` 不受影响。

---

## 二、搜索数据依据

| 词（美国口径） | 2026-11 单月 | 难度 | 目标页面 |
|---|---|---|---|
| nuance labs ai | **201,000** | — | 首页 |
| nora ai | **49,500** | 41.5（易） | `/nora` |
| talk to emma | **2,400** | 39.7（易） | `/emma` |
| nuance labs | 1,300（10 月） | — | 首页辅助 |
| emma ai | — | — | 不单独做页（规划师与 nuance labs ai 合并统计） |

**盘面现状**：

- `talk to emma` 第一页只有 4 条结果、前两名是官网内页、**没有任何第三方专页**
- `nora ai` 第一页 YouTube 占 3 席，但前 10 中有 DR 2 和 DR 0 的弱站；第一页混有 noradigital.com、nora.whiletruelab.io 等其他 Nora 产品，搜这个词的人未必在找 Nuance
- `/access`（原 `/try`）需求第一页 10 条里 4 条是视频（YouTube × 2、Facebook、TikTok），另有 powerfulai.tools 一篇覆盖免费、Demo、API、Pricing。纯文字页跟视频抢点击预期放低

**进入前十约需 40–90 引用域**（中值 55–60）。

**三条风险提示**：

1. `nuance labs ai` 前四位是官方 + LinkedIn + YouTube + X，即便排到第 5~8 点击率也只有头部零头，不要把 201,000 当成自己的流量
2. 量只到 2026-11 单月，趋势标注"波动大"，12 月数据要到 2027-01 上旬放出后复核稳定性
3. 不要用 nuance / emma / nora 做域名（Nuance 是微软旗下语音公司 Nuance Communications）

---

## 三、技术选型

| 层 | 选择 | 理由 |
|---|---|---|
| 框架 | Next.js 14 (App Router) + SSG 预渲染 | SEO 刚需（静态 HTML 给 Google 读）、内置 MDX、Vercel 零配置 |
| 样式 | Tailwind CSS（少量自定义 CSS） | 全站只有文字和卡片，shadcn/ui 用不上 |
| 内容 | MDX 文件 | 已有的 EMMA.md / NORA.MD 对话直接可用；后续 review / how-it-works 纯文本写入 |
| 部署 | Vercel 免费档 | 自定义域名、自动 HTTPS、CDN 全球加速 |
| **域名（已定）** | **`aiavatarreview.com`** | .com 和 .co 都可注册，选 .com；不碰 nuance / emma / nora 品牌词 |

**SEO 技术层（必做，方案初稿遗漏）**：

- `sitemap.xml` 自动生成
- `robots.txt` 允许全部抓取
- 每页 `<link rel="canonical">`
- 全站 `<html lang="en">`
- 结构化数据：首页 + `/access` 用 **FAQPage**；`/emma`、`/nora`、`/review` 用 **Article**（含 `author`、`datePublished`、`image`、`mainEntityOfPage`）
- 图片加 `alt`，首屏 LCP 图片优先加载

---

## 四、页面清单与结构（全部英文）

### 第一批：首发四页（一起上线）

---

#### 1. Home `/` — 目标词 `nuance labs ai`

**Title**：`Nuance Labs AI — Emma & Nora Real-time Avatar Review & Guide`
**Meta Description**：`Nuance Labs Seattle builds real-time talking AI avatars Emma and Nora. Live conversation, Full-Duplex voice, 500ms latency — here's how to try them and what they're actually like.`
**Canonical**：`https://aiavatarreview.com/`

**Structure**：

```
[Logo: aiavatarreview]  Nav: /emma  /nora  /access  /free  /pricing

H1: Nuance Labs AI — Real-time Talking Avatars Emma & Nora
Subheading: Full-duplex voice + face AI, built in Seattle
[Try Emma → emma.nuancelabs.ai] 大按钮
[App Entry → app.nuancelabs.ai] 副按钮
[Emma 卡片] 头像 + "Food & people stories → /emma"
[Nora 卡片] 头像 + "Animals, pets & weather → /nora"

About Nuance Labs
  - Seattle-based research AI lab
  - Two real-time conversational personas: Emma, Nora
  - Research preview since late 2026, full access limited

Is Nuance Labs part of Microsoft? → No — separate company from Microsoft's Nuance Communications.
Key Features
  - 500ms end-to-end latency
  - Full-duplex audio (you can interrupt mid-sentence)
  - Generated face + voice, not text-to-speech dubbing

FAQ (FAQPage structured data)
  Q: Is Nuance Labs owned by Microsoft?
  Q: Are Emma and Nora real people?
  Q: How much does it cost? (→ /free)
  Q: Where is the API? (→ platform.nuancelabs.ai, /pricing)
  Q: Can I use it outside the US? [TBD after account]

Footer: app.nuancelabs.ai | emma.nuancelabs.ai | platform.nuancelabs.ai | Updated Dec 2026
```

**首段（必须回答 "what is this"，3–4 句，不超 120 词）**：

> Nuance Labs is a Seattle-based AI research company that launched two real-time conversational avatars, Emma and Nora, in late 2026. Both have generated face and voice, run at ~500ms latency, and support full-duplex audio — you can interrupt them mid-sentence. Access is through app.nuancelabs.ai (the research preview app) and emma.nuancelabs.ai (Emma's standalone page). This site documents what Emma and Nora are actually like from real conversations, where to find them, and whether it's free.

**Structured data**：FAQPage（FAQ 区每条 Q&A）+ WebSite（整体）

---

#### 2. `/emma` — 目标词 `talk to emma`

**Title**：`Talk to Emma — Nuance Labs Emma Avatar Real Review & Guide (2026)`
**Meta Description**：`What is Emma from Nuance Labs actually like? Real conversation transcripts, personality, what she talks about, how to access her, and whether you can interrupt her — first-hand.`
**Canonical**：`https://aiavatarreview.com/emma`

**Structure**：

```
H1: Talk to Emma — Nuance Labs First-hand Review

What Emma says about herself
  (short direct quote, max 3 sentences from EMMA.md)
  "I'm an AI with my own voice and face made by Nuance Labs in Seattle..."

Personality (from real conversation)
  - Warm, nosy in a good way, strong opinions ("cold milk on cereal...")
  - Obsessed with food and people's personal stories
  - Asks follow-up questions, doesn't let you give one-word answers

Real Conversation Highlights (Q&A format, NOT full transcript paste)
  Q: What's your personality?
  Q: What do you do for work?
  Q: What do you do when you're not working?
  (每道题 → Emma 的回答原文 + 一句简短解说)

How to Access Emma
  Primary: emma.nuancelabs.ai  [大按钮]
  App: app.nuancelabs.ai → Talks to both Emma and Nora
  [TBD: account / signup / waitlist — verified Dec 15 2026, awaiting access]

Can You Interrupt Her?
  [实测填 — EMMA.md 记录里有没有打断场景]

What She Can't Do
  [实测填 — 比如英文 only？ 有没有知识截止？ 有没有安全过滤？]

Emma vs Nora → /nora
FAQ
  Q: Does Emma speak other languages? [TBD]
  Q: Is Emma a recording or live?
Internal links: ← Home  |  → Nora
```

**Content rules（别重犯初稿的错）**：

- ❌ 不要整段粘贴 `EMMA.md` 的原始 transcript
- ✅ 改写成 **问答整理 + 短引用**（每段 1–2 句原文 + 1 句我们的解说）
- ✅ 标实测日期和产品版本（例如 `Tested Dec 15 2026, Nuance Labs Research Preview v0.x`）
- ✅ 所有未核实的点用 `[TBD — awaiting account access]` 标注，不要编造

**Structured data**：Article（含 `author`、`datePublished`、`image` = Emma 截图、`mainEntityOfPage`）

---

#### 3. `/nora` — 目标词 `nora ai`

**Title**：`Nora AI — Nuance Labs Nora Avatar First-hand Review & Guide (2026)`
**Meta Description**：`Nora is Nuance Labs' second conversational avatar. What's her personality, how does she differ from Emma, and is there an official Nora page? Here's everything we found.`
**Canonical**：`https://aiavatarreview.com/nora`

**Structure**：

```
H1: Nora AI — Nuance Labs Nora First-hand Review

⚠ Update Dec 15 2026: Nuance Labs has NO official Nora page or intro article.
This page is based entirely on our own recorded conversation.

What Nora says about herself
  (short direct quote from NORA.MD)
  "I'm for the conversations that wouldn't happen otherwise — not instead of people."

Personality (from real conversation)
  - Warm, same "cold milk on cereal" opinion as Emma
  - Core interests: animals, pets, weather
  - Listening-first vibe: she's there when "it's too heavy to dump on a friend"

Nora vs Emma — The Actual Difference (nobody else has done this)
  Emma → food, people's stories → curious, asks about your day
  Nora → pets, weather → supportive, for moments you don't want to burden a friend
  Both: full-duplex, ~500ms latency, same voice quality baseline

Real Conversation Highlights (Q&A format)
  Q: What's your personality?
  Q: Longer self-introduction?
  Q: Do you have a pet? (→ her answer about scruffy dog + muddy boots)

How to Access Nora
  app.nuancelabs.ai (talks to both personas)  [大按钮]
  No standalone Nora subdomain exists as of Dec 15 2026

Can You Interrupt Nora?
  [实测填]

Internal links: ← Home  |  ← Emma
```

**Structured data**：Article（同 `/emma`）

---

#### 4. `/access`（原 `/try`，改名原因见下）— 导航意图承接

**Title**：`Nuance Labs Access — How to Reach Emma & Nora (2026)`
**Meta Description**：`Where exactly do you go to talk to Emma and Nora from Nuance Labs? Official entry points, what's confirmed vs unconfirmed, and alternatives if you can't get in.`
**Canonical**：`https://aiavatarreview.com/access`

**改名说明**：`/try` 这个需求的 SERP 第一页被 4 条视频占了（YouTube × 2、Facebook、TikTok），纯文字页跟视频抢点击预期放低。改叫 `/access` 更准确地承接"入口在哪"的意图，且避开已被视频饱和的搜索词。

**Structure**：

```
H1: How to Access Nuance Labs — Emma & Nora

Confirmed Entry Points (verified Dec 15 2026)
  1. Emma standalone → emma.nuancelabs.ai  [大按钮]
  2. Research preview app → app.nuancelabs.ai  [大按钮]
  3. API platform → platform.nuancelabs.ai  (for developers)
  ⚠ Nuance Labs homepage nav only shows "Meet Emma" → emma.nuancelabs.ai
    and "Get the API" → platform.nuancelabs.ai. No public /try button.

NOT Confirmed Yet — awaiting account
  [ ] Do you need a Google account?
  [ ] Is there a waitlist?
  [ ] Invite code required?
  [ ] Available outside the US?
  [ ] Mobile app vs browser only?

Step-by-Step Guide (to be filled after we have an account)
  Step 1: [verified] Open app.nuancelabs.ai
  Step 2: [TBD] Sign in with...
  Step 3: [TBD] Fill out...
  Step 4: [TBD] Wait for...

If You Can't Get In Yet
  - Official YouTube: search "Nuance Labs" for demo clips
  - Official X: @nuancelabs
  - Official LinkedIn: Nuance Labs
  - Check /review for our first-hand wait & access experience

FAQ (FAQPage structured data)
  Q: Is there a Nuance Labs try page? → No /try button on homepage as of Dec 15 2026
  Q: Is Emma free? → See /free
  Q: Is there an API? → Yes, platform.nuancelabs.ai (→ /pricing)

Related: /emma  |  /nora  |  /free
```

**Content rule**：所有未核实项一律用 `[TBD]` 标注，并注明核实日期 `verified Dec 15 2026, awaiting account access`。绝不编造四步注册流程——初稿写的"Google 登录 → 等待名单 → 邀请邮件"是编造的，必须删掉。

**Structured data**：FAQPage（FAQ 区）

---

### 第二批：第一批上线 2 周后

| Page | Target | Content |
|---|---|---|
| `/free` | Long-tail | Quota, limits, waitlist — directly target the intent covered by powerfulai.tools (it only has assembled info; our first-hand account wins) |
| `/review` | Long-tail | Standalone deep-dive article: wait time, latency (ms),清晰度,缺点, screenshots,录屏 embed. Must be our real registered experience. |

---

### 第三批：第一批上线 1 个月后（视前两批曝光决定）

| Page | Content |
|---|---|
| `/pricing` | 第三批要加回来（初稿漏掉）：Free tier? Paid plan? API credits? powerfulai.tools 写了 pricing 但没有实测，我们补 |
| `/how-it-works` | Full-Duplex、500ms 等技术名词支撑可信度，不做主目标词 |
| `/api` | platform.nuancelabs.ai 的文档状态、申请方式、有没有免费额度 |
| `/vs-heygen` | 对比内容，不做主目标词 |

---

## 五、上线节奏与验收

| Stage | When | Deliverable |
|---|---|---|
| **Batch 1** | This week | Home + /emma + /nora + /access（骨架完整，未核实项留 `[TBD]` 标注 + 核实日期） |
| **补测** | After Nuance Labs account | Fill latency, 清晰度, wait time, 能否打断, 登录方式 — 所有 `[TBD]` 项 |
| **Batch 2** | Batch 1 上线后 2 周 | /free + /review（独立实测文章） |
| **Batch 3** | Batch 1 上线后 1 个月（看曝光再决定） | /pricing + /how-it-works + /api + /vs-heygen |

**验收标准（下调 `/access` 预期）**：

1. **上线 7–14 天**：四页是否被 Google 收录、Search Console 里是否开始有曝光（impressions）→ 这是主要验收线
2. **上线 2–4 周**：`/nora` 是否进入前 20（不是前十）、`/emma` 是否开始有长尾词曝光
3. **`/access` 预期下调**：被视频饱和的 SERP，纯文字页能排到前 15 就算成功；不要等前十
4. **曝光后再考虑外链**：有自然曝光后，买外链补到 40–90 个引用域
5. **2027-01 复核**：12 月搜索数据放出后看趋势是否稳定，稳定则扩页，回落则只保留 `/nora` + `/emma`

---

## 六、风险清单

1. `nuance labs ai` 前四位都是官方/大平台，排到 5–8 点击率也是头部零头，**不要把 201,000 当成自己的流量**
2. 产品还在 research preview，**可能改名、换入口、甚至关停**。主轴放在 `/emma` + `/nora`（人物实测），不要全压 `/access`
3. `nora ai` 第一页混有其他 Nora 产品，搜这个词的人未必在找 Nuance
4. 12 月搜索数据放出前，量的稳定性未知；"波动大"是规划师标注
5. **不要用 nuance / emma / nora 做域名**（微软旗下 Nuance Communications）

---

## 七、To Confirm Before Implementation

- [ ] **`/try` 是否真的消失**：打开 app.nuancelabs.ai 看一眼 URL 路径里还有没有 `/try`（本轮只确认了首页导航没有）
- [ ] **实测对话录制日期**：EMMA.md / NORA.MD 是哪天录的？页面要标 `Tested <date>, Nuance Labs Research Preview vX`
- [ ] **No Chinese version**：所有目标词都是美国英文口径，中文页没有搜索量支撑，**不做中文版**（已定）
- [ ] **账号申请**：谁负责注册 Nuance Labs 账号、录屏、填所有 `[TBD]` 项？
