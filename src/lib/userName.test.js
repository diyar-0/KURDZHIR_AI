import test from 'node:test'
import assert from 'node:assert/strict'
import { getDisplayName, GUEST_NAME } from './userName.js'

test('unauthenticated users get the guest label', () => {
  assert.equal(getDisplayName(null), GUEST_NAME)
})

test('Google full name metadata is preferred', () => {
  assert.equal(
    getDisplayName({
      user_metadata: { full_name: 'Sample User', name: 'Another Name' },
      email: 'sample@example.com',
    }),
    'Sample User',
  )
})

test('given and family names are used when full name fields are absent', () => {
  assert.equal(
    getDisplayName({
      user_metadata: { given_name: 'Sample', family_name: 'User' },
      email: 'sample@example.com',
    }),
    'Sample User',
  )
})

test('email prefix is the final fallback for a signed-in user', () => {
  assert.equal(getDisplayName({ email: 'sample@example.com' }), 'sample')
})
