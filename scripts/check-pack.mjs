import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
// The build already ran in CI; suppress lifecycle scripts where possible and
// tolerate any stray build logs by parsing from the start of the JSON array.
const raw = execFileSync('npm', ['pack', '--dry-run', '--json'], {
  cwd: root,
  encoding: 'utf8',
  env: { ...process.env, npm_config_ignore_scripts: 'true', FORCE_COLOR: '0', NO_COLOR: '1' },
})
// Build logs from `prepare` share stdout with npm's JSON, and CI adds ANSI
// color codes. Locate the JSON array by its `[\n  {` opening, not any `[`.
const output = raw.replace(/\x1b\[[0-9;]*m/g, '')
const start = output.search(/\[\s*\{/)
if (start === -1) throw new Error('npm pack --dry-run --json produced no JSON manifest')
const result = JSON.parse(output.slice(start))
const packed = new Set((result[0]?.files ?? []).map((file) => file.path))

const targets = new Set()
const add = (value) => {
  if (typeof value === 'string' && value.startsWith('./')) targets.add(value.slice(2))
}
add(pkg.main)
add(pkg.module)
add(pkg.types)
for (const value of Object.values(pkg.exports)) {
  if (typeof value === 'string') add(value)
  else if (value && typeof value === 'object') for (const target of Object.values(value)) add(target)
}

const missing = [...targets].filter((target) => !packed.has(target))
if (missing.length) {
  console.error('Export targets missing from the packed tarball:', missing)
  process.exit(1)
}

function mapFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}/${entry.name}`
    return entry.isDirectory() ? mapFiles(path) : entry.name.endsWith('.map') ? [path.slice(root.length + 1)] : []
  })
}
const maps = mapFiles(`${root}/dist`)
const unpackedMaps = maps.filter((map) => !packed.has(map))
if (!maps.length || unpackedMaps.length) {
  console.error('Sourcemaps missing from the packed tarball:', unpackedMaps.length ? unpackedMaps : 'none found')
  process.exit(1)
}
console.log(`Pack check OK: ${targets.size} export targets and ${maps.length} sourcemaps present in the tarball`)
