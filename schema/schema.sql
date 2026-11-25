/* 中枢神经系统肿瘤（CNS Cancers · 小脑宝 CNSPal · NCCN #51）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 中枢神经系统肿瘤数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分级/分期推算类、危险度类或入选资格类列名；
 *   B. WHO CNS5 2021 分子整合分型（IDH1/2、1p/19q、MGMT 甲基化、ATRX、CDKN2A/B）与 RANO 2.0 影像结论仅在对应原文照录字段保存，工作台绝不推算；
 *   C. FLAIR 面积、T1 增强面积、地塞米松每日剂量、KPS、血小板 PLT、谷丙转氨酶 ALT、中性粒 ANC 与癫痫认知自评仅存客观数值与自带参考区间，不作自动判定；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 IDH2 突变少突胶质细胞瘤术后 Vorasidenib / MGMT 甲基化星形细胞瘤 TMZ+放疗随访）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 手术切除或放化疗/靶向启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「左额叶病灶切除与 Vorasidenib 随访起点」「术后同步放化疗与地塞米松减量起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- mri_burden / steroid_func / marrow_safety / liver_neuro
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（分类自评只画节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（面积/化验百分比） / abs（剂量/KPS/自评绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE v5.0 条目（如 血小板计数降低 / 丙氨酸氨基转移酶升高 / 癫痫发作），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 影像测量、激素与化验时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 术后基线 / Vorasidenib靶向期 / 同步放化疗期 / 辅助TMZ期 / 长期随访期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验/评估单自带参考下限
  ref_high      REAL,            -- 本张检验/评估单自带参考上限
  method        TEXT,            -- 3.0T增强MRI-RANO2.0 / 门诊医嘱核对 / 临床KPS评估 / 血细胞分析仪 / 肝功生化速率法 / 自评记录
  org           TEXT,            -- 检验/影像机构或「本人自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、中枢神经系统肿瘤专属临床实体（7） ---------- */

/* 1. 神经病理、WHO CNS5 2021 分子整合分型与切除程度原话照录 */
CREATE TABLE IF NOT EXISTS cns_pathology (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date             TEXT,            -- 手术病理/分子检测报告日期
  tumor_location            TEXT NOT NULL,   -- 如 左额叶深部 / 右颞顶叶
  histology_text            TEXT NOT NULL,   -- 神经病理组织学描述原话
  who_integrated_text       TEXT,            -- WHO CNS5 2021 整合分型病历原话（工作台绝不推算）
  idh_status_text           TEXT,            -- IDH1/2 突变原话（如 IDH2 R172K 突变 / IDH 野生型）
  codeletion_1p19q_text     TEXT,            -- 1p/19q 联合缺失状态原话
  mgmt_methylation_text     TEXT,            -- MGMT 启动子甲基化状态原话
  molecular_panel_text      TEXT,            -- ATRX / CDKN2A/B / TERT / EGFR / BRAF / Ki-67 等分子检测原话
  resection_extent_text     TEXT,            -- 术中及术后 72h MRI 切除程度原话（如 次全切除 / 镜下全切）
  pathology_org             TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. 脑部增强 MRI 与 RANO 2.0 随访评估记录 */
CREATE TABLE IF NOT EXISTS mri_rano_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- postop_baseline / target_3m / target_6m / post_ccrt / tmz_c3 / tmz_c6 / followup
  flair_area_mm2        REAL,            -- T2/FLAIR 非增强病灶面积（mm²）
  t1ce_area_mm2         REAL,            -- T1 增强病灶乘积面积（mm²）
  edema_mass_text       TEXT,            -- 瘤周水肿、中线移位及占位效应影像原话
  dex_dose_at_scan      REAL,            -- 检查当日地塞米松剂量（mg/d）
  kps_at_scan           INTEGER,         -- 检查当日 KPS 评分
  rano_note_verbatim    TEXT,            -- 神经影像/神经肿瘤科 RANO 2.0 病历原话照录（不自动判定）
  scan_org              TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 手术、放疗、同步放化疗、TMZ、Vorasidenib、PCV 与 TTFields 治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- surgery / rt_ccrt / tmz_adj / vorasidenib / pcv / lomustine / bevacizumab / ttfields / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 术后切除 / Vorasidenib 靶向 / 同步放化疗 / 辅助 TMZ）
  regimen_text     TEXT,              -- 完整方案原话（如 Vorasidenib 40mg qd 口服；放疗 60Gy/30f + TMZ 75mg/m² qd）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  session_count    INTEGER,           -- 放疗总分次数（非放疗则为 NULL）
  cycle_count      INTEGER,           -- 化疗或靶向周期数（如 TMZ 辅助周期数）
  cumulative_note  TEXT,              -- 累积剂量或给药要点备注（如 放疗总量 60Gy、TMZ 150-200mg/m² d1-5/28d）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 维持随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 癫痫发作、抗癫痫药依从性与神经认知自评日志 */
CREATE TABLE IF NOT EXISTS seizure_neuro_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  symptom_score        INTEGER,         -- 癫痫与神经认知困扰自评（0–4 离散节点）
  seizure_event_flag   INTEGER DEFAULT 0, -- 当日是否发生局灶性或全面性癫痫发作（0 否 / 1 是）
  seizure_detail_text  TEXT,            -- 发作形式、持续秒数与诱因（如 熬夜/漏服/发烧）
  asm_adherence_note   TEXT,            -- 抗癫痫药（如 左乙拉西坦 / 拉考沙胺）按时服药备注
  cognition_speech_note TEXT,           -- 语言找词、短期记忆、视野或肢体肌力自评变化
  emergency_flag       INTEGER DEFAULT 0, -- 是否触发持续 >5 分钟发作或意识障碍急诊提示（0 否 / 1 是）
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 5. 地塞米松规律减量、血糖与消化道/感染防护日志 */
CREATE TABLE IF NOT EXISTS steroid_taper_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  dex_dose_mg          REAL,            -- 当日地塞米松总剂量（mg/d）
  taper_step_text      TEXT,            -- 减量计划步长原话（如 4mg→2mg q3-5d 逐步减量）
  fasting_glucose_mmol REAL,            -- 空腹/餐后指尖血糖（mmol/L）
  rebound_headache_flag INTEGER DEFAULT 0, -- 减量后是否出现头痛加重、恶心呕吐或肢体无力反跳（0 否 / 1 是）
  prophylaxis_note     TEXT,            -- 护胃 PPI / 预防卡氏肺孢子虫（SMZ-TMP）及补钙备注
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 6. 神经功能康复、KPS 体能与居家防跌倒照护日志 */
CREATE TABLE IF NOT EXISTS neuro_rehab_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  kps_val              INTEGER,         -- 当日记录的 KPS 评分（0–100）
  mobility_fall_note   TEXT,            -- 步态平衡、偏侧肌力与居家防跌倒措施
  speech_rehab_note    TEXT,            -- 语言/认知训练或作业治疗打卡
  sleep_fatigue_note   TEXT,            -- 放疗后乏力、午休安排与驾驶/高空安全遵守
  caregiver_note       TEXT,            -- 家属照护协助要点
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 骨髓抑制（TMZ 血小板/中性粒）与肝酶安全（Vorasidenib ALT）随访日志 */
CREATE TABLE IF NOT EXISTS chemo_liver_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_drug_text    TEXT,            -- Vorasidenib / 替莫唑胺 TMZ / 洛莫司汀 / PCV / 贝伐珠单抗
  plt_val              REAL,            -- 血小板 PLT（×10⁹/L）
  anc_val              REAL,            -- 中性粒细胞 ANC（×10⁹/L）
  alt_val              REAL,            -- 谷丙转氨酶 ALT（U/L）
  fever_bleed_flag     INTEGER DEFAULT 0, -- 是否出现 ≥38.0℃ 发热、瘀点出血或明显黄疸乏力（0 否 / 1 是）
  dose_hold_note       TEXT,            -- 医生关于暂停/减量/保肝或推迟下一周期的原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / scan_anxiety / cognition_stress / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查 MRI 前焦虑 / 担心癫痫发作与停驾 / 激素减量情绪波动 / 照护沟通
  body          TEXT NOT NULL,
  author        TEXT,            -- 本人 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 FLAIR 面积变化 / ALT 肝酶波动 / 地塞米松减量计划）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 患者/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 神经病理与WHO分子分型 / 脑部增强MRI与RANO2.0 / 血常规与肝功生化 / 放化疗与随访小结
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_cns_pathology_profile ON cns_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_mri_rano_profile ON mri_rano_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_seizure_neuro_profile ON seizure_neuro_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_steroid_taper_profile ON steroid_taper_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_neuro_rehab_profile ON neuro_rehab_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_chemo_liver_profile ON chemo_liver_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
