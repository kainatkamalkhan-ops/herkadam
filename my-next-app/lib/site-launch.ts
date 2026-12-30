/**
 * Launch gate for the public site (launching-soon screen + route redirects).
 *
 * - Local `npm run dev`: off by default — you see the full site to edit.
 * - Vercel production: on by default until you set SITE_LAUNCHING_SOON=false there.
 * - Override anytime with SITE_LAUNCHING_SOON=true or false in .env.local / Vercel env.
 */
function resolveSiteLaunchingSoon(): boolean {
  const raw = process.env.SITE_LAUNCHING_SOON?.trim().toLowerCase()
  if (raw === "true") return true
  if (raw === "false") return false
  return process.env.VERCEL === "1"
}

export const SITE_LAUNCHING_SOON = resolveSiteLaunchingSoon()