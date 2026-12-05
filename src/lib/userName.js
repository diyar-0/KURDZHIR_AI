export const GUEST_NAME = 'میوان'

export function getDisplayName(user) {
  if (!user) return GUEST_NAME

  const metadata = user.user_metadata ?? {}
  const nameFromParts = [metadata.given_name, metadata.family_name]
    .filter((name) => typeof name === 'string' && name.trim())
    .join(' ')

  return (
    [metadata.full_name, metadata.name, nameFromParts]
      .find((name) => typeof name === 'string' && name.trim()) ||
    user.email?.split('@')[0] ||
    GUEST_NAME
  )
}