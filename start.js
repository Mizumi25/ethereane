const { spawn } = require('child_process')
const path      = require('path')
const FRONT = path.join(__dirname, 'frontend')

function run(label, cmd, args, cwd, color) {
  const colors = { frontend:'\x1b[36m', backend:'\x1b[35m', queue:'\x1b[33m', reverb:'\x1b[34m' }
  const c = colors[color] || '', r = '\x1b[0m'
  const p = spawn(cmd, args, { cwd, stdio: 'pipe', env: { ...process.env, FORCE_COLOR: '1' } })
  const out = d => String(d).trim().split('\n').forEach(l => l && console.log(`${c}[${label}]${r} ${l}`))
  p.stdout?.on('data', out)
  p.stderr?.on('data', out)
  p.on('exit', code => code && code !== 0 && console.log(`${c}[${label}]${r} exited ${code}`))
  return p
}

console.log('\n  Starting ethereane...')
console.log('  Frontend: http://localhost:3001\n')

const frontend = run('frontend', 'npm',  ['run', 'dev'], FRONT, 'frontend')

const services = [ frontend].filter(Boolean)

process.on('SIGINT', () => {
  services.forEach(s => s && s.kill())
  process.exit(0)
})