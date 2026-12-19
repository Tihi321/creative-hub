// minimal MCP streamable-http client for VibeTTS
const URL=(process.env.VIBETTS_URL||'http://127.0.0.1:7723')+'/mcp'; let sid=null, id=0
async function rpc(method,params,notif){
  const body={jsonrpc:'2.0',method,params}; if(!notif)body.id=++id
  const h={'content-type':'application/json',accept:'application/json, text/event-stream'}; if(sid)h['mcp-session-id']=sid
  const r=await fetch(URL,{method:'POST',headers:h,body:JSON.stringify(body)})
  if(r.headers.get('mcp-session-id'))sid=r.headers.get('mcp-session-id')
  const t=await r.text(); if(notif)return null
  const m=t.match(/^data: (.*)$/m); return JSON.parse(m?m[1]:t)
}
export async function init(){const r=await rpc('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'ab',version:'1'}});await rpc('notifications/initialized',{},true);return r}
export const call=(name,args)=>rpc('tools/call',{name,arguments:args})
if(process.argv[2]==='test'){console.log(JSON.stringify(await init()).slice(0,300));console.log(JSON.stringify(await call('synthesize_batch',{items:[{text:'Test.',output:process.argv[3]||'vibetts-test.mp3',voice:'bm_lewis'}],overwrite:true})).slice(0,400))}
