/* 36 号 · 疾病概要（中枢神经系统肿瘤 CNS Cancers · 小脑宝 CNSPal · NCCN #51）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '中枢神经系统肿瘤（Central Nervous System Cancers · ICD-10: C71 / C70 / C72）',
  brand: '小脑宝 CNSPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '中枢神经系统（CNS）肿瘤指原发于脑实质、脑膜、颅神经或脊髓的肿瘤谱系，临床最常见为成人弥漫性胶质瘤（包括 IDH 突变少突胶质细胞瘤、IDH 突变星形细胞瘤及 IDH 野生型胶质母细胞瘤），以及脑膜瘤、原发性中枢神经系统淋巴瘤（PCNSL）与室管膜瘤等。',
      points: [
        'WHO CNS5（2021）分子整合分型：现代神经病理不再只看镜下形态，而是将组织学与关键分子标志物整合记录——核心包括 IDH1/2 突变、1p/19q 联合缺失、MGMT 启动子甲基化、ATRX、CDKN2A/B 纯合缺失、TERT 启动子及 H3 K27M 等。',
        'RANO 2.0 影像评估与原话照录：脑部增强 MRI 需区分 T2/FLAIR 非增强病灶面积与 T1 增强病灶面积，并结合同期地塞米松剂量与 KPS 体能状态由医生综合判断；本工作台仅原话照录病理分型与影像结论，绝不自动推算分级或疗效。',
        '全程神经功能与生活质量：癫痫预防与抗癫痫药依从性、糖皮质激素（地塞米松）规律减量及血糖/消化道防护、以及语言记忆与防跌倒照护，是贯穿术后与随访全周期的重要维度。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Central Nervous System Cancers (NCCN #51)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1425',
          note: '官方入口（需注册访问原件）'
        },
        {
          org: 'World Health Organization (WHO)',
          doc: 'WHO Classification of Tumours of the Central Nervous System (5th Edition, CNS5)',
          version: '2021 分子整合分型框架',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/brain',
          note: 'NCI 成人中枢神经系统肿瘤患者科普与分类入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有影像、分子病理解读与治疗决策均归神经外科/神经肿瘤科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Central Nervous System Cancers Guidelines (#51)', '公开条目', { url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1425', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐低/高级别胶质瘤、脑膜瘤、PCNSL 分子分型、术后靶向/放化疗路径及随访重点'],
          ['RANO 2.0 工作组', 'RANO 2.0 胶质瘤影像评估更新共识', '2023–2025 国际共识', { nolink: true, text: '公开文献口径已核', note: '对齐 T2/FLAIR 与 T1 增强二维乘积面积、同期地塞米松剂量与 KPS 记录口径' }, '明确 4 组 8 项监测指标与神经影像随访记录字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '血小板降低、中性粒降低、ALT 肝酶升高、癫痫发作与激素相关高血糖不良反应对照'],
          ['ClinicalTrials.gov', 'API v2 离线快照（199 条）', '2026-11-25', { url: 'https://clinicaltrials.gov/search?cond=Glioma', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Central Nervous System Cancers Guidelines (#51)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1425',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.cancer.gov/types/brain',
        rationale: '严格按照 NCCN #51 与 NCI 公开分类，依次呈现最大安全范围手术、分子靶向（IDH 抑制剂等）、放疗与替莫唑胺/PCV 化疗、肿瘤电场治疗及对症支持，不作个体排序推荐。'
      },
      intro: '中枢神经系统肿瘤强调多学科（MDT）个体化管理：最大安全范围手术切除联合精准分子分型是起点，后续依据 WHO 分型与年龄/KPS 选择观察随访、口服靶向药、放疗联合化疗或支持治疗。',
      points: [
        '最大安全范围手术与分子分型：在保护运动、语言等脑功能区前提下明确病理与 IDH1/2、1p/19q、MGMT 甲基化状态，术后 72 小时内增强 MRI 留存基线。',
        '分子靶向与放化疗路径：IDH1/2 突变 2 级少突胶质细胞瘤或星形细胞瘤术后部分患者可与医生讨论口服 IDH1/2 抑制剂（如 Vorasidenib，需定期监测 ALT 肝酶）；高级别胶质瘤常采用同步放化疗（放疗 + 替莫唑胺 TMZ）联合辅助 TMZ（需监测血小板 PLT 与中性粒细胞 ANC）或 PCV、洛莫司汀、贝伐珠单抗及肿瘤电场治疗（TTFields）。',
        '4 组 8 项核心监测：MRI 病灶负荷（FLAIR_AREA、T1CE_AREA）、激素与体能（DEX_DOSE、KPS_SCORE）、骨髓抑制安全（PLT、ANC）及肝功能与癫痫认知（ALT、CNS_SEIZURE_COG 离散节点）。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体治疗方案、激素减量与抗癫痫用药调整需要问你的医生。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Adult Central Nervous System Tumors Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          url: 'https://www.cancer.gov/types/brain',
          secondaryUrl: 'https://www.cancer.gov/types/brain',
          note: '手术、放化疗、分子靶向与神经支持照护循证科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与长期随访照护',
      intro: '近年 CNS 肿瘤临床研究聚焦突变型 IDH1/2 抑制剂（Vorasidenib）、H3 K27M 靶向药物（ONC201/Dordaviprone）、血脑屏障穿透型靶向与抗体偶联药物、CAR-T/TIL/NK 细胞免疫疗法以及个体化肿瘤疫苗，同时重视认知保护与生活质量。',
      points: [
        '精准分子亚型分层试验：越来越多中国与国际多中心研究按 IDH1/2、MGMT 甲基化、H3 K27M、BRAF V600E 或 PCNSL 亚型精准招募，推动低毒长程靶向与免疫联合方案探索。',
        '居家安全与长期专护：规律服用抗癫痫药避免漏服熬夜、按医嘱阶梯式减量地塞米松并监测血糖、警惕持续 >5 分钟癫痫发作或突发剧烈头痛/肢体无力并及时急诊评估，是长期平稳随访的基石。',
        '本台临床试验检索采用「研究目的 / 给药方式 / 用药方案与关键入排」三要素展示，并严格执行健康人群/预防性疫苗红线排除（直接判定「硬性条件不满足」pct: 0）。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Central Nervous System Cancers / Glioma Studies Snapshot (199 Studies)',
          version: 'API v2',
          entry: true,
          url: 'https://clinicaltrials.gov/search?cond=Glioma',
          note: '公开试验检索入口，具体入组资格以研究中心现场核实为准'
        }
      ]
    }
  ]
};
