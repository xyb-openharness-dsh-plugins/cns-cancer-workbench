# 小脑宝 CNSPal · 强约束需求清单（DEV-REQUIREMENTS-2026-11-25）

> **冻结日期**：2026-11-25  
> **诚实声明**：**0 患者访谈 / 0 临床审核**。本清单定义本仓每一条不可妥协的工程、临床边界与交付强约束，每条约束均绑定可复算的命令或截图验收方式。

| 约束 ID | 类别 | 强约束内容 | 验收命令 / 证据 |
|---|---|---|---|
| **REQ-01** | 品牌与零残留 | 全仓（`docs/`、`scripts/`、`prototypes/`、`public/`、`src/`、`lib/`、`dsh/`、`test/`、`README.md`）严禁出现任何其他病种品牌名、仓名或病种残留词；全局对象统一为 `window.CNS_APP` / `[cnspal]`，保持中枢神经系统肿瘤（小脑宝 CNSPal）100% 独立原创。 | `node scripts/check-derivative-leftovers.mjs .` 返回 0，且全仓他病种词表扫描零命中 |
| **REQ-02** | 医疗安全红线 | 工作台严禁诊断、严禁自行根据分子指标判定 WHO CNS5 亚型或级别、严禁自动判定 RANO 2.0 缓解/进展或假性进展、严禁输出预后/生存期估算、严禁推荐用药或给出地塞米松减量指令、严禁做因果归因。 | `node scripts/check-wording.mjs .` 返回 0；`docs/SPEC.md` §3 边界清单齐全 |
| **REQ-03** | 诚实与未核实声明 | 所有文档明确标注 `0 患者访谈 / 0 临床审核`；所有临床试验记录与快照明确标注"登记状态未核实，不代表入组资格"；未取得原件的指南须在疾病概要与临床数据文档中明确标出"未取得原件"。 | 人工/脚本核查 `docs/SPEC.md`、`docs/USER-RESEARCH.md`、`docs/CLINICAL-DATA.md`、`research/cns/SUMMARY.md` |
| **REQ-04** | 4 组 8 项指标与一图秀 | 必须完整覆盖 4 组 8 项 194px 定高 3D 翻转卡（`FLAIR_AREA`, `T1CE_AREA`, `DEX_DOSE`, `KPS_SCORE`, `PLT`, `ALT`, `ANC`, `CNS_SEIZURE_COG`［离散节点］），翻转卡背面 `.fc-ref` 行高充裕不裁切；一图秀含横向指标胶囊、顶部系列图例、末点右侧数值、5 档日期刻度与底部治疗泳道图例。 | `prototypes/` 与 `public/` 页面截图 + `probe-cns-m2.mjs` + `probe-page-view.mjs` |
| **REQ-05** | 双档案、治疗历程与激素防癫痫专护 | 支持 A/B 双档案（A：IDH2 突变少突胶质细胞瘤术后 Vorasidenib 随访；B：MGMT 甲基化星形细胞瘤 TMZ+放疗+地塞米松减量长期随访）+「＋ 新建档案」；治疗历程顶/底 `data-action="add-treatment"` + 专科 `<dialog>` 落库 SQLite；提供地塞米松减量与抗癫痫离线急救卡。 | `node scripts/check-patient-create.mjs .`、`probe-cns-m2.mjs` 与页面截图 |
| **REQ-06** | 临床试验真实快照与一致性 | 必须通过 `scripts/fetch-cns-trials-2026.mjs` 从 ClinicalTrials.gov API v2 拉取真实中枢神经系统肿瘤（Glioma / Astrocytoma / Oligodendroglioma / Meningioma / Primary CNS Lymphoma）快照（199 条），生成 `research/cns/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）与 `research/trials-snapshot.json`，且 SHA-256 与 SQLite/JSONL 逐字段一致。 | `node scripts/check-trial-snapshot.mjs .` 输出 `PASS snapshot consistency: 1 snapshot(s)` 且退出码 0 |
| **REQ-07** | 临床试验四段链路与硬性排除 | 前端与后端必须完整实现「建档（仅已确认字段）→ 检索 → 匹配（三要素+`.tc-score` 符合度 pct+评分方块四档分层，待确认按 0 计，可对照项 <2 时 `pct = null`，健康人群/预防性疫苗硬性排除 `pct: 0`）→ 收藏（`saved_trial`）」。 | `node scripts/check-trial-chain.mjs .` 与 `node scripts/check-trial-matching.mjs .` 返回 0 |
| **REQ-08** | 9 大一级菜单与 26 条叶子路由 | 导航树完整覆盖 9 大一级菜单与 26 条叶子路由（250px 侧栏），无死链、无前端语法错误，`check-css-classes.mjs` 未定义类 ≤ 2，桌面端隐藏 `.mobile-only`，私密感受记录与复诊导出严格隔离。 | `node scripts/check-frontend-syntax.mjs .`、`node scripts/check-css-classes.mjs .`、`node scripts/probe-page-view.mjs` |
| **REQ-09** | 疾病概要唯一源与 P1–P8 | `primer-data.js` 为疾病概要唯一源，含 `definition / evidence / landscape / trend` 四段且四段均带 `sources`；`landscape` 末条含登记的固定出口句；趋势段仅含带日期/版本号的已发生事实、无展望/推荐禁词；顶栏 `#btn-primer` 带 `data-primer-open`（无重复 `?`）并满足 P1–P8。 | `node scripts/probe-disease-primer.mjs` 10/10 全绿 |
| **REQ-10** | DSH 宿主与随包发布合同 | `public/index.html` 随包发布且含 `<link rel="icon" href="data:,">`；`src/client.js` 直接渲染 `conversation`（严禁 `h(conversation)`）；`dsh/index.js` 注册静态与 API 路由；`README.md` 含四段疾病概要与 10 张截图墙（`docs/shots/v0.1/`）。 | `npm run check`、`npm run audit`、`dsh-wb-cli.mjs audit .` 0 失败 |
