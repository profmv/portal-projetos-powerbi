/**
 * Render the "Projeto final" context slide of each kit as a 1920x1080 PNG.
 *
 * Objective: export the 16:9 slide component (src/kits/main.jsx, ?slide=1 render mode)
 *            to assets/slides/<slug>-projeto-final-1920x1080.png, which the kit pages offer as a download.
 * Usage:     node tools/render_slides.mjs [--url http://localhost:5173] [--port 5199] [--kit <slug>]
 *            Without --url the script starts `npx vite` on --port (default 5199) and stops it afterwards.
 *            Without --kit both kits are rendered. Playwright must be resolvable (preinstalled in the cloud image).
 * Outputs:   assets/slides/espelho-da-cidade-projeto-final-1920x1080.png
 *            assets/slides/sala-situacao-fiscal-projeto-final-1920x1080.png
 * Notes:     The PNG uses the fonts installed on the rendering machine (Inter and a serif fallback for Georgia).
 */
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = '/portal-projetos-powerbi/'
const allKits = ['espelho-da-cidade', 'sala-situacao-fiscal']

const args = process.argv.slice(2)
const option = name => { const index = args.indexOf(`--${name}`); return index >= 0 ? args[index + 1] : undefined }
const kits = option('kit') ? [option('kit')] : allKits
const port = Number(option('port') || 5199)
let origin = option('url')

async function waitFor(url, attempts = 60) {
  for (let i = 0; i < attempts; i += 1) {
    try { if ((await fetch(url)).ok) return } catch { /* server not ready yet */ }
    await new Promise(done => setTimeout(done, 500))
  }
  throw new Error(`Server did not answer at ${url}`)
}

let server
if (!origin) {
  origin = `http://localhost:${port}`
  server = spawn('npx', ['vite', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' })
}

try {
  await waitFor(`${origin}${base}projetos/${kits[0]}/index.html`)
  const { chromium } = require('playwright')
  const browser = await chromium.launch()
  mkdirSync(resolve(root, 'assets/slides'), { recursive: true })
  for (const kit of kits) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
    const errors = []
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${origin}${base}projetos/${kit}/index.html?slide=1`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const frame = page.locator('[data-slide-frame]')
    await frame.waitFor()
    const target = resolve(root, `assets/slides/${kit}-projeto-final-1920x1080.png`)
    await frame.screenshot({ path: target })
    if (errors.length) throw new Error(`Console errors while rendering ${kit}: ${errors.join(' | ')}`)
    console.log(`[OK] ${target}`)
    await page.close()
  }
  await browser.close()
} finally {
  server?.kill()
}
