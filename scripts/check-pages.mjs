import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const root=resolve('dist')
const html=await readFile(resolve(root,'index.html'),'utf8')
const manifest=JSON.parse(await readFile(resolve(root,'manifest.webmanifest'),'utf8'))
const worker=await readFile(resolve(root,'sw.js'),'utf8')
assert.equal(manifest.start_url,'./')
assert.equal(manifest.scope,'./')
assert.equal(manifest.display,'standalone')
assert.ok(worker.includes('registration.unregister()'))
assert.ok(!worker.includes("addEventListener('fetch'"))
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const path=match[1]
 assert.ok(path.startsWith('./'),'Non-relative asset: '+path)
 await access(resolve(root,path))
}
for(const icon of manifest.icons)await access(resolve(root,icon.src))
await access(resolve(root,'icons/apple-touch-icon.png'))
console.log('Web Lite build verified: static assets and manifest; migration-only worker')
