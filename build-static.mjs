// Static site: copy the HTML pages + assets/ into dist/ (no bundler — scripts in assets/js are plain <script> files)
import { cpSync, rmSync, mkdirSync } from 'node:fs'
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const f of ['index.html', 'partner.html', 'store.html', 'contact.html']) cpSync(f, `dist/${f}`)
cpSync('assets', 'dist/assets', { recursive: true })
console.log('Static site copied to dist/')
