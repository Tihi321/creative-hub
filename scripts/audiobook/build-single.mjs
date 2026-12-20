// node build-single.mjs <slug> plan | render [chs] | join
// Single-voice audiobook builder. Work dir: AUDIOBOOK_WORK (default C:/ab), config at <work>/<slug>/drama/config.mjs
// (copy config.example.mjs). Books: SCRIPTORIUM_ROOT (default ~/Scriptorium). VibeTTS: VIBETTS_URL.
// config.gamebook=true keeps the gamebook extras (intro line on track 0, "The end." closing); default false = plain fable.
// config.introLine: with gamebook, a string replaces the title track's second line, false drops it; default keeps the standard line.
// config.endLine='beforeNotes' with config.notesStart (regex) puts "The end." before back-matter notes (crisis note) instead of at the chapter end; default 'afterNotes'.
import fs from 'fs'; import os from 'os'; import path from 'path'; import {fileURLToPath,pathToFileURL} from 'url'; import {spawnSync} from 'child_process'; import {init,call} from './mcp.mjs'; import {stripFrontMatter,looksLikeFrontMatter} from './text.mjs'
const slugArg=process.argv[2]; const cmd=process.argv[3]; const rest=process.argv.slice(4)
const ROOT=(process.env.SCRIPTORIUM_ROOT||(os.homedir()+'/Scriptorium')).replace(/\\/g,'/'); const WORK=(process.env.AUDIOBOOK_WORK||'C:/ab').replace(/\\/g,'/')
const here=`${WORK}/${slugArg}/drama`; const cfg=(await import(pathToFileURL(`${here}/config.mjs`).href)).default
const {slug,title,byline,V,key:KEY,narrSpeed}=cfg
const B=`${ROOT}/books/${slug}`; const W=here; const OUT=`${B}/out/audio`
const KEYL=Object.fromEntries(Object.entries(KEY).map(([k,v])=>[k.toLowerCase(),v])); const key=s=>KEY[s]||KEYL[String(s).toLowerCase()]
const ol=fs.readFileSync(`${B}/outline.md`,'utf8'); const choices={}; const chapNums=[]
{let cur=null,txt=null;for(const l of ol.split('\n')){if(/^---/.test(l)&&cur)break; let m=l.match(/^  - n: (\d+)/);if(m){cur=+m[1];chapNums.push(cur);choices[cur]=[];continue}
 m=l.match(/^      - text: (.*)$/);if(m){txt=m[1].replace(/^["']|["']$/g,'');continue}
 m=l.match(/^        to: (\d+)/);if(m&&cur){choices[cur].push({text:txt,to:+m[1]})}}}
const clean=t=>t.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1').replace(/(^|[\s(])_([^_]+)_(?=[\s.,;:!?)]|$)/g,'$1$2').replace(/\[\^?\d+\]/g,'').trim()
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1)
const unattributed=[]; const problems=[]; const frontMatter=[]
function chapter(n){
  const nn=String(n).padStart(2,'0'); const raw=stripFrontMatter(fs.readFileSync(`${B}/chapters/ch-${nn}.md`,'utf8'))
  const segs=[]; const push=(v,text,pre)=>{ if(!text)return; const l=segs[segs.length-1]
    if(v==='NARR'&&l&&l.v==='NARR'&&!pre&&!l.post){l.text+='\n\n'+text}else segs.push({v,text,pre:pre||0})}
  const af=`${W}/attributed/ch-${nn}.json`; const att=fs.existsSync(af)?JSON.parse(fs.readFileSync(af,'utf8')).segments:null
  if(att&&att.length&&looksLikeFrontMatter(att[0].text))frontMatter.push(`ch${nn} attributed/ch-${nn}.json starts with front matter ("${att[0].text.slice(0,30)}"); re-run narr-only.mjs`)
  // endLine:'beforeNotes' (+ notesStart): "The end." goes before the first segment matching notesStart (back-matter such as a crisis note), then the notes follow after a 1.5 s pause. Default 'afterNotes' = end of the chapter.
  const endBefore=cfg.endLine==='beforeNotes'&&cfg.notesStart&&att&&cfg.gamebook&&!choices[n].length&&(Object.values(choices).some(a=>a.length)||n===Math.max(...chapNums))
  const notesRe=endBefore?new RegExp(cfg.notesStart):null; let endPlaced=!!(endBefore&&att.some(x=>x.text==='The end.')); if(endBefore&&!endPlaced&&!att.some(x=>notesRe.test(clean(x.text))))problems.push(`ch${nn} notesStart not found, "The end." stays at the end`)
  if(att){for(const x of att){const t=clean(x.text); let pre=cfg.endLine==='beforeNotes'?x.pre:undefined; if(endBefore&&!endPlaced&&notesRe.test(t)){segs.push({v:'NARR',text:'The end.',pre:1.5});endPlaced=true;pre=1.5}; if(x.v==='NARR'){push('NARR',t,pre);continue}; const k=key(x.v); if(!k){unattributed.push(`ch${nn} attributed ${x.v}: ${t.slice(0,60)}`);push('NARR',t);continue}; segs.push({v:k,text:t,pre:0})}}
  let inChoices=false
  for(let line of att?[]:raw.split('\n')){ line=line.trim(); if(!line)continue
    if(/^CHOICES:/.test(line)){inChoices=true;continue}
    if(inChoices&&/^-\s/.test(line))continue; inChoices=false
    if(/^[-*_ ]{3,}$/.test(line))continue
    if(/^(AMBIENCE|ON SCREEN|SFX|INSERT|CG):/.test(line)||/^END CG\s*$/.test(line))continue
    let m=line.match(/^SCENE:\s*(.*?),\s*(.*?)\.?$/i)
    if(m){segs.push({v:'NARR',text:`${m[1]}. ${m[2].charAt(0).toUpperCase()+m[2].slice(1)}.`,pre:segs.length?1.5:0,post:1.5,scene:true});continue}
    if(/^SCENE:/.test(line)){m=line.match(/^SCENE:\s*(.*)$/);segs.push({v:'NARR',text:m[1].replace(/\.?$/,'.'),pre:segs.length?1.5:0,post:1.5,scene:true});problems.push(`ch${nn} SCENE without time: ${line}`);continue}
    m=line.match(/^([A-Z][A-Z .'-]+?)(?:\s*\(([^)]*)\))?:\s*(.+)$/)
    if(m){const k=key(m[1].trim()); if(!k){unattributed.push(`ch${nn} label ${m[1]}: ${m[3].slice(0,60)}`);push('NARR',clean(m[3]));continue}
      segs.push({v:k,text:clean(m[3]),pre:0});continue}
    push('NARR',clean(line))}
  const c=choices[n]; const anyC=Object.values(choices).some(a=>a.length); const last=n===Math.max(...chapNums)
  if(c.length){ for(const x of c){ if(!chapNums.includes(x.to)||!fs.existsSync(`${B}/chapters/ch-${String(x.to).padStart(2,'0')}.md`))problems.push(`ch${nn} choice -> ${x.to} missing`)}
    segs.push({v:'NARR',text:c.map(x=>`If you choose to ${lc(x.text)}, play track ${x.to}.`).join(' '),pre:1.5})}
  else if(cfg.gamebook&&(anyC||last)&&!(endBefore&&endPlaced))segs.push({v:'NARR',text:'The end.',pre:1.5})
  return segs.map((s,i)=>({...s,i,file:`${W}/ch${nn}/s${String(i).padStart(3,'0')}.wav`}))
}
const all={}; for(const n of chapNums)all[n]=chapter(n)
all[0]=[{v:'NARR',text:`${title}, by ${byline}.`,pre:0,i:0,file:`${W}/ch00/s000.wav`},...(cfg.gamebook&&cfg.introLine!==false?[{v:'NARR',text:typeof cfg.introLine==='string'?cfg.introLine:`${Object.values(choices).some(a=>a.length)?'When a chapter ends with a choice, play the track it names.':'Play the tracks in order.'}`,pre:0.4,i:1,file:`${W}/ch00/s001.wav`}]:[])]
const speed=v=>narrSpeed
problems.push(...frontMatter)
if(frontMatter.length&&cmd!=='plan'){console.log('FRONT MATTER',frontMatter);process.exit(1)}
if(cmd==='plan'){fs.writeFileSync(`${W}/segs.json`,JSON.stringify(all,null,1));for(const n in all){const w=all[n].reduce((a,s)=>a+s.text.split(/\s+/).length,0);const by={};all[n].forEach(s=>by[s.v]=(by[s.v]||0)+1);console.log(n,all[n].length,w,JSON.stringify(by))}
  console.log('UNATTRIBUTED',unattributed,'PROBLEMS',problems);console.log(JSON.stringify(choices))}
if(cmd==='render'){await init(); const chs=rest.length?rest.map(Number):Object.keys(all).map(Number).sort((a,b)=>a-b)
  for(const n of chs){fs.mkdirSync(`${W}/ch${String(n).padStart(2,'0')}`,{recursive:true})
    const segs=all[n]; for(let i=0;i<segs.length;i+=30){const items=segs.slice(i,i+30).map(s=>({text:s.text,output:s.file,voice:V[s.v],speed:speed(s.v)}))
      const r=await call('synthesize_batch',{items,overwrite:true}); const t=JSON.stringify(r); if(!r.result||r.result.isError||/"failed_count":[1-9]/.test(t)){console.log('FAIL',n,i,t.slice(0,2000));process.exit(1)}}
    console.log('rendered',n,segs.length)}}
if(cmd==='join'){fs.mkdirSync(OUT,{recursive:true})
  const sil=(d)=>{const f=`${W}/sil${d}.wav`;if(!fs.existsSync(f))spawnSync('ffmpeg',['-y','-v','error','-f','lavfi','-t',String(d),'-i','anullsrc=r=44100:cl=mono','-c:a','pcm_s16le',f]);return f}
  const dur=f=>parseFloat(spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f],{encoding:'utf8'}).stdout)
  const names=[]; const res=[]
  for(const n of Object.keys(all).map(Number).sort((a,b)=>a-b)){const nn=String(n).padStart(2,'0'); const segs=all[n]; const lines=[]
    segs.forEach((s,i)=>{ if(!fs.existsSync(s.file))throw new Error('missing '+s.file)
      const prev=segs[i-1]; let gap=0; if(i>0)gap=Math.max(s.pre||0,prev.post||0,0.4)
      if(gap){lines.push(`file '${sil(gap)}'`)}
      lines.push(`file '${s.file}'`)})
    fs.writeFileSync(`${W}/ch${nn}/list.txt`,lines.join('\n'))
    const name=n===0?`${slug}-title.mp3`:`${slug}-ch${nn}.mp3`; const out=`${OUT}/${name}`
    const r=spawnSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',`${W}/ch${nn}/list.txt`,'-c:a','libmp3lame','-b:a','64k','-ar','44100','-ac','1','-metadata',`title=${n===0?title:'Track '+n}`,'-metadata',`artist=${byline}`,'-metadata',`album=${title}`,'-metadata',`track=${n}`,out],{encoding:'utf8'})
    if(r.status!==0)throw new Error(r.stderr)
    const d=dur(out); names.push(name); res.push({n,name,sec:Math.round(d),min:+(d/60).toFixed(1),mb:+(fs.statSync(out).size/1048576).toFixed(1)})}
  fs.writeFileSync(`${OUT}/${slug}.m3u`,'#EXTM3U\n'+names.join('\n')+'\n')
  fs.writeFileSync(`${W}/result.json`,JSON.stringify(res,null,1)); console.log(JSON.stringify(res))}
