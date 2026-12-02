export const GUEST_NAME = 'میوان'

export function getDisplayName(user) {
  if (!user) return GUEST_NAME
  return (
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split('@')[0] ||
    GUEST_NAME
  )
}