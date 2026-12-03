import type { AnchorHTMLAttributes } from 'react'

/**
 * An anchor that opens http(s) links in a new tab. `mailto:` and other
 * schemes are left alone, since a new tab would just be left blank.
 */
export function ExternalLink({
  href,
  rel,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const opensTab = href !== undefined && /^https?:/i.test(href)
  return (
    <a
      href={href}
      {...(opensTab && { target: '_blank' })}
      rel={[rel, opensTab && 'noreferrer'].filter(Boolean).join(' ') || undefined}
      {...props}
    />
  )
}
