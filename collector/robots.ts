/**
 * Minimal robots.txt evaluation (RFC 9309): picks the group matching our user agent
 * (falling back to "*"), then applies the longest matching Allow/Disallow rule.
 */
interface Rule {
  allow: boolean
  pattern: string
}

function parseGroups(robotsTxt: string): Map<string, Rule[]> {
  const groups = new Map<string, Rule[]>()
  let agents: string[] = []
  let lastWasAgent = false
  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim()
    const match = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line)
    if (!match) continue
    const field = match[1].toLowerCase()
    const value = match[2].trim()
    if (field === 'user-agent') {
      if (!lastWasAgent) agents = []
      agents.push(value.toLowerCase())
      for (const a of agents) if (!groups.has(a)) groups.set(a, [])
      lastWasAgent = true
    } else {
      lastWasAgent = false
      if ((field === 'allow' || field === 'disallow') && value) {
        for (const a of agents) groups.get(a)!.push({ allow: field === 'allow', pattern: value })
      }
    }
  }
  return groups
}

function toRegExp(pattern: string): RegExp {
  const anchoredEnd = pattern.endsWith('$')
  const body = (anchoredEnd ? pattern.slice(0, -1) : pattern)
    .split('*')
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*')
  // Patterns not starting with "/" or "*" are treated as path prefixes.
  const prefix = body.startsWith('/') || body.startsWith('.*') ? '' : '/'
  return new RegExp(`^${prefix}${body}${anchoredEnd ? '$' : ''}`)
}

export function isAllowedByRobots(robotsTxt: string, userAgentToken: string, path: string): boolean {
  const groups = parseGroups(robotsTxt)
  const rules = groups.get(userAgentToken.toLowerCase()) ?? groups.get('*') ?? []
  let best: Rule | null = null
  for (const rule of rules) {
    if (!toRegExp(rule.pattern).test(path)) continue
    if (!best || rule.pattern.length > best.pattern.length || (rule.pattern.length === best.pattern.length && rule.allow)) {
      best = rule
    }
  }
  return best ? best.allow : true
}
