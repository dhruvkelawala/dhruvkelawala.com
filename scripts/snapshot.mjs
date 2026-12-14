import { writeFile } from 'node:fs/promises'

const date = time => new Date(time).toISOString().slice(0, 10)
const until = date(Date.now())
const from = date(Date.parse(until) - 91 * 86400000)

async function count(repo) {
  const params = new URLSearchParams({
    since: from + 'T00:00:00Z',
    until: until + 'T00:00:00Z',
    per_page: '1',
  })
  const response = await fetch(`https://api.github.com/repos/dhruvkelawala/${repo}/commits?${params}`)
  if (!response.ok) throw new Error(`${repo}: GitHub returned ${response.status}`)
  const last = response.headers.get('link')?.match(/<([^>]+)>; rel="last"/)
  const n = last ? Number(new URL(last[1]).searchParams.get('page')) : (await response.json()).length
  if (!Number.isSafeInteger(n) || n < 0) throw new Error('Invalid count for ' + repo)
  return [repo, n]
}

// Write only after all three public queries succeed. Ordinary builds work offline.
const commits = Object.fromEntries(await Promise.all(['skills', 'ghoops', 'sumocode'].map(count)))
const snapshot = { from, until, commits }
await writeFile(new URL('../src/garden/snapshot.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n')
console.log(snapshot)
