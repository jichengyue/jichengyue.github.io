const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')

const root = path.join(__dirname, '..')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
}

const server = http.createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  try {
    const url = new URL(request.url, 'http://localhost')
    const pathname = path.posix.normalize(decodeURIComponent(url.pathname).replace(/\\/g, '/'))
    const file = pathname === '/' ? '/index.html' : pathname
    const isStaticAsset = file.startsWith('/static/') && !file.split('/').some(part => part.startsWith('.'))
    if (file !== '/index.html' && !isStaticAsset) {
      response.writeHead(404).end()
      return
    }
    const localPath = path.join(root, file)
    if (await fs.realpath(localPath) !== localPath) {
      response.writeHead(404).end()
      return
    }
    const body = await fs.readFile(localPath)
    response.writeHead(200, {
      'Content-Type': types[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    })
    response.end(request.method === 'HEAD' ? undefined : body)
  } catch (error) {
    const status = error instanceof URIError ? 400 : 404
    response.writeHead(status).end()
  }
})

server.listen(Number(process.env.PORT || 8080), '127.0.0.1', () => {
  console.log('Local: http://127.0.0.1:' + server.address().port)
})
