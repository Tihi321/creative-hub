// node narr-only.mjs <slug> <dropAfterRegex|none>  -> <AUDIOBOOK_WORK>/<slug>/drama/attributed/ch-NN.json
// env: SCRIPTORIUM_ROOT (default ~/Scriptorium), AUDIOBOOK_WORK (default C:/ab)
import fs from 'fs'; import os from 'os'; import {stripFrontMatter} from './text.mjs'
const slug=process.argv[2]; const stop=process.argv[3]&&process.argv[3]!=='none'?new RegExp(process.argv[3]):null
const B=`${(process.env.SCRIPTORIUM_ROOT||(os.homedir()+'/Scriptorium')).replace(/\\/g,'/')}/books/${slug}`; const W=`${(process.env.AUDIOBOOK_WORK||'C:/ab').replace(/\\/g,'/')}/${slug}/drama`
const clean=t=>t.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1').replace(/(^|[\s(])_([^_]+)_(?=[\s.,;:!?)]|$)/g,'$1$2').replace(/\[\^?\d+\]/g,'').replace(/\s+([.,;:!?])/g,'$1').replace(/ {2,}/g,' ').trim()
fs.mkdirSync(`${W}/attributed`,{recursive:true})
for(const f of fs.readdirSync(`${B}/chapters`).filter(f=>/^ch-\d+\.md$/.test(f))){
  let raw=stripFrontMatter(fs.readFileSync(`${B}/chapters/${f}`,'utf8'))
  let lines=raw.split('\n'); const cut=stop?lines.findIndex(l=>stop.test(l)):-1; if(cut>=0)lines=lines.slice(0,cut)
  const segs=lines.map(l=>clean(l.trim().replace(/^#+\s*/,''))).filter(l=>l&&!/^[-*_ ]{3,}$/.test(l)).map(text=>({v:'NARR',text}))
  fs.writeFileSync(`${W}/attributed/${f.replace('.md','.json')}`,JSON.stringify({status:'single-voice',segments:segs},null,1))
  console.log(slug,f,segs.length)}
