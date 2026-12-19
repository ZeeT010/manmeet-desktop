// Prints the site's own resume page to public/Manmeet-Singh-Resume.pdf,
// so the PDF always matches src/data/content.ts. Needs Chrome or Edge.
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createServer } from 'vite'

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]
const browser = candidates.find((p) => p && existsSync(p))
if (!browser) throw new Error('Chrome or Edge not found. Set CHROME_PATH to its location.')

const out = resolve('public/Manmeet-Singh-Resume.pdf')
const userData = mkdtempSync(join(tmpdir(), 'resume-'))
const server = await createServer({ server: { port: 5199 }, logLevel: 'error' })
await server.listen()
const url = `${server.resolvedUrls.local[0]}?print`

// Chrome must not block this process, because the page is served from it.
const code = await new Promise((done) => {
  spawn(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${userData}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=8000',
      `--print-to-pdf=${out}`,
      url,
    ],
    { stdio: 'ignore' },
  ).on('exit', done)
})
await server.close()
rmSync(userData, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
if (code !== 0) throw new Error(`The browser exited with code ${code}`)
console.log(`Saved ${out} (${Math.round(statSync(out).size / 1024)} KB)`)
process.exit(0)