import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeApiBase, validateApiBase, buildApiUrl, guardStartupApiBase, detectForm } from '../lib/api-base.js'

test('apiBase 契约：双形态路径拼接与非法前缀拦截', () => {
  assert.equal(normalizeApiBase(''), '')
  assert.equal(normalizeApiBase('/api/cns-cancer/'), '/api/cns-cancer')
  assert.equal(validateApiBase('/api/cns-cancer').ok, true)
  assert.equal(validateApiBase('/api/cns-cancer/api').ok, false)
  assert.equal(validateApiBase('https://example.com').ok, false)
  assert.equal(buildApiUrl('/api/cns-cancer', '/api/bootstrap'), '/api/cns-cancer/api/bootstrap')
  assert.equal(detectForm(''), 'standalone')
  assert.equal(detectForm('/api/cns-cancer'), 'hosted')
  assert.equal(guardStartupApiBase('/api/cns-cancer').ok, true)
  assert.equal(guardStartupApiBase('/api').ok, false)
})
