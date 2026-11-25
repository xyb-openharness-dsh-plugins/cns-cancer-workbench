# 小脑宝 CNSPal · 研发与验收计划（DEV-PLAN）

> **诚实声明**：本研发计划基于 M0–M1 规格基线与 M4 临床试验实测快照（199 条）编排，**0 患者访谈 / 0 临床审核**；外部推广前须补齐真实患者访谈与神经外科/神经肿瘤科/放疗科医生审核里程碑。

## 1. 里程碑总览（M0–M6）

| 里程碑 | 目标与产出 | 负责角色 | 核心验收门禁 | 状态 |
|---|---|---|---|---|
| **M0 病种研究与规格冻结** | 补全 10 份原创病种文档（`docs/SPEC.md`、`docs/DEV-REQUIREMENTS.md`、`docs/DEV-REQUIREMENTS-2026-11-25.md`、`docs/DIFF-MATRIX.md`、`docs/PATIENT-FLOW.md`、`docs/SCENARIOS.md`、`docs/USER-RESEARCH.md`、`docs/INTERACTION-DESIGN.md`、`docs/CLINICAL-DATA.md`、`docs/DEV-PLAN.md`），零他病种残留 | `cns-analyst` | `check-derivative-leftovers.mjs`、文档完整性与诚实声明核对 | **已完成** |
| **M4 临床试验真实快照** | 撰写 `scripts/fetch-cns-trials-2026.mjs`，拉取 ClinicalTrials.gov API v2 真实中枢神经系统肿瘤（Glioma / Astrocytoma / Oligodendroglioma / Meningioma / Primary CNS Lymphoma）快照（去重 199 条），生成 `research/cns/` 四件套与 `research/trials-snapshot.json` | `cns-analyst` | `node scripts/check-trial-snapshot.mjs .` 返回 `PASS` | **已完成** |
| **M1–M2 原型基线与疾病概要** | 构建 `prototypes/v0.2/`（含 `index.html`、`primer-data.js`、`primer.js`、`primer.css`、`demo-data.js`），完整实现 9 大一级菜单、26 条叶子路由、A/B 双档案、4 组 8 项 194px 3D 翻转卡与一图秀、WHO CNS5/RANO 原话区、地塞米松减量防癫痫专护与临床试验四段链路 | `cns-builder` | `probe-cns-m2.mjs`、`probe-disease-primer.mjs`、`probe-page-view.mjs`、`check-css-classes.mjs`、`check-frontend-syntax.mjs` | 待执行 |
| **M3 生产前端与 DSH 宿主装配** | 通过 `npm run build` 同步提升至 `public/`，完善 `dsh/index.js`（静态前缀 + API 路由 + SQLite 治疗事件落库 + 试验匹配）、`src/client.js`（直接渲染 `conversation`）及 `lib/client.js` | `cns-builder` | `check-host-contract.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-wording.mjs` | 待执行 |
| **M5 全链路测试、截图墙与打包** | 补齐 `test/*.test.mjs` 回归用例，跑通 `npm run check`、`npm run audit`、3 套无头浏览器探针与 `capture-shots.mjs`（10 张截图入 `docs/shots/v0.1/` 并嵌入 `README.md`），`npm pack` 生成 `xyb-community-cns-cancer-workbench-0.1.0.tgz` | `cns-builder` / `cns-auditor` | `npm run check`、`npm run audit`、三探针全绿 + 截图视觉验收通过 | 待执行 |
| **M6 临床与患者验证（发布前置）** | 开展 ≥5 例 CNS 肿瘤患者/家属访谈 + ≥1 位神经外科与神经肿瘤科/放疗科医生文案与边界审核，更新 `USER-RESEARCH.md` 与 `RELEASE.md` | 项目团队 | 访谈记录与医生审核签字归档 | 待排期（当前 0 访谈 / 0 审核） |

## 2. 文件所有权与并发边界

- **Analyst 边界（本次已完成）**：仅维护 `docs/` 10 份原创文档、`scripts/fetch-cns-trials-2026.mjs`、`research/cns/` 四件套与 `research/trials-snapshot.json`；不触碰 `prototypes/`、`public/`、`src/`、`lib/`、`dsh/`、`test/`。
- **Builder 边界（交接给 `@cns-builder`）**：基于 `docs/SPEC.md`、`docs/DEV-REQUIREMENTS-2026-11-25.md` 与 `research/trials-snapshot.json`（199 条真实快照）实现 `prototypes/`、`public/`、`src/`、`lib/`、`dsh/` 与 `test/`。

## 3. 风险与缓解措施

1. **他病种残留风险**：每次合并前强制执行 `node scripts/check-derivative-leftovers.mjs .` 并辅以全仓关键词扫描（确认 `window.CNS_APP` 与零他病种词）。
2. **医疗越界话术风险**：在 UI 渲染层与演示数据层统一执行 `node scripts/check-wording.mjs .`，严禁出现自动 WHO 分级、RANO 2.0 自动疗效判定、预后生存期估算或地塞米松减量指令。
3. **临床试验数据口径漂移**：前端与后端统一以 `research/trials-snapshot.json`（与 `research/cns/trials.sqlite` 同源，199 条）为准，且对 `healthyVolunteers: true` 与预防性疫苗研究执行硬性排除（`pct: 0`）。
