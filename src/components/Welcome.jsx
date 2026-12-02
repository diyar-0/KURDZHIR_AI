import Sun from './Sun.jsx'
import { greeting } from '../lib/chats.js'
import { getDisplayName } from '../lib/userName.js'

export default function Welcome({ user, loading }) {
  const displayName = loading ? '...' : getDisplayName(user)

  return (
    <section className="welcome">
      <p className="welcome-brand">KURDZHIR <span>AI</span></p>
      <Sun size={460} className="welcome-sun" />
      <h1>
        {greeting()}، {displayName}
        <span>چۆن یارمەتیت بدەم؟</span>
      </h1>
      <p>پرسیارەکەت لە خانەی نووسین بنووسە.</p>
    </section>
  )
}
