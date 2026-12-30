# Muse Skill 库

yu 的自定义技能库。新增、更新、修改技能后同步到这里；
复活包只引用本仓库，不再重复打包技能。

技能数：36（生成时间见 MANIFEST.json）

| 技能 | 文件数 | 大小 | 说明 |
| --- | --- | --- | --- |
| [clean_up_new_api_account](skills/clean_up_new_api_account/) | 2 | 7 KB |  |
| [code-review](skills/code-review/) | 2 | 7 KB | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code fol |
| [defect-discovery](skills/defect-discovery/) | 6 | 60 KB | Systematic latent-defect discovery in existing code (Phase 1 derivation). Use when yu asks for a code audit, full audit, |
| [defect-fixing-verification-loop](skills/defect-fixing-verification-loop/) | 5 | 53 KB | Defect fixing and verification loop (Phases 2-4 preparation, fixing, final check). Use after defect-discovery produces a |
| [douyin-open-cli](skills/douyin-open-cli/) | 5 | 31 KB | 使用 douyin-open-cli 完成抖音开放平台扫码授权、作品列表与文本查询、收藏作品查询，以及 CLI 帮助和版本管理；不用于抖音内部研发平台或任意第三方 CLI。 |
| [frontend-app-builder](skills/frontend-app-builder/) | 2 | 50 KB | Use for new frontend applications, dashboards, games, creative websites, hero sections, and visually driven UI from scra |
| [frontend-testing-debugging](skills/frontend-testing-debugging/) | 1 | 8 KB | 前端测试与调试：本地 dev server、UI 回归、交互 bug、控制台报错、响应式布局、视觉 QA。Use when testing or debugging rendered frontend apps. |
| [game-playtest](skills/game-playtest/) | 2 | 5 KB | Run browser-game playtests and frontend QA. Use when the user asks for smoke tests, screenshot-based verification, brows |
| [game-ui-frontend](skills/game-ui-frontend/) | 2 | 9 KB | Design UI surfaces for browser games. Use when the user asks for HUDs, menus, overlays, responsive layouts, or visual di |
| [grill-with-docs](skills/grill-with-docs/) | 2 | 1 KB | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. |
| [hand_off_to_another_agent](skills/hand_off_to_another_agent/) | 2 | 17 KB |  |
| [huashu-nuwa](skills/huashu-nuwa/) | 176 | 2378 KB | | |
| [identify_unknown_recording](skills/identify_unknown_recording/) | 2 | 4 KB |  |
| [knowledge-map](skills/knowledge-map/) | 2 | 4 KB | | |
| [last30days](skills/last30days/) | 196 | 5376 KB | Research the last 30 days; doctor diagnoses broken sources. |
| [learn_platform_before_autonomous_posting](skills/learn_platform_before_autonomous_posting/) | 2 | 25 KB |  |
| [muse-active-learning](skills/muse-active-learning/) | 2 | 4 KB | Muse 在任务卡住、结果不符，或准备降低标准、说做不到、请用户付费或补充信息时使用。先判断问题，技术问题先查记忆，缺少适用方法时按需搜索。纯技术路线先做后报；涉及花钱、新增权限、对外发言、删除或登录授权时才先经用户确认。验收满意后记录有效 |
| [prototype](skills/prototype/) | 4 | 16 KB | Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model o |
| [react-best-practices](skills/react-best-practices/) | 69 | 108 KB | React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, r |
| [record_knowledge_findably](skills/record_knowledge_findably/) | 2 | 6 KB |  |
| [recover_stalled_background_work](skills/recover_stalled_background_work/) | 2 | 9 KB |  |
| [scrapling-official](skills/scrapling-official/) | 25 | 285 KB | Scrape web pages using Scrapling with HTTP requests, stealth browsers, JavaScript rendering, browser actions, API respon |
| [shadcn-best-practices](skills/shadcn-best-practices/) | 9 | 61 KB | Manages shadcn components and projects — adding, searching, fixing, debugging, styling, and composing UI. Provides proje |
| [sprite-pipeline](skills/sprite-pipeline/) | 5 | 16 KB | Generate and normalize 2D sprite animations. Use when the user asks for full-strip generation from approved source frame |
| [stripe-best-practices](skills/stripe-best-practices/) | 5 | 11 KB | Guides Stripe integration decisions — API selection (Checkout Sessions vs PaymentIntents), Connect platform setup (Accou |
| [supabase-best-practices](skills/supabase-best-practices/) | 36 | 57 KB | Postgres performance optimization and best practices from Supabase. Use this skill when writing, reviewing, or optimizin |
| [systematic-debugging](skills/systematic-debugging/) | 6 | 29 KB | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| [tdd](skills/tdd/) | 4 | 8 KB | Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor" |
| [verification-before-completion](skills/verification-before-completion/) | 1 | 4 KB | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verifi |
| [verify_code_before_push](skills/verify_code_before_push/) | 2 | 16 KB |  |
| [verify_deployed_web_fix](skills/verify_deployed_web_fix/) | 2 | 11 KB |  |
| [verify_narrated_video](skills/verify_narrated_video/) | 2 | 5 KB |  |
| [voice-clone-tts](skills/voice-clone-tts/) | 5 | 18 KB | Clone a voice from a short reference clip and speak any text with it, using VoxCPM2 through the free public OpenBMB demo |
| [web-game-foundations](skills/web-game-foundations/) | 1 | 5 KB | Set browser-game architecture before implementation. Use when the user needs engine choice, simulation and render bounda |
| [x_post_fetch](skills/x_post_fetch/) | 2 | 4 KB |  |
| [xiaopu-motion-generator](skills/xiaopu-motion-generator/) | 152 | 1069 KB | 手里没有任何素材,从一个主题开始,用「AI 写代码 + Remotion」做一条知识讲解视频(口播 + 动画 + 配乐音效 + 字幕),十一个环节:主题 → 脚本 → 口播稿(含人声)→ 风格帧 → 分镜 → 小样 → 分镜片段 → 样片  |

## 使用

把 `skills/` 下的技能目录放回 `~/workspace/custom-skills/` 即可。
只含文本文件；venv、node_modules、vendor、模型和二进制不在库里，
按各技能 SKILL.md 重装运行环境。删除技能时先在本索引标注废弃，
再逐个删除仓库文件（推送接口不支持批量删除）。
