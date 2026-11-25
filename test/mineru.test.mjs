import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { Workbench } from '../dsh/workbench.js'
import { parseLocalText, resolveMineruToken } from '../dsh/mineru.js'

test('MinerU 本机抽取（8 项 CNS 核心指标）、候选队列核对与重复冲突分流', () => {
  const parsed = parseLocalText('2026-11-20\nFLAIR病灶面积: 495 mm²\nT1增强面积: 180 mm²\n血小板: 142 ×10⁹/L\nALT: 34 U/L')
  assert.equal(parsed.length, 4)
  assert.equal(parsed[0].code, 'FLAIR_AREA')
  assert.equal(parsed[3].code, 'ALT')

  const dir = mkdtempSync(join(tmpdir(), 'cns-mineru-'))
  const tokenFile = join(dir, 'token')
  const wb = new Workbench({ root: dir, tokenFile })
  try {
    wb.open()
    const saved = wb.saveMineruToken({ token: 'sk-test-mineru-123456' })
    assert.equal(saved.ok, true)
    assert.equal(saved.masked, '****3456')

    const resolved = resolveMineruToken({ tokenFile, env: { MINERU_TOKEN: 'env-fallback' } })
    assert.equal(resolved.source, 'file')

    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'lab.txt', size: 120 }, { name: 'bad.exe', size: 10 }] })
    assert.equal(imp.accepted.length, 1)
    assert.equal(imp.rejected.length, 1)

    const ext = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, name: 'lab.txt', text: '2026-11-21\nFLAIR面积: 480 mm²\nALT: 32 U/L' })
    assert.equal(ext.candidates.length, 2)

    const ver = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ext.candidates.map((c) => c.candidateId) })
    assert.equal(ver.accepted.length, 2)
    assert.equal(ver.conflicts.length, 0)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
