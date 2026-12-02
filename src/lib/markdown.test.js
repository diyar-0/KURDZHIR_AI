import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseInline } from './markdown.js'

test('markdown links accept safe HTTP URLs', () => {
  assert.deepEqual(
    parseInline('Read [this source](https://example.com/page).'),
    [
      { t: 'text', v: 'Read ' },
      { t: 'link', v: 'this source', href: 'https://example.com/page' },
      { t: 'text', v: '.' },
    ],
  )
})

test('unsafe URL schemes remain plain text', () => {
  const parts = parseInline('[unsafe](javascript:alert(1))')

  assert.ok(parts.every((part) => part.t !== 'link'))
  assert.equal(parts.map((part) => part.v).join(''), '[unsafe](javascript:alert(1))')
})
