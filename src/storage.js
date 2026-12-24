const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}
function json(value,status=200){return Response.json(value,{headers,status})}
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(!url.pathname.startsWith('/api/'))return new Response(html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
 const id=req.headers.get('oai-authenticated-user-id')
 const method=req.method,route=url.pathname.slice(5)
 if(req.headers.get('X-Board')!=='2027'||(method!=='GET'&&req.headers.get('Origin')!==url.origin))return json({},403)
 const store=env.BUCKET,user='private/'+encodeURIComponent(id||'')+'/'
 const match=route.match(/^(copy|view)\/([0-9a-f-]{36})$/)
 if(match&&match[1]==='view'&&method==='GET'){
  const entry=await store.get('links/'+match[2]);if(!entry)return json({},404)
  return new Response(entry.body,{headers:{...headers,'Content-Type':'application/json'}})
 }
 if(!id)return route==='account'?json({signed:false}):json({},401)
 if(route==='latest'&&(method==='GET'||method==='POST')){
  const db=env.DB
  await db.prepare('CREATE TABLE IF NOT EXISTS saved_boards (owner TEXT PRIMARY KEY, revision TEXT NOT NULL, saved_at TEXT NOT NULL, board_text TEXT NOT NULL)').run()
  const prev=await db.prepare('SELECT revision FROM saved_boards WHERE owner=?').bind(id).first()
  if(method==='GET'){
   if(!prev)return json({revision:null})
   const entry=await store.get(user+prev.revision)
   if(!entry)return json({},503)
   return new Response(entry.body,{headers:{...headers,'Content-Type':'application/json'}})
  }
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({},415)
  if(Number(req.headers.get('Content-Length'))>20971520)return json({},413)
  const raw=await req.text()
  if(raw.length>20971520)return json({},413)
  let data;try{data=JSON.parse(raw)}catch{return json({},400)}
  if(!Array.isArray(data?.items)||data.items.length!==18)return json({},400)
  if((data.revision||null)!==(prev?.revision||null))return json({},409)
  const revision=crypto.randomUUID(),savedAt=new Date().toISOString()
  const text=JSON.stringify(data,(k,v)=>['pic','memory','pins','portrait','layout','hide','id','revision'].includes(k)?undefined:v)
  if(text.length>150000)return json({},413)
  await store.put(user+revision,JSON.stringify({...data,revision}),{customMetadata:{label:encodeURIComponent(String(data.name).slice(0,40)+' · saved board'),shared:'0'}})
  const result=prev?await db.prepare('UPDATE saved_boards SET revision=?,saved_at=?,board_text=? WHERE owner=? AND revision=?').bind(revision,savedAt,text,id,prev.revision).run():
   await db.prepare('INSERT OR IGNORE INTO saved_boards (revision,saved_at,board_text,owner) VALUES(?,?,?,?)').bind(revision,savedAt,text,id).run()
  if(!result.meta.changes)return json({},409)
  return json({revision,savedAt})
 }
 if(route==='account'&&method==='GET'){
  const rows=[];let cursor
  do{const page=await store.list({prefix:user,include:['customMetadata'],cursor})
   for(const o of page.objects)rows.push({key:o.key.slice(user.length),name:decodeURIComponent(o.customMetadata?.label||'Board'),time:o.uploaded,shared:o.customMetadata?.shared==='1'})
   cursor=page.truncated?page.cursor:undefined
  }while(cursor)
  return json({signed:true,rows:rows.sort((a,b)=>b.time-a.time)})
 }
 if((route==='save'||route==='share')&&method==='POST'){
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({},415)
  if(Number(req.headers.get('Content-Length'))>20971520)return json({},413)
  let raw=await req.text()
  if(raw.length>20971520)return json({},413)
  let data;try{data=JSON.parse(raw)}catch{return json({},400)}
  if(!Array.isArray(data?.items)||data.items.length!==18)return json({},400)
  const key=crypto.randomUUID(),shared=route==='share'
  const metadata={customMetadata:{label:encodeURIComponent(String(data.name).slice(0,40)),shared:shared?'1':'0'}}
  await store.put(user+key,shared?'{}':raw,metadata)
  if(shared)await store.put('links/'+key,raw)
  return json({key})
 }
 if(match&&match[1]==='copy'){
  const key=match[2],entry=await store.get(user+key)
  if(!entry)return json({},404)
  if(method==='DELETE'){
   if(env.DB)await env.DB.prepare('DELETE FROM saved_boards WHERE owner=? AND revision=?').bind(id,key).run()
   if(entry.customMetadata.shared==='1')await store.delete('links/'+key)
   await store.delete(user+key);return json({ok:true})
  }
  if(method==='GET')return new Response(entry.body,{headers:{...headers,'Content-Type':'application/json'}})
 }
 return json({},404)
}}
