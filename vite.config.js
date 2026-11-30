import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, createReadStream, mkdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const root = import.meta.dirname
const base = '/portal-projetos-powerbi/'
const kits = ['espelho-da-cidade', 'sala-situacao-fiscal']
const pages = ['index.html', ...kits.map(kit => `projetos/${kit}/index.html`)]
// Publish only files meant for students. Instructor material stays outside the build.
const downloads = kits.flatMap(kit => {
  const zip = `base-v1-${kit}.zip`
  const destination = `projetos/${kit}/downloads`
  return [
    { from: `artifacts/fase-2/saidas/${zip}`, to: `${destination}/${zip}`, mime: 'application/zip' },
    { from: `artifacts/fase-3/${kit}/roteiro-aluno.md`, to: `${destination}/roteiro-aluno.md`, mime: 'text/markdown; charset=utf-8' },
  ]
})

function copyPortalFiles() {
  return {
    name: 'copy-portal-files',
    configureServer(server) {
      const byPath = new Map(downloads.map(file => [`${base}${file.to}`, file]))
      server.middlewares.use((request, response, next) => {
        const file = byPath.get(request.url?.split('?')[0])
        if (!file || !['GET', 'HEAD'].includes(request.method)) return next()
        const source = resolve(root, file.from)
        const info = statSync(source, { throwIfNoEntry: false })
        if (!info?.isFile()) return next()
        response.setHeader('Content-Type', file.mime)
        response.setHeader('Content-Length', info.size)
        if (request.method === 'HEAD') return response.end()
        createReadStream(source).on('error', next).pipe(response)
      })
    },
    writeBundle({ dir }) {
      const output = resolve(root, dir)
      mkdirSync(output, { recursive: true })
      cpSync(resolve(root, 'assets'), resolve(output, 'assets'), { recursive: true })
      cpSync(resolve(root, 'templates'), resolve(output, 'templates'), { recursive: true })
      cpSync(resolve(root, 'favicon.svg'), resolve(output, 'favicon.svg'))
      for (const file of downloads) {
        const target = resolve(output, file.to)
        mkdirSync(dirname(target), { recursive: true })
        cpSync(resolve(root, file.from), target)
      }
    },
  }
}

export default defineConfig({
  base,
  appType: 'mpa',
  plugins: [react(), copyPortalFiles()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rolldownOptions: { input: pages.map(page => resolve(root, page)) },
  },
})
