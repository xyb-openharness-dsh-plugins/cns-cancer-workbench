# 小脑宝 CNSPal · 临床参考数据与试验快照说明（CLINICAL-DATA）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本工作台所含医学分类参考与临床试验快照仅用于患者信息整理与复诊准备，**所有临床试验登记状态未核实，不代表入组资格，请以官方登记页及主治医生评估为准**。

## 1. 临床参考规范清单

| 机构 | 文件名 | 版本 / 年份 | 原件获取状态 | 本台用途与边界 |
|---|---|---|---|---|
| NCCN | NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers（NCCN #51） | 现行公开版本（具体页码待核） | **未取得原件**（据公开目录与二次学术摘要） | 仅用于梳理随访关注维度（成人弥漫性胶质瘤、脑膜瘤、PCNSL 的术后放化疗、IDH 靶向、MRI 随访与激素/抗癫痫支持），不引用未核实条文 |
| WHO | WHO Classification of Tumours: Central Nervous System Tumours（WHO CNS5） | 第 5 版（2021） | **未取得原件**（据 Louis DN et al., *Neuro-Oncology* 2021 公开综述摘要） | 统一现行整合诊断命名（IDH1/2、1p/19q 联合缺失、MGMT 启动子甲基化、CDKN2A/B 纯合缺失及 WHO 1–4 级阿拉伯数字分级），不混用过时旧称 |
| RANO 工作组 | RANO 2.0: Update to the Response Assessment Criteria for High- and Low-Grade Gliomas | 2023（Wen PY et al., *JCO*） | **未取得原件**（据公开二次文献摘要） | 指导将颅脑 MRI `FLAIR_AREA`（T2/FLAIR 非增强面积）、`T1CE_AREA`（T1 增强面积）与 `DEX_DOSE`（地塞米松日剂量）及医生评估原话并排记录，本台不做自动疗效判定 |
| ClinicalTrials.gov | API v2 真实检索快照（`research/cns/`） | 快照日期 `2026-11-25` | **已取得真实 API 快照** | 支撑本台离线临床试验检索、三要素+`.tc-score` 评分方块对照与收藏 |

## 2. 4 组 8 项核心指标参考口径（仅供记录对照，不作诊断依据）

| 组别 | 指标代码 | 指标名称 | 单位 | 关键记录维度 | 参考口径说明（以各医院检验单/影像报告为准） |
|---|---|---|---|---|---|
| 颅脑 MRI 影像负荷 | `FLAIR_AREA` | T2/FLAIR 非增强病灶双径乘积面积 | `mm²` | MRI 检查日期、序列与层面说明 | 反映低级别胶质瘤非增强浸润或瘤周水肿范围变化；须结合医生 RANO 原话与激素剂量综合看待 |
| 颅脑 MRI 影像负荷 | `T1CE_AREA` | T1 对比增强（T1+C）病灶双径乘积面积 | `mm²` | MRI 检查日期、测量靶病灶说明 | 反映血脑屏障破坏/增强病灶范围；放疗后早期波动需由医生鉴别假性进展与真性变化 |
| 激素与功能状态 | `DEX_DOSE` | 地塞米松（或等效激素）日剂量 | `mg/d` | 每日总毫克数与减量阶段备注 | 影响脑水肿与 MRI 增强表现的关键伴随变量；严禁未经医嘱自行骤停 |
| 激素与功能状态 | `KPS_SCORE` | Karnofsky 功能状态评分 | `分`（0–100） | 门诊评估日期 | 100 分为正常无症状，≥70 分通常代表生活可自理；仅按医生门诊记录填报 |
| 放化疗安全与肝功血象 | `PLT` | 血小板计数 | `×10⁹/L` | 常规血常规日期 | 替莫唑胺（TMZ）与 PCV 化疗期间核心骨髓监测项（常见参考区间 125–350 ×10⁹/L） |
| 放化疗安全与肝功血象 | `ALT` | 丙氨酸氨基转移酶（谷丙转氨酶） | `U/L` | 肝功能化验日期 | Vorasidenib（IDH1/2 抑制剂）及抗癫痫药期间核心肝酶监测项（常见参考区间 9–50 U/L） |
| 骨髓中性粒与神经症状 | `ANC` | 中性粒细胞绝对值 | `×10⁹/L` | 常规血常规日期 | 放化疗期间感染风险参考项（常见参考区间 1.8–6.3 ×10⁹/L） |
| 骨髓中性粒与神经症状 | `CNS_SEIZURE_COG` | 癫痫发作与认知/言语困扰自评 | `0–3 级`（离散节点） | `0` 平稳 / `1` 偶发先兆或轻度找词疲劳 / `2` 局灶发作或中度困扰 / `3` 全面发作或显著受限 | 患者与家属日常离散节点记录，用于纵向趋势与抗癫痫药复诊沟通 |

## 3. 临床试验快照实测统计（2026-11-25）

通过 `node scripts/fetch-cns-trials-2026.mjs` 从 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）实测拉取，并经 `node scripts/check-trial-snapshot.mjs .` 校验通过（`CHECK .../research/cns: records=199/199 sourceStatuses=5` → `PASS snapshot consistency: 1 snapshot(s)`）：

- **快照日期**：`2026-11-25`（拉取时间 UTC：`2026-11-25T02:05:20.101Z`）
- **去重后总条数**：**199 条**（JSONL 与 SQLite 均为 199 条，5 条检索式状态均 `ok`）
- **研究类型分布**：干预性研究（`INTERVENTIONAL`）173 条、观察性研究（`OBSERVATIONAL`）26 条
- **招募状态分布**：`COMPLETED` 98 条、`RECRUITING` 34 条、`TERMINATED` 23 条、`UNKNOWN` 14 条、`ACTIVE_NOT_RECRUITING` 11 条、`WITHDRAWN` 9 条、`NOT_YET_RECRUITING` 7 条、`SUSPENDED` 3 条
- **临床分期分布**：`PHASE2` 88 条、`PHASE1` 69 条、`PHASE3` 6 条、`EARLY_PHASE1` 6 条、`PHASE4` 1 条、`NA` / `N/A` 53 条（含多期重叠计数）
- **中国中心参与**：**18 条**含中国研究中心（`China`）
- **健康受试者标记**：**7 条**标记 `healthyVolunteers: true`，匹配引擎对健康人群与预防性疫苗研究执行硬性排除（`pct: 0`）

### 3.1 五组检索式命中明细

| `source_id` | 检索条件（`query.cond`） | API `totalCount` | 本次拉取 | 状态 |
|---|---|---:|---:|---|
| `ctgov-glioma` | `Glioma` | 3604 | 50 | `ok` |
| `ctgov-astrocytoma` | `Astrocytoma` | 2334 | 50 | `ok` |
| `ctgov-oligodendroglioma` | `Oligodendroglioma` | 423 | 50 | `ok` |
| `ctgov-meningioma` | `Meningioma` | 315 | 50 | `ok` |
| `ctgov-pcnsl` | `Primary CNS Lymphoma` | 404 | 50 | `ok` |

### 3.2 快照产物与完整性校验

- `research/cns/trials.jsonl`（SHA-256: `41295b83e4c4d92eca00889c3fc4daeafcb2511fe7d6220940624b60182dc784`）
- `research/cns/trials.sqlite`（SHA-256: `c24f80b88ad98b7b69ba86014bf676f778c94859495a0c5ae68c0134c5855683`）
- `research/cns/manifest.json`
- `research/cns/SUMMARY.md`
- `research/trials-snapshot.json`（前端/服务端读取用整合 JSON）

## 4. 刷新与过期策略

- 建议每 30–90 天重新运行 `node scripts/fetch-cns-trials-2026.mjs` 与 `node scripts/check-trial-snapshot.mjs .` 刷新快照；
- 超过 90 天未刷新时，界面在「临床试验」与「设置 · 临床参考数据包」中温和提示快照日期已较久，建议点击官方 ClinicalTrials.gov 链接核对最新招募状态。
