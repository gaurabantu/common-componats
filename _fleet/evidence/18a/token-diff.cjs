const fs=require('fs');const cp=require('child_process');const R='/Users/gaurabkumar/Documents/my code/common-componant-main';
const now=fs.readFileSync(R+'/src/design-system/tokens.css','utf8').replace(/@import url[^\n]*\n/g,'');
const old=cp.execSync('git show HEAD:src/design-system/tokens.css',{cwd:R,maxBuffer:1e8}).toString().replace(/@import url[^\n]*\n/g,'');
const T=[null,'classic','blue','dark','green','mist','custom','blue-mist','green-mist','infinia-light','infinia-dark','atlas-light','atlas-dark'];
module.exports=async p=>{
 const names=[...new Set([...now.matchAll(/(--[\w-]+)\s*:/g)].map(m=>m[1]))];
 const dump=async css=>{await p.goto('about:blank',200);return JSON.parse(await p.eval(`(()=>{document.head.innerHTML='';const st=document.createElement('style');st.textContent=${JSON.stringify(css)};document.head.append(st);document.body.innerHTML='<div id=n></div>';
 const N=${JSON.stringify(names)};const o={};const T=${JSON.stringify(T)};
 const g=e=>{const c=getComputedStyle(e);const r={};N.forEach(k=>r[k]=c.getPropertyValue(k).trim());return r};
 for(const t of T){t?document.documentElement.setAttribute('data-theme',t):document.documentElement.removeAttribute('data-theme');n.removeAttribute('data-theme');o['root:'+t]=g(document.documentElement);
  for(const i of T.slice(1)){n.setAttribute('data-theme',i);o[t+'>'+i]=g(n)}}
 return JSON.stringify(o)})()`))};
 for(const w of [1280,375]){await p.viewport(w);
 const A=await dump(old),B=await dump(now);
 let d={},cnt=0;for(const k of Object.keys(B)){if(/atlas/.test(k))continue;for(const n of names){if(A[k][n]!==B[k][n]){cnt++;(d[n]??=[A[k][n],B[k][n],0])[2]++}}}
 const filt=Object.entries(d).filter(([n,v])=>v[0]!=='');console.log('w',w,'existing-theme contexts',Object.keys(B).filter(k=>!/atlas/.test(k)).length,'tokens changed value (had value before):',JSON.stringify(filt));
 console.log('new tokens with a value in old themes:',Object.entries(d).filter(([n,v])=>v[0]===''&&v[1]!=='').map(([n])=>n).join(' '));
 let lk=[];for(const k of Object.keys(B)){const m=k.match(/^(.*)>(.*)$/);if(!m)continue;const r=B['root:'+m[2]];for(const n of names)if(r[n]!==B[k][n])lk.push(k+' '+n+' '+r[n]+' / '+B[k][n])}
 console.log('nested leaks',lk.length,lk.slice(0,8));
 if(w==1280){const d=B['root:atlas-dark'],c=B['root:null'],al=B['root:atlas-light'];const col=/#[0-9a-f]{3,8}|rgba?\(|color-mix/i;
  for(const t of ['atlas-dark','atlas-light']) console.log(t,'same as classic colour:',names.filter(n=>col.test(B['root:'+t][n])&&B['root:'+t][n]===c[n]).map(n=>n+'='+d[n]).join('\n  '))}
 }};
