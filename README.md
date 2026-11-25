# 小脑宝 CNSPal · 中枢神经系统肿瘤工作台

> **定位声明**：面向中枢神经系统肿瘤（CNS Cancers · 小脑宝 CNSPal · NCCN #51 · ICD-10: C71 / C70 / C72）患者与照护者的本机优先病程整理与就诊准备工具。**仅做客观数据整理与复诊准备，绝不作诊断、不推算分级或疗效、不推荐处方用药；所有结论与解读归神经外科/神经肿瘤科主诊医生。**（当前文档与合成示例均为 `0 患者访谈 · 0 临床审核`。）

---

## 疾病概要

### 1. 定义
中枢神经系统（CNS）肿瘤指原发于脑实质、脑膜、颅神经或脊髓的肿瘤谱系，临床最常见为成人弥漫性胶质瘤（包括 IDH 突变少突胶质细胞瘤、IDH 突变星形细胞瘤及 IDH 野生型胶质母细胞瘤），以及脑膜瘤、原发性中枢神经系统淋巴瘤（PCNSL）与室管膜瘤等。本工作台仅客观照录 WHO CNS5（2021）分子整合分型（IDH1/2、1p/19q、MGMT 甲基化、ATRX、CDKN2A/B）与 RANO 2.0 影像评估病历原话，绝不系统推算。

### 2. 医学资料规范和指南情况
对齐 NCCN #51 中枢神经系统肿瘤指南、WHO CNS5（2021）分子整合分型口径、RANO 2.0 脑部增强 MRI 评估记录规范及 NCI CTCAE v5.0 客观分级对照（血小板降低、中性粒降低、ALT 肝酶升高、癫痫发作与激素相关高血糖等），所有数值解读与方案决策均归主诊医生。

### 3. 目前治疗全景概要
覆盖最大安全范围手术切除、IDH1/2 突变靶向治疗（Vorasidenib，定期监测 ALT 肝酶）、同步放化疗（放疗 + 替莫唑胺 TMZ）及辅助 TMZ/PCV/洛莫司汀/贝伐珠单抗/肿瘤电场治疗（TTFields）；已通过 ClinicalTrials.gov API v2 实采去重 **199 条**中枢神经系统肿瘤相关活动登记研究（`research/cns/`，快照日期 `2026-11-25`，其中招募中 34 条、含中国研究中心 18 条），粗筛严格排除健康人群与预防性疫苗试验（判「硬性条件不满足」`pct: 0`）。

### 4. 发展趋势
面向 4 组 8 项核心指标（`FLAIR_AREA`、`T1CE_AREA`、`DEX_DOSE`、`KPS_SCORE`、`PLT`、`ANC`、`ALT`、`CNS_SEIZURE_COG`［离散节点］）与癫痫发作/抗癫痫药依从性、地塞米松阶梯减量与血糖护胃、神经康复防跌倒及 TMZ 血象/Vorasidenib 肝酶安全随访的长期管理，结合私密记录三出口隔离（看板摘要 / 复诊导出 / AI 对话草稿）保护患者隐私。

---

## 界面实渲截图墙（v0.1.0 · 1280×860 @2x）

| 1. 档案 A 看板（IDH2 突变少突胶质细胞瘤 · Vorasidenib） | 2. 4 组 8 项 194px 定高 3D 翻转指标卡 |
| :---: | :---: |
| ![档案 A 看板](docs/shots/v0.1/01-dashboard-overview.png) | ![3D 翻转指标卡](docs/shots/v0.1/02-metrics-cards-flip.png) |
| 3. 多指标一图秀（曲线 + 泳道 + 离散节点） | 4. 治疗历程与新增治疗事件弹窗 |
| ![病情一图秀](docs/shots/v0.1/03-timeline-chart.png) | ![新增治疗事件](docs/shots/v0.1/04-treatment-dialog.png) |
| 5. 神经病理与 WHO CNS5 分子整合分型原话 | 6. 专护：地塞米松减量与血糖护胃 |
| ![分子病理原话](docs/shots/v0.1/05-cns-pathology-who.png) | ![地塞米松减量](docs/shots/v0.1/06-care-steroid-taper.png) |
| 7. 临床试验三要素与 35 号 `.tc-score` 方块 | 8. 资料库与分子病理/增强 MRI 报告原文 |
| ![临床试验对账](docs/shots/v0.1/07-trials-match.png) | ![资料报告](docs/shots/v0.1/08-records-docs.png) |
| 9. 私密记录区（三出口代码级隔离） | 10. `? 疾病概要` 整页浮窗（36 号） |
| ![私密隔离区](docs/shots/v0.1/09-visits-private.png) | ![疾病概要浮窗](docs/shots/v0.1/10-disease-primer.png) |

---

## 开发顺序与架构

- **数据层（`schema/` & `lib/db.mjs`）**：25 张规范化 SQLite 表，0 判读列；`lib/privacy.mjs` 的 `filterPublicRecords()` 负责看板摘要 / 复诊导出 / AI 对话草稿三出口私密隔离；支持 A/B 演示档案（`is_demo=1`）与「＋ 新建档案」（`is_demo=0`）并存。
- **前端工作台（`prototypes/v0.1/` → `public/`）**：9 大一级菜单 × 26 条叶子路由、250px 侧边栏、温润星空靛青/神经深蓝主题（`#28558c` / `#1c3d66` / `#f6f9fc`）、194px 3D 翻转指标卡、全期独立归一化一图秀、治疗事件 `<dialog id="dialog">` 表单真实 POST 落库。
- **DSH 宿主插件（`dsh/` & `src/client.js` → `lib/client.js`）**：`customFrame: true`（业务区 65% / 原生 AI 面板 35%），直接挂载宿主 `conversation` 元素（不使用 `h(conversation)`），`agent-draft` 草稿只填不自动发送。

## 本地验证与打包

```bash
npm test
npm run check
npm run audit
node scripts/probe-cns-m2.mjs
npm pack
```

感谢小x宝社区与 DataElement 社区。
