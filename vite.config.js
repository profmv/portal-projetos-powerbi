import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

function copyPortalFiles() {
  return {
    name: 'copy-portal-files',
    closeBundle() {
      const output = resolve('docs')
      mkdirSync(output, { recursive: true })
      cpSync(resolve('assets'), resolve(output, 'assets'), { recursive: true })
      cpSync(resolve('templates'), resolve(output, 'templates'), { recursive: true })
      cpSync(resolve('favicon.svg'), resolve(output, 'favicon.svg'))
    },
  }
}

export default defineConfig({
  base: '/portal-projetos-powerbi/',
  plugins: [react(), copyPortalFiles()],
  build: { outDir: 'docs', emptyOutDir: true },
})
