/* 中枢神经系统肿瘤（CNS Cancers · 小脑宝 CNSPal · NCCN #51）演示数据
 * 全部为虚构合成示例（0 患者访谈 · 0 临床审核），用于交互演示与单元测试；
 * 档案 A（苏明哲）：IDH2 突变、1p/19q 联合缺失少突胶质细胞瘤（WHO 2 级）术后 Vorasidenib 靶向随访；
 * 档案 B（林婉清）：MGMT 启动子甲基化高级别星形细胞瘤，术后同步放化疗（放疗 + TMZ）+ 地塞米松规律减量长期随访。
 */
;(function (global) {
  'use strict'

  var METRIC_GROUPS = [
    { key: 'mri_burden', title: 'MRI 病灶面积（RANO 2.0）' },
    { key: 'steroid_func', title: '激素减量与体能评分' },
    { key: 'marrow_safety', title: '骨髓抑制安全（TMZ 随访）' },
    { key: 'liver_neuro', title: '肝功能与癫痫认知自评' }
  ]

  var METRIC_DEFS = [
    {
      key: 'FLAIR_AREA', title: 'T2/FLAIR 非增强病灶面积', shortTitle: 'FLAIR 病灶面积',
      category: 'mri_burden', catTitle: 'MRI 病灶面积（RANO 2.0）',
      unit: 'mm²', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#28558c', ctcaeTerm: null,
      refNote: 'RANO 2.0 低级别胶质瘤核心测量口径（最大垂直双径乘积）；建议同机 3.0T MRI 同口径追踪'
    },
    {
      key: 'T1CE_AREA', title: 'T1 增强病灶乘积面积', shortTitle: 'T1 增强面积',
      category: 'mri_burden', catTitle: 'MRI 病灶面积（RANO 2.0）',
      unit: 'mm²', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#3d6fa8', ctcaeTerm: null,
      refNote: '高级别胶质瘤增强病灶二维乘积面积；需与同期地塞米松剂量一并由医生鉴别假性进展'
    },
    {
      key: 'DEX_DOSE', title: '地塞米松每日剂量', shortTitle: '地塞米松剂量',
      category: 'steroid_func', catTitle: '激素减量与体能评分',
      unit: 'mg/d', decimals: 1, chartMode: 'curve', changeMode: 'abs',
      color: '#2d7d6b', ctcaeTerm: '高血糖 / 水肿',
      refNote: '按医嘱阶梯式减量至最低有效剂量（目标 0 mg/d）；切忌自行骤停，减量期同步监测血糖与头痛反跳'
    },
    {
      key: 'KPS_SCORE', title: '卡氏功能状态评分（KPS）', shortTitle: 'KPS 评分',
      category: 'steroid_func', catTitle: '激素减量与体能评分',
      unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs',
      color: '#4f6b82', ctcaeTerm: null,
      refNote: '范围 0–100 分（10 分一档）；80–100 分提示生活可自理，供复诊与放化疗耐受度沟通参考'
    },
    {
      key: 'PLT', title: '血小板计数（PLT · TMZ 监测）', shortTitle: '血小板 PLT',
      category: 'marrow_safety', catTitle: '骨髓抑制安全（TMZ 随访）',
      unit: '×10⁹/L', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#6d5aa6', ctcaeTerm: '血小板计数降低',
      refNote: '参考区间 125–350 ×10⁹/L；替莫唑胺 TMZ 周期第 21–28 天易出现骨髓抑制低谷，开新周期前需核对'
    },
    {
      key: 'ANC', title: '中性粒细胞绝对值（ANC）', shortTitle: '中性粒细胞 ANC',
      category: 'marrow_safety', catTitle: '骨髓抑制安全（TMZ 随访）',
      unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'pct',
      color: '#3b7a8c', ctcaeTerm: '中性粒细胞计数降低',
      refNote: '参考区间 1.80–6.30 ×10⁹/L；放化疗期间若伴 ≥38.0℃ 发热需立即联系急诊排查感染'
    },
    {
      key: 'ALT', title: '谷丙转氨酶（ALT · IDH 抑制剂监测）', shortTitle: '谷丙转氨酶 ALT',
      category: 'liver_neuro', catTitle: '肝功能与癫痫认知自评',
      unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#b36b12', ctcaeTerm: '丙氨酸氨基转移酶升高',
      refNote: '参考区间 7–40 U/L；口服 Vorasidenib 前 2 个月每 2 周复查肝酶，升高时须由医生评估是否暂停或减量'
    },
    {
      key: 'CNS_SEIZURE_COG', title: '癫痫与神经认知困扰自评', shortTitle: '癫痫认知自评',
      category: 'liver_neuro', catTitle: '肝功能与癫痫认知自评',
      unit: '级', decimals: 0, chartMode: 'discrete_node', changeMode: 'abs',
      color: '#c05621', ctcaeTerm: '癫痫发作 / 认知障碍',
      refNote: '0 无发作且认知平稳 · 1 偶有轻微找词慢或乏力 · 2 短暂局灶先兆/轻度记忆受扰 · 3 明确局灶发作或头痛加重 · 4 持续 >5 分钟发作或意识障碍需急诊（仅画离散节点）'
    }
  ]

  var TRIAL_SNAPSHOT_META = {
    snapshotDate: '2026-11-25',
    source: 'ClinicalTrials.gov API v2',
    total: 199,
    recruiting: 34,
    chinaCount: 18,
    honestyNote: '登记状态一律「未核实」；是否可入组需人工核对官方登记页与主诊医生核实；健康人群/预防性疫苗试验已做硬性排除。'
  }

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT05580562',
      nctId: 'NCT05580562',
      title: 'ONC201（Dordaviprone）用于放疗后 H3 K27M 突变弥漫性胶质瘤的 III 期国际多中心研究（ACTION）',
      fullTitle: 'ONC201 in H3 K27M-mutant Diffuse Glioma Following Radiotherapy (the ACTION Study)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE3'],
      conditions: ['H3 K27M', 'Glioma'],
      interventions: ['Dordaviprone (ONC201)', 'Dordaviprone (ONC201) + Placebo'],
      countries: ['Hong Kong', 'United States', 'Japan', 'Germany', 'United Kingdom', 'Australia'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '评估口服多巴胺受体拮抗剂/ClpP 激动剂 ONC201 在放疗后 H3 K27M 突变弥漫性胶质瘤患者中的无进展生存与安全性。',
      routeSummary: '口服胶囊（每周一次或每周两次给药）',
      regimenSummary: '放疗后随机分组接受 ONC201 或安慰剂；重点核对 H3 K27M 分子病理确认、KPS 评分与放疗结束时间窗。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05580562',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT06640582',
      nctId: 'NCT06640582',
      title: '肿瘤浸润淋巴细胞（TIL）联合帕博利珠单抗治疗晚期脑肿瘤（含胶质瘤与脑膜瘤）的 I/II 期中国研究',
      fullTitle: 'TIL Therapy Combined With Pembrolizumab for Advanced Brain Cancer Including Gliomas and Meningiomas',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Brain Tumor', 'Glioma', 'Glioblastoma', 'Meningioma'],
      interventions: ['Tumor Infiltrating Lymphocytes (TIL)', 'Pembrolizumab', 'Cyclophosphamide', 'Fludarabine'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '探索自体 TIL 细胞回输联合 PD-1 抑制剂在复发或难治高级别胶质瘤及恶性脑膜瘤患者中的耐受性与抗肿瘤活性。',
      routeSummary: '静脉回输（清淋预处理后 TIL 回输联合免疫静脉滴注）',
      regimenSummary: '中国中心招募；需核实既往手术组织可及性、KPS 体能、地塞米松日剂量上限及血常规肝肾功能入排标准。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT06640582',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT07144735',
      nctId: 'NCT07144735',
      title: '同种异体 γδT 细胞治疗胶质母细胞瘤的中国探索性临床研究',
      fullTitle: 'Allogeneic γδT Cells in Glioblastoma',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: [],
      conditions: ['Glioblastoma (GBM)', 'Glioblastoma Multiforme (GBM)'],
      interventions: ['Allogeneic γδ T (ABOUT) cells'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '评估异体 γδT 免疫细胞制剂在胶质母细胞瘤患者中的安全性、耐受性及影像学疾病控制潜力。',
      routeSummary: '细胞制剂静脉/局部输注（以方案原文为准）',
      regimenSummary: '中国中心开展；需与研究医生核对 WHO CNS5 病理确认、既往同步放化疗史及激素剂量限制。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07144735',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT07552233',
      nctId: 'NCT07552233',
      title: '自体 NK 细胞疗法治疗恶性脑实体瘤（胶质母细胞瘤与恶性脑膜瘤）的中国研究',
      fullTitle: 'NK Cell Therapy for Malignant Solid Brain Tumors',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: [],
      conditions: ['Malignant Solid Brain Tumors', 'Glioblastoma (GBM)', 'Malignant Meningioma'],
      interventions: ['Autologous NK cells'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '评估自体自然杀伤（NK）细胞回输用于胶质母细胞瘤与恶性脑膜瘤患者的安全性与长期随访结局。',
      routeSummary: '静脉输注（按周期回输自体 NK 细胞）',
      regimenSummary: '中国中心招募；需核实血象恢复、KPS 评分及无未控制癫痫或严重颅内高压等关键入排。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07552233',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT07839247',
      nctId: 'NCT07839247',
      title: '泽布替尼联合来那度胺治疗初诊衰弱老年原发性中枢神经系统淋巴瘤（PCNSL）的 II 期中国研究',
      fullTitle: 'Zanubrutinib Plus Lenalidomide for Frail Elderly Patients With Newly Diagnosed PCNSL',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Primary Central Nervous System Lymphoma (PCNSL)'],
      interventions: ['Zanubrutinib', 'Lenalidomide'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '评估无化疗口服 BTK 抑制剂联合免疫调节剂在不适合大剂量甲氨蝶呤的老年 PCNSL 患者中的缓解率与安全性。',
      routeSummary: '全口服方案（泽布替尼每日口服 + 来那度胺按周期口服）',
      regimenSummary: '中国中心 II 期研究；重点核对病理确认 PCNSL、年龄/体能评估、血小板及抗凝出血风险。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07839247',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT07198256',
      nctId: 'NCT07198256',
      title: '人工智能辅助恶性脑肿瘤影像诊断与随访的中国多中心观察性研究',
      fullTitle: 'AI-assisted Diagnosis of Malignant Brain Tumors',
      studyType: '观察性（OBSERVATIONAL）',
      rawStudyType: 'OBSERVATIONAL',
      overallStatus: 'RECRUITING',
      phases: [],
      conditions: ['Gliomas', 'Brain Tumor Adult', 'Lymphoma'],
      interventions: [],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isCnsSpecific: true,
      purposeSummary: '采集常规增强 MRI 与病理随访数据，验证影像辅助识别模型在成人胶质瘤与脑肿瘤随访中的一致性。',
      routeSummary: '观察性队列（不改变常规治疗，仅采集标准 MRI 影像与随访信息）',
      regimenSummary: '中国中心招募；无额外试验性药物暴露，具体中心联系信息以官方登记页为准。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07198256',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '苏明哲（模拟档案 A）',
      ageYears: 38,
      tag: 'IDH2 突变少突胶质细胞瘤 · 术后 Vorasidenib 随访',
      headline: '左额叶 IDH2 R172K 突变、1p/19q 联合缺失少突胶质细胞瘤次全切除术后，口服 Vorasidenib 40mg qd 随访中；FLAIR 病灶面积平稳缩小，定期监测 ALT 肝酶与左乙拉西坦防癫痫。',
      anchorDate: '2026-03-18',
      anchorLabel: '左额叶肿瘤次全切除与 Vorasidenib 随访起点',
      actionPlan: '【病历原话】少突胶质细胞瘤（IDH 突变、1p/19q 联合缺失，WHO 2 级），继续口服 Vorasidenib 40mg 每日一次，左乙拉西坦 500mg 每日两次规律防癫痫；每 4 周复查肝功能（重点关注 ALT/AST），每 3 个月复查 3.0T 头颅增强 MRI 按 RANO 2.0 对照 FLAIR 病灶面积。',
      isDemo: true,
      pathology: {
        specimenDate: '2026-03-26',
        tumorLocation: '左额叶深部（邻近辅助运动区）',
        histologyText: '肿瘤细胞呈一致圆形核、核周空晕（煎蛋样改变），伴分支状鸡爪样毛细血管网，未见微血管增生及坏死，核分裂象少见。',
        whoIntegratedText: '【病历原话照录】少突胶质细胞瘤，IDH 突变且 1p/19q 联合缺失，WHO 2 级（WHO CNS5 2021 整合诊断）；工作台仅照录不推算。',
        subtypeLabel: '少突胶质细胞瘤 · IDH2 R172K+ · 1p/19q 共缺 · WHO 2 级',
        idhStatusText: 'IDH2 R172K 错义突变（NGS 检出，VAF 36.4%）',
        codeletion1p19qText: '1p/19q 完整臂联合缺失（FISH 阳性）',
        mgmtMethylationText: 'MGMT 启动子甲基化阳性',
        molecularPanelText: 'ATRX 表达保留、TP53 野生型、CDKN2A/B 无纯合缺失、TERT 启动子 C228T 突变、Ki-67 约 4%',
        resectionExtentText: '术后 72 小时增强 MRI 提示次全切除（残留少量邻近功能区非增强 T2/FLAIR 信号）',
        pathologyOrg: '北京天坛医院神经病理科（模拟）',
        reportRef: 'REP-A-PATH'
      },
      mriRanoAssessments: [
        {
          id: 'mri-a1', assessedOn: '2026-03-21', timepointLabel: 'postop_baseline',
          flairAreaMm2: 640, t1ceAreaMm2: 0,
          edemaMassText: '左额叶术腔周围少量非增强 T2/FLAIR 残留病灶约 32×20mm，无明显增强结节，中线居中',
          dexDoseAtScan: 2.0, kpsAtScan: 90,
          ranoNoteVerbatim: '术后 72h 基线 MRI：可测量非增强病灶面积 640 mm²，无 T1 增强病灶，功能状态平稳。',
          scanOrg: '神经影像科 3.0T MRI', note: '术后基线'
        },
        {
          id: 'mri-a2', assessedOn: '2026-07-15', timepointLabel: 'target_3m',
          flairAreaMm2: 560, t1ceAreaMm2: 0,
          edemaMassText: '左额叶术腔周边 FLAIR 信号范围较前略收敛（约 28×20mm），未见新发强化',
          dexDoseAtScan: 0, kpsAtScan: 90,
          ranoNoteVerbatim: 'Vorasidenib 治疗 3 个月复查：FLAIR 病灶平稳略缩小，已完全停用地塞米松，建议继续原剂量随访。',
          scanOrg: '神经影像科 3.0T MRI', note: '靶向 3 个月评估'
        },
        {
          id: 'mri-a3', assessedOn: '2026-10-20', timepointLabel: 'target_6m',
          flairAreaMm2: 495, t1ceAreaMm2: 0,
          edemaMassText: '左额叶非增强病灶面积约 27.5×18mm，无占位效应及强化，脑室形态正常',
          dexDoseAtScan: 0, kpsAtScan: 100,
          ranoNoteVerbatim: 'RANO 2.0 随访原话：病灶稳定并呈轻度缩小趋势，无新发神经症状，继续 Vorasidenib 维持并定期查肝酶。',
          scanOrg: '神经影像科 3.0T MRI', note: '靶向 6 个月评估'
        }
      ],
      treatments: [
        {
          id: 'tr-a1', courseKind: 'surgery', title: '左额叶导航下显微切除术',
          regimenText: '术中皮层电刺激唤醒保护语言与运动功能区，次全切除左额叶病灶',
          startDate: '2026-03-18', endDate: '2026-03-25', sessionCount: null, cycleCount: null,
          cumulativeNote: '术后无新发肢体偏瘫及失语，地塞米松 2 周内平稳减停', statusText: '已完成',
          org: '神经外科一病区', note: '术后 72h MRI 已留存基线'
        },
        {
          id: 'tr-a2', courseKind: 'vorasidenib', title: 'Vorasidenib 40mg qd 口服靶向',
          regimenText: 'Vorasidenib 40mg 每日一次空腹/随餐固定时间口服（IDH1/2 双重抑制剂）',
          startDate: '2026-04-20', endDate: null, sessionCount: null, cycleCount: 7,
          cumulativeNote: '前 2 月每 2 周查肝功，第 2 月 ALT 一过性升至 62 U/L，医生评估后未停药并加强复查后回落至 34 U/L',
          statusText: '进行中', org: '神经肿瘤内科门诊', note: '同步规律服用左乙拉西坦 500mg bid'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'FLAIR_AREA', date: '2026-03-21', carePhase: '术后基线', value: 640, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科', reportId: 'REP-A-MRI1' },
        { id: 'la-2', metricKey: 'FLAIR_AREA', date: '2026-07-15', carePhase: 'Vorasidenib靶向期', value: 560, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科', reportId: 'REP-A-MRI2' },
        { id: 'la-3', metricKey: 'FLAIR_AREA', date: '2026-10-20', carePhase: 'Vorasidenib靶向期', value: 495, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科', reportId: 'REP-A-MRI3' },
        { id: 'la-4', metricKey: 'T1CE_AREA', date: '2026-03-21', carePhase: '术后基线', value: 0, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'la-5', metricKey: 'T1CE_AREA', date: '2026-07-15', carePhase: 'Vorasidenib靶向期', value: 0, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'la-6', metricKey: 'T1CE_AREA', date: '2026-10-20', carePhase: 'Vorasidenib靶向期', value: 0, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'la-7', metricKey: 'DEX_DOSE', date: '2026-03-21', carePhase: '术后基线', value: 2.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经外科' },
        { id: 'la-8', metricKey: 'DEX_DOSE', date: '2026-04-05', carePhase: '术后基线', value: 0.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经外科' },
        { id: 'la-9', metricKey: 'DEX_DOSE', date: '2026-10-20', carePhase: 'Vorasidenib靶向期', value: 0.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经肿瘤内科' },
        { id: 'la-10', metricKey: 'KPS_SCORE', date: '2026-03-21', carePhase: '术后基线', value: 90, unit: '分', method: '临床KPS评估', org: '神经外科' },
        { id: 'la-11', metricKey: 'KPS_SCORE', date: '2026-07-15', carePhase: 'Vorasidenib靶向期', value: 90, unit: '分', method: '临床KPS评估', org: '神经肿瘤内科' },
        { id: 'la-12', metricKey: 'KPS_SCORE', date: '2026-10-20', carePhase: 'Vorasidenib靶向期', value: 100, unit: '分', method: '临床KPS评估', org: '神经肿瘤内科' },
        { id: 'la-13', metricKey: 'PLT', date: '2026-04-18', carePhase: '术后基线', value: 238, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-14', metricKey: 'PLT', date: '2026-08-18', carePhase: 'Vorasidenib靶向期', value: 224, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-15', metricKey: 'PLT', date: '2026-11-12', carePhase: 'Vorasidenib靶向期', value: 231, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-16', metricKey: 'ANC', date: '2026-04-18', carePhase: '术后基线', value: 4.12, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-17', metricKey: 'ANC', date: '2026-08-18', carePhase: 'Vorasidenib靶向期', value: 3.85, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-18', metricKey: 'ANC', date: '2026-11-12', carePhase: 'Vorasidenib靶向期', value: 4.02, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'la-19', metricKey: 'ALT', date: '2026-04-18', carePhase: '术后基线', value: 24, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'la-20', metricKey: 'ALT', date: '2026-06-15', carePhase: 'Vorasidenib靶向期', value: 62, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科', note: '用药第 8 周轻度升高，复诊沟通后加密监测' },
        { id: 'la-21', metricKey: 'ALT', date: '2026-08-18', carePhase: 'Vorasidenib靶向期', value: 44, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'la-22', metricKey: 'ALT', date: '2026-11-12', carePhase: 'Vorasidenib靶向期', value: 34, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'la-23', metricKey: 'CNS_SEIZURE_COG', date: '2026-04-20', carePhase: 'Vorasidenib靶向期', value: 1, unit: '级', method: '自评记录', org: '本人自录' },
        { id: 'la-24', metricKey: 'CNS_SEIZURE_COG', date: '2026-07-15', carePhase: 'Vorasidenib靶向期', value: 1, unit: '级', method: '自评记录', org: '本人自录' },
        { id: 'la-25', metricKey: 'CNS_SEIZURE_COG', date: '2026-11-15', carePhase: 'Vorasidenib靶向期', value: 0, unit: '级', method: '自评记录', org: '本人自录' }
      ],
      seizureNeuroLogs: [
        {
          id: 'sn-a1', loggedOn: '2026-06-20', symptomScore: 1, seizureEventFlag: 0,
          seizureDetailText: '无癫痫发作；连续加班后偶有轻微找词慢，休息 1 天恢复',
          asmAdherenceNote: '左乙拉西坦 500mg 早晚各 1 次，手机闹钟提醒未漏服',
          cognitionSpeechNote: '阅读与日常工作沟通流畅，无视野缺损', emergencyFlag: 0,
          note: '保证 23:00 前入睡，避免饮酒与咖啡过量'
        },
        {
          id: 'sn-a2', loggedOn: '2026-11-15', symptomScore: 0, seizureEventFlag: 0,
          seizureDetailText: '近 6 个月无任何局灶抽动或先兆发作',
          asmAdherenceNote: '左乙拉西坦 500mg bid 规律服药，已备足 1 个月药量',
          cognitionSpeechNote: '记忆力与专注力稳定，已恢复轻度办公', emergencyFlag: 0,
          note: '复诊询问满 1 年无发作后驾驶与抗癫痫药调整时机'
        }
      ],
      steroidTaperLogs: [
        {
          id: 'st-a1', loggedOn: '2026-04-05', dexDoseMg: 0, taperStepText: '术后 4mg→2mg→1mg→停药，全程 18 天顺利减停',
          fastingGlucoseMmol: 5.2, reboundHeadacheFlag: 0,
          prophylaxisNote: '减停后未再出现头痛或恶心，已停用护胃药', org: '神经外科门诊', note: '停药平稳'
        }
      ],
      neuroRehabLogs: [
        {
          id: 'nr-a1', loggedOn: '2026-10-25', kpsVal: 100,
          mobilityFallNote: '步态与双侧肌力对称，每日快走 40 分钟无头晕',
          speechRehabNote: '每日朗读与文字整理 20 分钟，语言表达清晰',
          sleepFatigueNote: '睡眠 7.5 小时，遵守暂不独自驾驶与登高约定',
          caregiverNote: '配偶协助核对每月肝功抽血与 MRI 预约提醒', note: '体能恢复良好'
        }
      ],
      chemoLiverSafetyLogs: [
        {
          id: 'cl-a1', assessedOn: '2026-06-15', regimenDrugText: 'Vorasidenib 40mg qd',
          pltVal: 230, ancVal: 3.95, altVal: 62, feverBleedFlag: 0,
          doseHoldNote: 'ALT 1.5×ULN，主诊医生评估继续原剂量并 2 周后复查肝酶，嘱忌酒慎用中草药',
          org: '神经肿瘤内科', note: '无黄疸及明显乏力'
        },
        {
          id: 'cl-a2', assessedOn: '2026-11-12', regimenDrugText: 'Vorasidenib 40mg qd',
          pltVal: 231, ancVal: 4.02, altVal: 34, feverBleedFlag: 0,
          doseHoldNote: 'ALT 已回落至参考区间内，维持每月一次肝功监测',
          org: '神经肿瘤内科', note: '耐受良好'
        }
      ],
      meds: [
        { id: 'med-a1', name: 'Vorasidenib 40mg 片', schedule: '每日一次 40mg 口服', since: '2026-04-20', note: '定期复查 ALT/AST' },
        { id: 'med-a2', name: '左乙拉西坦片 500mg', schedule: '早晚各 1 片（bid）', since: '2026-03-18', note: '切忌突然漏服或自行停药' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: '本次 3.0T MRI 提示 FLAIR 面积较术后基线从 640 mm² 降至 495 mm²，后续复查间隔能否保持每 3 个月一次？', sourceRef: 'RANO 2.0 影像趋势', selectedForExport: true, addedOn: '2026-11-18' },
        { id: 'vp-a2', itemKind: 'question', content: 'ALT 已从 62 U/L 回落至 34 U/L，Vorasidenib 满 6 个月后肝功复查频次是否仍按每月一次？', sourceRef: 'ALT 肝酶安全随访', selectedForExport: true, addedOn: '2026-11-18' }
      ],
      feelings: [
        {
          id: 'feel-a1', kind: 'scan_anxiety', notedOn: '2026-10-18',
          topic: '复查 MRI 前的紧张失眠（仅自己可见）',
          body: '每次预约头颅增强 MRI 前两天都会失眠，担心片子提示进展要提前做放疗，不想让父母和妻子跟着焦虑，先写在这里缓一缓。',
          author: '本人', private: true
        }
      ],
      reports: [
        {
          id: 'REP-A-PATH', title: '左额叶神经病理与 WHO CNS5 分子整合分型报告', kind: '神经病理与WHO分子分型',
          reportedOn: '2026-03-26', sourceState: '原件已登记',
          keyFinding: '少突胶质细胞瘤，IDH2 R172K 突变，1p/19q 联合缺失，MGMT 启动子甲基化阳性，WHO 2 级。',
          fullText: '【病理原话摘录】送检左额叶肿瘤组织见典型少突胶质细胞瘤形态，NGS 检出 IDH2 R172K 突变、TERT 启动子突变，FISH 示 1p/19q 完整臂联合缺失，CDKN2A/B 无纯合缺失，Ki-67 约 4%。'
        },
        {
          id: 'REP-A-MRI3', title: '2026-10-20 头颅 3.0T 增强 MRI 随访报告', kind: '脑部增强MRI与RANO2.0',
          reportedOn: '2026-10-20', sourceState: '原件已登记',
          keyFinding: 'FLAIR 非增强病灶约 27.5×18mm（495 mm²），无增强结节及占位效应。',
          fullText: '【影像原话摘录】左额叶术后改变，术腔边缘非增强 FLAIR 高信号范围较 2026-07-15 略缩小，T1+C 未见异常强化，中线结构居中。'
        }
      ],
      docs: [
        { id: 'doc-a1', name: '天坛医院_神经病理与NGS分子分型_2026-03-26.pdf', docType: '分子病理原件', docDate: '2026-03-26', state: '已核对' },
        { id: 'doc-a2', name: '头颅增强MRI_RANO2随访_2026-10-20.pdf', docType: '影像报告', docDate: '2026-10-20', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '北京天坛医院（模拟）', dept: '神经外科 / 神经肿瘤综合治疗中心', contact: '复诊带齐历次 3.0T MRI DICOM 光盘或云胶片', ver: 1 }
      ],
      savedTrials: ['NCT05580562', 'NCT07198256']
    },
    {
      id: 'profile-b',
      name: '林婉清（模拟档案 B）',
      ageYears: 54,
      tag: 'MGMT 甲基化星形细胞瘤 · TMZ+放疗+地塞米松减量',
      headline: '右颞顶叶 MGMT 启动子甲基化高级别星形细胞瘤术后，完成 60Gy 同步放化疗（放疗 + TMZ），现处辅助 TMZ 第 4 周期与地塞米松减量随访期；T1 增强面积缩小，同步关注血小板低谷与血糖。',
      anchorDate: '2026-04-02',
      anchorLabel: '术后同步放化疗（放疗 + TMZ）与地塞米松减量起点',
      actionPlan: '【病历原话】高级别星形细胞瘤（MGMT 启动子甲基化阳性），继续辅助替莫唑胺 TMZ 150–200 mg/m² d1–5/28d 方案（共 6 周期），地塞米松从 4mg/d 逐步减至 1mg/d 并监测空腹血糖；每周期第 21 天及开药前复查血常规（重点关注 PLT ≥100、ANC ≥1.5），每 2 周期复查头颅增强 MRI。',
      isDemo: true,
      pathology: {
        specimenDate: '2026-03-22',
        tumorLocation: '右颞顶叶（近中央后回后方）',
        histologyText: '高密度异型星形胶质细胞增生，伴明显核多形性、微血管内皮增生及灶状栅栏状坏死。',
        whoIntegratedText: '【病历原话照录】高级别星形细胞瘤 / 胶质母细胞瘤（IDH 野生型，MGMT 启动子甲基化阳性，WHO 4 级）；工作台仅照录不推算。',
        subtypeLabel: 'MGMT 甲基化高级别星形细胞瘤 · 放化疗 + 辅助 TMZ',
        idhStatusText: 'IDH1/2 野生型（免疫组化 R132H 阴性，NGS 确认野生型）',
        codeletion1p19qText: '无 1p/19q 联合缺失',
        mgmtMethylationText: 'MGMT 启动子甲基化阳性（焦磷酸测序 42%）',
        molecularPanelText: 'EGFR 扩增阳性、TERT 启动子 C250T 突变、ATRX 保留、Ki-67 约 35%',
        resectionExtentText: '术后 48 小时增强 MRI 示增强病灶大部切除（>90%），术腔边缘少量残余强化灶',
        pathologyOrg: '上海华山医院神经病理科（模拟）',
        reportRef: 'REP-B-PATH'
      },
      mriRanoAssessments: [
        {
          id: 'mri-b1', assessedOn: '2026-03-20', timepointLabel: 'postop_baseline',
          flairAreaMm2: 1480, t1ceAreaMm2: 320,
          edemaMassText: '右颞顶叶术腔边缘残余强化灶约 20×16mm，周围可见中度指状水肿（FLAIR 1480 mm²）',
          dexDoseAtScan: 8.0, kpsAtScan: 70,
          ranoNoteVerbatim: '术后基线 MRI：残余增强病灶 320 mm²，同期地塞米松 8mg/d 控制水肿，准备启动同步放化疗。',
          scanOrg: '神经影像科 3.0T MRI', note: '放化疗前基线'
        },
        {
          id: 'mri-b2', assessedOn: '2026-06-18', timepointLabel: 'post_ccrt',
          flairAreaMm2: 1260, t1ceAreaMm2: 285,
          edemaMassText: '放疗结束后 4 周复查：术腔边缘环形强化略显模糊，需结合后续复查鉴别假性进展',
          dexDoseAtScan: 4.0, kpsAtScan: 80,
          ranoNoteVerbatim: '放化疗后基线（RANO 2.0 建议作为辅助期新参照）：病灶稳定，地塞米松已减至 4mg/d。',
          scanOrg: '神经影像科 3.0T MRI', note: '同步放化疗后基线'
        },
        {
          id: 'mri-b3', assessedOn: '2026-10-28', timepointLabel: 'tmz_c3',
          flairAreaMm2: 920, t1ceAreaMm2: 180,
          edemaMassText: '右颞顶叶残余强化范围较 6 月缩小至 15×12mm，瘤周水肿明显减轻，中线居中',
          dexDoseAtScan: 1.0, kpsAtScan: 80,
          ranoNoteVerbatim: '辅助 TMZ 第 3 周期后评估：T1 增强与 FLAIR 面积均较前缩小，地塞米松平稳减至 1mg/d，继续第 4 周期。',
          scanOrg: '神经影像科 3.0T MRI', note: '辅助 TMZ 3 周期评估'
        }
      ],
      treatments: [
        {
          id: 'tr-b1', courseKind: 'surgery', title: '右颞顶叶病灶显微切除术',
          regimenText: '神经导航联合荧光引导下大部切除右颞顶叶占位病灶',
          startDate: '2026-03-16', endDate: '2026-03-26', sessionCount: null, cycleCount: null,
          cumulativeNote: '术后左手精细动作轻度乏力，康复训练后明显改善', statusText: '已完成',
          org: '神经外科', note: '术后启动地塞米松 8mg/d 脱水消肿'
        },
        {
          id: 'tr-b2', courseKind: 'rt_ccrt', title: '同步放化疗（60Gy/30f + TMZ）',
          regimenText: '局部适形调强放疗 60Gy/30 次 + 每日口服替莫唑胺 TMZ 75mg/m² + SMZ-TMP 预防 PCP',
          startDate: '2026-04-02', endDate: '2026-05-15', sessionCount: 30, cycleCount: 1,
          cumulativeNote: '放疗后期轻度乏力与脱发，血小板最低 118 ×10⁹/L 未中断放疗', statusText: '已完成',
          org: '放疗科 / 神经肿瘤科', note: '同步开展地塞米松减量'
        },
        {
          id: 'tr-b3', courseKind: 'tmz_adj', title: '辅助替莫唑胺 TMZ（d1–5/28d）',
          regimenText: 'TMZ 150–200 mg/m² 每日一次连服 5 天、每 28 天一周期（当前第 4 周期）',
          startDate: '2026-06-25', endDate: null, sessionCount: null, cycleCount: 4,
          cumulativeNote: '第 2 周期第 22 天 PLT 降至 88 ×10⁹/L，推迟 1 周恢复至 134 后按 150mg/m² 续用',
          statusText: '进行中', org: '神经肿瘤内科', note: '服药前 30 分钟予昂丹司琼防恶心'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'FLAIR_AREA', date: '2026-03-20', carePhase: '术后基线', value: 1480, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-2', metricKey: 'FLAIR_AREA', date: '2026-06-18', carePhase: '同步放化疗期', value: 1260, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-3', metricKey: 'FLAIR_AREA', date: '2026-10-28', carePhase: '辅助TMZ期', value: 920, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-4', metricKey: 'T1CE_AREA', date: '2026-03-20', carePhase: '术后基线', value: 320, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-5', metricKey: 'T1CE_AREA', date: '2026-06-18', carePhase: '同步放化疗期', value: 285, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-6', metricKey: 'T1CE_AREA', date: '2026-10-28', carePhase: '辅助TMZ期', value: 180, unit: 'mm²', method: '3.0T增强MRI-RANO2.0', org: '神经影像科' },
        { id: 'lb-7', metricKey: 'DEX_DOSE', date: '2026-03-20', carePhase: '术后基线', value: 8.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经外科' },
        { id: 'lb-8', metricKey: 'DEX_DOSE', date: '2026-06-18', carePhase: '同步放化疗期', value: 4.0, unit: 'mg/d', method: '门诊医嘱核对', org: '放疗科' },
        { id: 'lb-9', metricKey: 'DEX_DOSE', date: '2026-09-05', carePhase: '辅助TMZ期', value: 2.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经肿瘤内科' },
        { id: 'lb-10', metricKey: 'DEX_DOSE', date: '2026-11-10', carePhase: '辅助TMZ期', value: 1.0, unit: 'mg/d', method: '门诊医嘱核对', org: '神经肿瘤内科' },
        { id: 'lb-11', metricKey: 'KPS_SCORE', date: '2026-03-20', carePhase: '术后基线', value: 70, unit: '分', method: '临床KPS评估', org: '神经外科' },
        { id: 'lb-12', metricKey: 'KPS_SCORE', date: '2026-06-18', carePhase: '同步放化疗期', value: 80, unit: '分', method: '临床KPS评估', org: '放疗科' },
        { id: 'lb-13', metricKey: 'KPS_SCORE', date: '2026-10-28', carePhase: '辅助TMZ期', value: 80, unit: '分', method: '临床KPS评估', org: '神经肿瘤内科' },
        { id: 'lb-14', metricKey: 'PLT', date: '2026-05-12', carePhase: '同步放化疗期', value: 118, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科' },
        { id: 'lb-15', metricKey: 'PLT', date: '2026-08-14', carePhase: '辅助TMZ期', value: 88, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科', note: 'TMZ 第 2 周期低谷，推迟 1 周后恢复' },
        { id: 'lb-16', metricKey: 'PLT', date: '2026-11-16', carePhase: '辅助TMZ期', value: 142, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '检验科' },
        { id: 'lb-17', metricKey: 'ANC', date: '2026-05-12', carePhase: '同步放化疗期', value: 2.40, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'lb-18', metricKey: 'ANC', date: '2026-08-14', carePhase: '辅助TMZ期', value: 1.62, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'lb-19', metricKey: 'ANC', date: '2026-11-16', carePhase: '辅助TMZ期', value: 2.55, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '检验科' },
        { id: 'lb-20', metricKey: 'ALT', date: '2026-05-12', carePhase: '同步放化疗期', value: 38, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'lb-21', metricKey: 'ALT', date: '2026-08-14', carePhase: '辅助TMZ期', value: 31, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'lb-22', metricKey: 'ALT', date: '2026-11-16', carePhase: '辅助TMZ期', value: 26, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功生化速率法', org: '检验科' },
        { id: 'lb-23', metricKey: 'CNS_SEIZURE_COG', date: '2026-04-15', carePhase: '同步放化疗期', value: 2, unit: '级', method: '自评记录', org: '本人自录' },
        { id: 'lb-24', metricKey: 'CNS_SEIZURE_COG', date: '2026-07-20', carePhase: '辅助TMZ期', value: 1, unit: '级', method: '自评记录', org: '本人自录' },
        { id: 'lb-25', metricKey: 'CNS_SEIZURE_COG', date: '2026-11-18', carePhase: '辅助TMZ期', value: 1, unit: '级', method: '自评记录', org: '本人自录' }
      ],
      seizureNeuroLogs: [
        {
          id: 'sn-b1', loggedOn: '2026-04-15', symptomScore: 2, seizureEventFlag: 1,
          seizureDetailText: '左手短暂局灶性麻木抽动约 30 秒，神志清醒，无意识丧失',
          asmAdherenceNote: '左乙拉西坦 750mg 早晚各 1 次（医嘱加量后未再发作）',
          cognitionSpeechNote: '语言清晰，左手抓握轻度乏力', emergencyFlag: 0,
          note: '发作次日已向主诊医生汇报并调整抗癫痫剂量'
        },
        {
          id: 'sn-b2', loggedOn: '2026-11-18', symptomScore: 1, seizureEventFlag: 0,
          seizureDetailText: '连续 7 个月无局灶或全面发作',
          asmAdherenceNote: '左乙拉西坦 750mg bid 规律服用',
          cognitionSpeechNote: '午后偶有轻度乏力，记忆力与日常交流稳定', emergencyFlag: 0,
          note: '家里床头与随身卡已写明紧急联系电话与用药清单'
        }
      ],
      steroidTaperLogs: [
        {
          id: 'st-b1', loggedOn: '2026-06-18', dexDoseMg: 4.0, taperStepText: '放疗结束减至 4mg/d（晨起顿服减少夜间失眠）',
          fastingGlucoseMmol: 7.8, reboundHeadacheFlag: 0,
          prophylaxisNote: '口服奥美拉唑护胃 + 钙剂，内分泌科指导饮食控糖', org: '放疗科', note: '面部轻度水肿'
        },
        {
          id: 'st-b2', loggedOn: '2026-11-10', dexDoseMg: 1.0, taperStepText: '2mg→1mg/d 维持 2 周，拟下次复诊评估减至 0.5mg 或停药',
          fastingGlucoseMmol: 6.1, reboundHeadacheFlag: 0,
          prophylaxisNote: '无头痛反跳或呕吐，空腹血糖随激素减量明显回落', org: '神经肿瘤内科', note: '减量平稳'
        }
      ],
      neuroRehabLogs: [
        {
          id: 'nr-b1', loggedOn: '2026-11-14', kpsVal: 80,
          mobilityFallNote: '浴室已加装防滑垫与扶手，左手系扣子较 4 月明显灵活',
          speechRehabNote: '每天进行握力球与记忆卡片训练 25 分钟',
          sleepFatigueNote: 'TMZ 服药期第 3–6 天乏力加重，固定午休 1 小时',
          caregiverNote: '女儿每周核对药盒分装与血常规复查日期', note: '居家防跌倒落实到位'
        }
      ],
      chemoLiverSafetyLogs: [
        {
          id: 'cl-b1', assessedOn: '2026-08-14', regimenDrugText: '辅助替莫唑胺 TMZ 第 2 周期',
          pltVal: 88, ancVal: 1.62, altVal: 31, feverBleedFlag: 0,
          doseHoldNote: '血小板 88 ×10⁹/L（<100），医嘱推迟第 3 周期 7 天复查回升至 134 后按 150mg/m² 给药',
          org: '神经肿瘤内科', note: '无牙龈出血或皮下瘀点'
        },
        {
          id: 'cl-b2', assessedOn: '2026-11-16', regimenDrugText: '辅助替莫唑胺 TMZ 第 4 周期前复查',
          pltVal: 142, ancVal: 2.55, altVal: 26, feverBleedFlag: 0,
          doseHoldNote: '血常规与肝功达标，医生确认如期开启第 4 周期 TMZ',
          org: '神经肿瘤内科', note: '耐受稳定'
        }
      ],
      meds: [
        { id: 'med-b1', name: '替莫唑胺胶囊（TMZ）', schedule: '每 28 天连服 5 天（150mg/m² 空腹）', since: '2026-06-25', note: '服药前 30 分钟止吐，第 21 天查血常规' },
        { id: 'med-b2', name: '地塞米松片', schedule: '1.0 mg 晨起顿服（减量中）', since: '2026-03-16', note: '严格按医嘱阶梯减量，切勿骤停' },
        { id: 'med-b3', name: '左乙拉西坦片 750mg', schedule: '早晚各 1 次（bid）', since: '2026-04-16', note: '规律防癫痫' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: '地塞米松已平稳减至 1mg/d 且无头痛反跳、空腹血糖降至 6.1 mmol/L，下阶段能否改为 0.5mg 隔日直至停药？', sourceRef: '地塞米松减量日志', selectedForExport: true, addedOn: '2026-11-19' },
        { id: 'vp-b2', itemKind: 'question', content: '辅助 TMZ 完成 6 周期后，是否转入纯观察随访？以及后续复查头颅 MRI 频率如何安排？', sourceRef: '辅助 TMZ 周期与 RANO 评估', selectedForExport: true, addedOn: '2026-11-19' }
      ],
      feelings: [
        {
          id: 'feel-b1', kind: 'cognition_stress', notedOn: '2026-11-12',
          topic: '激素减量期情绪波动与照护负担（仅自己可见）',
          body: '吃激素那几个月脸肿得不想照镜子，女儿请假陪我跑放疗和抽血特别辛苦，现在好不容易减到 1mg，希望这次血小板和片子都能顺顺利利。',
          author: '本人', private: true
        }
      ],
      reports: [
        {
          id: 'REP-B-PATH', title: '右颞顶叶神经病理与 MGMT 甲基化分子报告', kind: '神经病理与WHO分子分型',
          reportedOn: '2026-03-22', sourceState: '原件已登记',
          keyFinding: '高级别星形细胞瘤 / 胶质母细胞瘤，IDH 野生型，MGMT 启动子甲基化阳性（42%）。',
          fullText: '【病理原话摘录】右颞顶叶送检组织见高级别胶质瘤特征，IDH1/2 野生型，MGMT 启动子甲基化阳性，EGFR 扩增阳性，TERT 启动子突变。'
        },
        {
          id: 'REP-B-MRI3', title: '2026-10-28 辅助 TMZ 第 3 周期后增强 MRI 报告', kind: '脑部增强MRI与RANO2.0',
          reportedOn: '2026-10-28', sourceState: '原件已登记',
          keyFinding: 'T1 增强病灶 180 mm²（较前 285 mm² 缩小），FLAIR 水肿面积 920 mm²。',
          fullText: '【影像原话摘录】右颞顶叶术后改变，术腔边缘强化病灶范围较 2026-06-18 缩小，瘤周 FLAIR 水肿带减轻，无新发远处强化灶。'
        }
      ],
      docs: [
        { id: 'doc-b1', name: '华山医院_分子病理与MGMT报告_2026-03-22.pdf', docType: '分子病理原件', docDate: '2026-03-22', state: '已核对' },
        { id: 'doc-b2', name: '头颅增强MRI_TMZ第3周期_2026-10-28.pdf', docType: '影像报告', docDate: '2026-10-28', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '上海华山医院（模拟）', dept: '神经外科 / 神经肿瘤放化疗 MDT', contact: '每周期第 21 天于当地三甲查血常规发主诊医生核对', ver: 1 }
      ],
      savedTrials: ['NCT06640582', 'NCT07144735']
    }
  ]

  global.DEMO_DATA = {
    TODAY: '2026-11-25',
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SNAPSHOT_META: TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
