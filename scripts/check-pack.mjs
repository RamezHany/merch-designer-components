import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
// The build already ran in CI; suppress lifecycle scripts where possible and
// tolerate any stray build logs by parsing from the start of the JSON array.
const output = execFileSync('npm', ['pack', '--dry-run', '--json'], {
  cwd: root,
  encoding: 'utf8',
  env: { ...process.env, npm_config_ignore_scripts: 'true' },
})
const result = JSON.parse(output.slice(output.indexOf('[')))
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
console.log(`Pack check OK: ${targets.size} export targets present in the tarball`)
