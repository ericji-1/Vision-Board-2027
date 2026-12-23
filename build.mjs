import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('.', import.meta.url))
const read = name => readFileSync(join(root,'src',name),'utf8')
const embed = text => text.replace(/\{\{([\w.-]+)\}\}/g, (_,name) =>
  readFileSync(join(root,'assets',name)).toString('base64'))
const out = join(root, 'dist')
mkdirSync(out,{recursive:true})
const js = embed(read('board.js'))
const html = read('page.html')
  .replace('{{css}}', () => embed(read('styles.css')))
  .replace('{{js}}', () => js)
writeFileSync(join(out,'index.html'),html)
writeFileSync(join(out,'worker.mjs'),'const html='+JSON.stringify(html)+';\n'+read('storage.js'))
console.log('Built dist/index.html and dist/worker.mjs')
