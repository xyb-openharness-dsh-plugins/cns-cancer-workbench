import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 真实持久化 CRUD：新建档案、写入治疗事件与影像/化验、删除真实档案保护演示档案', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.profiles, 2)

    const created = createSubject(db, { name: '测试随访档案', ageYears: 45, meta: 'IDH 突变星形细胞瘤术后随访' })
    assert.ok(created.profileKey.startsWith('local-'))
    assert.equal(created.isDemo, false)

    const labRes = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'FLAIR_AREA', date: '2026-11-22', value: 520, unit: 'mm²', carePhase: 'Vorasidenib靶向期', org: '神经影像科' },
    })
    assert.equal(labRes.ok, true)

    const trRes = addRecord(db, {
      kind: 'treatment',
      profileKey: created.profileKey,
      payload: { courseKind: 'vorasidenib', title: 'Vorasidenib 40mg qd 维持', startDate: '2026-11-23', regimenText: '40mg 每日一次口服', statusText: '进行中' },
    })
    assert.equal(trRes.ok, true)

    const hospRes = saveHospital(db, { profileKey: created.profileKey, name: '示例神经肿瘤医院', dept: '神经肿瘤综合门诊', contact: '3楼' })
    assert.equal(hospRes.ok, true)

    const boot = readBootstrap(db)
    const subj = boot.profiles.find((p) => p.id === created.profileKey)
    assert.ok(subj)
    assert.equal(subj.labs.length, 1)
    assert.equal(subj.labs[0].value, 520)
    assert.equal(subj.treatments.length, 1)
    assert.equal(subj.treatments[0].title, 'Vorasidenib 40mg qd 维持')
    assert.equal(subj.hospitals.length, 1)

    // 演示档案不可删除
    const denyDemo = deleteSubject(db, 'profile-a')
    assert.equal(denyDemo.deleted, null)

    // 真实档案可删除
    const delReal = deleteSubject(db, created.profileKey)
    assert.equal(delReal.deleted, created.profileKey)
  } finally {
    closeStore(db)
  }
})
