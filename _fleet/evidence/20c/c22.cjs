const M='design-system-molecules-',S=__dirname;
module.exports=async p=>{for(const t of ['classic','dark','infinia-light','atlas-light','atlas-dark'])for(const w of [375,768,1440]){const o=[];await p.viewport(w);
 for(const id of ['modal--custom-width','drawer--custom-width','sidepanel--playground']){await p.goto(`http://127.0.0.1:6114/iframe.html?id=${M+id}&viewMode=story&globals=theme:${t}`,900);
  if(id[0]!='s'){await p.eval(`document.querySelector('#storybook-root button').click()`);await p.sleep(450)}
  o.push(await p.eval(`(()=>{const e=document.querySelector('.modal-dialog,.ds-drawer,.ds-side-panel');return e?e.className.split(' ')[0]+' '+Math.round(e.getBoundingClientRect().width):'none'})()`)+' ov'+await p.eval(`document.documentElement.scrollWidth-innerWidth`))}
 console.log(t,w,o.join(' | '))}
 // real keyboard: Tab from row to its action
 await p.viewport(1280);await p.goto(`http://127.0.0.1:6114/iframe.html?id=${M}appsidebar--projects-with-row-actions&viewMode=story&globals=theme:atlas-light`,1200);
 await p.eval(`document.querySelector('.app-sidebar__parent').focus()`);const key=async(k,c)=>{await p.send('Input.dispatchKeyEvent',{type:'keyDown',key:k,code:k,windowsVirtualKeyCode:c,...(k==='Enter'?{text:'\\r'}:{})});await p.send('Input.dispatchKeyEvent',{type:'keyUp',key:k,code:k,windowsVirtualKeyCode:c});await p.sleep(350)};
 await key('Tab',9);console.log('tab ->',await p.eval(`document.activeElement.getAttribute('aria-label')+' opacity '+getComputedStyle(document.activeElement.parentElement).opacity`));await key('Enter',13);console.log('menu',await p.eval(`document.activeElement.textContent`));await key('Escape',27);console.log('esc ->',await p.eval(`document.activeElement.getAttribute('aria-label')+' menu:'+!!document.querySelector('[role=menu]')`));
 await p.send('Emulation.setEmulatedMedia',{features:[{name:'hover',value:'none'}]});await p.eval(`document.activeElement.blur()`);console.log('hover none opacity',await p.eval(`getComputedStyle(document.querySelector('.app-sidebar__row-actions')).opacity`));p.logs.length=0}
