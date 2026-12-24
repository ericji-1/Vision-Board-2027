import { strict as assert } from 'node:assert'
import worker from '../dist/worker.mjs'
const files = new Map()
const BUCKET = {
  async put(key,body,{customMetadata}={}){files.set(key,{key,body,customMetadata,uploaded:new Date()})},
  async get(key){return files.get(key)}, async delete(key){files.delete(key)},
  async list({prefix}){return {objects:[...files.values()].filter(x=>x.key.startsWith(prefix))}}
}
const origin = 'https://board.test'
const board = {name:'Personal copy',items:Array(18).fill(null)}
function send(path,user,method='GET',value,from=origin) {
  const headers={'Content-Type':'application/json','X-Board':'2027',Origin:from}
  if(user) headers['oai-authenticated-user-id']=user
  return worker.fetch(new Request(origin+'/api/'+path,{method,headers,body:JSON.stringify(value)}),{BUCKET})
}
assert.equal((await send('account').then(r=>r.json())).signed,false)
assert.equal((await send('save',null,'POST',board)).status,401)
assert.equal((await send('save','a','POST',board,'https://other.test')).status,403)
assert.equal((await send('save','a','POST',{})).status,400)
const first = await send('save','a','POST',board).then(r=>r.json())
assert.equal((await send('copy/'+first.key,'b')).status,404)
assert.equal((await send('copy/'+first.key,'b','DELETE')).status,404)
assert.deepEqual(await send('copy/'+first.key,'a').then(r=>r.json()),board)
assert.equal((await send('view/'+first.key,'a')).status,404)
const share = await send('share','a','POST',board).then(r=>r.json())
assert.deepEqual(await send('view/'+share.key,'b').then(r=>r.json()),board)
assert.equal((await send('copy/'+share.key,'b','DELETE')).status,404)
assert.equal((await send('account','a').then(r=>r.json())).rows.length,2)
assert.equal((await send('account','b').then(r=>r.json())).rows.length,0)
assert.equal((await send('copy/'+share.key,'a','DELETE')).status,200)
assert.equal((await send('view/'+share.key,'a')).status,404)
assert.equal((await send('copy/'+first.key,'a','DELETE')).status,200)
assert.equal(files.size,0)
console.log('All storage checks passed')

const { DatabaseSync } = await import('node:sqlite')
const db = new DatabaseSync(':memory:')
const DB={prepare(sql){const stmt=db.prepare(sql);let args=[]
 return {bind(...values){args=values;return this},run(){return {meta:stmt.run(...args)}},first(){return stmt.get(...args)}}}}
function latest(id,data){
 return worker.fetch(new Request(origin+'/api/latest',{method:data?'POST':'GET',headers:{'X-Board':'2027','Content-Type':'application/json',Origin:origin,'oai-authenticated-user-id':id},body:JSON.stringify(data)}),{DB,BUCKET})
}
assert.equal((await latest('a').then(r=>r.json())).revision,null)
const a=await latest('a',{...board,pins:['image'],pinNotes:{18:'test'}}).then(r=>r.json())
assert.ok(a.revision)
assert.equal((await latest('a',board)).status,409)
assert.equal((await latest('b').then(r=>r.json())).revision,null)
assert.equal((await latest('a').then(r=>r.json())).pinNotes[18],'test')
assert.equal(JSON.parse(db.prepare('SELECT board_text FROM saved_boards').get().board_text).pins,undefined)
assert.equal((await latest('a',{...board,revision:a.revision})).status,200)
console.log('Private revision tests passed')
