const fs=require('fs');const S=__dirname;
const shard=+process.env.SHARD||0,of=+process.env.OF||1;
const ids=Object.values(JSON.parse(fs.readFileSync(S+'/sb-after7/index.json')).entries).filter(e=>e.type=='story').map(e=>e.id).filter(x=>new RegExp(process.env.ONLY||'.').test(x)).filter((_,i)=>i%of==shard);
const T=['','blue','dark','green','mist','custom','blue-mist','green-mist','infinia-light','infinia-dark'];
const P=['color','backgroundColor','backgroundImage','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopStyle','borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','position','boxShadow','outlineStyle','outlineColor','outlineWidth','outlineOffset','opacity','transform','scale','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','marginLeft','marginTop','width','height','minHeight','gap','fill','stroke','cursor','zIndex','textDecorationLine','letterSpacing'];
const lib=`window.__P=${JSON.stringify(P)};window.__snap=(x)=>{const o=[];const els=[...document.body.querySelectorAll('*')].filter(e=>!/^(SCRIPT|STYLE)$/.test(e.tagName)&&(document.querySelector('#storybook-root').contains(e)||!e.closest('.sb-wrapper,.sb-preparing-story,.sb-preparing-docs,.sb-nopreview,.sb-errordisplay'))).slice(0,700);for(const e of els)for(const ps of [null,'::before','::after']){const c=getComputedStyle(e,ps);if(ps&&(c.content==='none'||c.content==='normal'))continue;o.push(e.tagName+(ps||'')+'|'+(x||__P).map(p=>c[p]).join('|'))}return o}`;
module.exports=async p=>{await p.viewport(+process.env.W||1280);await p.send('DOM.enable');await p.send('CSS.enable');let n=0,bad=0,snaps=0;
 const run=async(port,id)=>{await p.goto(`http://127.0.0.1:${port}/iframe.html?id=${id}&viewMode=story`,350);
  for(let i=0;i<40;i++){if(await p.eval(`!!document.querySelector('#storybook-root')?.childElementCount&&!document.body.classList.contains('sb-show-preparing-story')`))break;await p.sleep(100)}
  await p.sleep(450);await p.eval(lib+';0');const r={};
  r.motion=await p.eval(`__snap(['transitionProperty','transitionDuration','transitionTimingFunction','animationName','animationDuration','animationTimingFunction'])`);
  await p.eval(`(()=>{const s=document.createElement('style');s.textContent='*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}';document.head.append(s);document.activeElement?.blur()})()`);
  const {root}=await p.send('DOM.getDocument',{depth:0});
  const {nodeIds}=await p.send('DOM.querySelectorAll',{nodeId:root.nodeId,selector:'#storybook-root :is(button,a,input,select,textarea,[role=tab],[role=option],[role=row],[data-card-interactive],[tabindex="0"],.ds-list-item,tr,div:has(> input),.ds-badge,.ucs-cc-checkbox-root)'});
  const ns=nodeIds.slice(0,40);
  for(const [st,f] of [['rest',[]],['hover',['hover']],['active',['hover','active']],['focus',['focus','focus-visible','focus-within']]]){
   for(const q of ns)await p.send('CSS.forcePseudoState',{nodeId:q,forcedPseudoClasses:f}).catch(()=>{});
   const m=await p.eval(`(()=>{const o={};for(const t of ${JSON.stringify(T)}){t?document.documentElement.setAttribute('data-theme',t):document.documentElement.removeAttribute('data-theme');o[t||'classic']=__snap()}return o})()`);
   for(const t in m)r[st+':'+t]=m[t]}
  return r};
 for(const id of ids){try{const a=await run(6111,id),b=await run(6113,id);n++;const seen=[];
  for(const k in a){snaps++;if(a[k].length!==b[k].length){seen.push(`${k} count ${a[k].length}/${b[k].length}`);continue}
   for(let i=0;i<a[k].length;i++)if(a[k][i]!==b[k][i]){const x=a[k][i].split('|'),y=b[k][i].split('|');const ds=x.map((v,j)=>v!==y[j]?`${k=='motion'?'m'+j:P[j-1]}: ${v} -> ${y[j]}`:0).filter(Boolean);seen.push(`${k} #${i} ${x[0]} ${ds.slice(0,4).join('; ')}`)}}
  if(seen.length){bad++;console.log('DIFF',id,seen.length,'\n   '+seen.slice(0,4).join('\n   '))}}catch(e){console.log('ERR',id,e.message.slice(0,200))}}
 console.log('DONE shard',shard,'stories',n,'with diffs',bad,'snapshots',snaps);p.logs.length=0};
