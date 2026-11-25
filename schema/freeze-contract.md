# Schema 冻结契约（小脑宝 CNSPal · 中枢神经系统肿瘤工作台）

- 冻结日期：2026-11-25
- 初始迁移文件：`schema/0001_initial.sql`
- `0001_initial.sql` SHA-256：`102e9033e5dda4f637e60eb2aa3d5cacc9e274d5e9c41006c09bb089e3d23259`

## 冻结红线
1. 严禁修改已落库的 `0001_initial.sql`；后续变更一律新增 `0002_*.sql` 迁移文件。
2. 全库 0 判读类列、0 分级/分期推算列、0 疗效/入选资格列；WHO CNS5 2021 分子整合分型与 RANO 2.0 影像结论仅存病历原话照录字段。
3. 私密字段 `is_private` 在看板摘要、复诊导出、AI 对话上下文三出口通过 `filterPublicRecords()` 强制过滤。
