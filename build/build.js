const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const output = path.join(root, 'dist')
fs.mkdirSync(output, { recursive: true })
fs.copyFileSync(path.join(root, 'index.html'), path.join(output, 'index.html'))

const assets = path.join(output, 'static')
fs.rmSync(assets, { recursive: true, force: true })
fs.cpSync(path.join(root, 'static'), assets, {
  recursive: true,
  filter: file => !path.basename(file).startsWith('.')
})
console.log('博客已生成到 dist/。')
