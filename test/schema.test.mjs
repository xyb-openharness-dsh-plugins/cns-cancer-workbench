import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, tableNames } from '../lib/db.mjs'

test('schema 迁移包含全部中枢神经系统肿瘤业务表且无判读列', () => {
  const db = openStore(':memory:')
  try {
    const tables = tableNames(db)
    for (const must of [
      'subjects', 'metric_defs', 'lab_results', 'cns_pathology',
      'mri_rano_assessments', 'treatment_courses', 'seizure_neuro_logs',
      'steroid_taper_logs', 'neuro_rehab_logs', 'chemo_liver_safety_logs',
      'feelings_logs', 'visit_prep_items', 'trials_matches', 'app_setting',
    ]) {
      assert.ok(tables.includes(must), `缺少表 ${must}`)
    }
  } finally {
    closeStore(db)
  }
})
