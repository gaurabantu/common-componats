const S=__dirname;const fs=require('fs');const ev='/Users/gaurabkumar/Documents/my code/common-componant-main/_fleet/evidence/';
const C=[ // name, story, selector, state, props, setup
['Button lg primary','atoms-button--primary','.btn-primary','rest','height,borderRadius,paddingLeft,fontSize,fontWeight,backgroundColor,borderTopColor,borderTopWidth,color'],
['Button primary hover','atoms-button--primary','.btn-primary','hover','backgroundColor'],
['Button primary pressed','atoms-button--primary','.btn-primary','active','backgroundColor,scale'],
['Button primary focus','atoms-button--primary','.btn-primary','focus','outlineColor,outlineWidth,boxShadow'],
['Button sm','atoms-button--sizes','.btn-size-sm','rest','height,borderRadius,paddingLeft,fontSize'],
['Button md','atoms-button--sizes','.btn-size-md','rest','height,borderRadius,paddingLeft,fontSize,fontWeight'],
['Button lg','atoms-button--sizes','.btn-size-lg','rest','height,borderRadius'],
['Button rounded prop wins','atoms-button--rounded-scale','[class*=btn-rounded-]','rest','borderRadius'],
['Button secondary','atoms-button--secondary','.btn-secondary','rest','backgroundColor,borderTopColor,color'],
['Button secondary hover','atoms-button--secondary','.btn-secondary','hover','backgroundColor'],
['Button danger','atoms-button--danger','.btn-danger','rest','backgroundColor,borderTopColor'],
['Button disabled','atoms-button--disabled','button:disabled','rest','backgroundColor,color'],
['Input','atoms-input--default','.ucs-field','rest','height,borderRadius,backgroundColor,borderTopColor'],
['Input label','atoms-input--with-label-and-required','label','rest','fontSize,fontWeight,lineHeight'],
['Input hover','atoms-input--default','.ucs-field','hover','backgroundColor'],
['Input focus','atoms-input--default','.ucs-field','REAL:input','backgroundColor,borderTopColor,borderTopWidth,boxShadow'],
['Input placeholder','atoms-input--default','#storybook-root input','PLACEHOLDER','color'],
['Input error','atoms-input--with-error','.ucs-field','rest','borderTopColor,boxShadow'],
['Input disabled','atoms-input--disabled','.ucs-field','rest','backgroundColor,opacity'],
['InputSearch','atoms-inputsearch--default','.ds-input-search__field','rest','height,borderRadius,backgroundColor,borderTopColor'],
['InputSearch filled','atoms-inputsearch--filled-rounded','.ds-input-search__field','rest','backgroundColor'],
['Select','atoms-select--default','select','rest','height,borderRadius,backgroundColor,borderTopColor'],
['Select focus','atoms-select--default','select','REAL:select','backgroundColor,borderTopColor,boxShadow'],
['TextArea','atoms-textarea--default','textarea','rest','borderRadius,backgroundColor'],
['Combobox','molecules-combobox--searchable-single','.ds-combobox__trigger','rest','height,borderRadius,backgroundColor'],
['NumberInput','atoms-numberinput--playground','.ds-number-input__field','rest','height,borderRadius,backgroundColor'],
['DatePicker','atoms-datepicker--default','.ucs-field','rest','height,borderRadius,backgroundColor'],
['Checkbox','atoms-checkbox--default','.ucs-cc-checkbox-face','rest','width,borderRadius,borderTopColor,backgroundColor'],
['Checkbox checked','atoms-checkbox--checked','.ucs-cc-checkbox-face','rest','backgroundColor'],
['Checkbox checked hover','atoms-checkbox--checked','.ucs-cc-checkbox-face','PARENTHOVER','backgroundColor'],
['Checkbox disabled','atoms-checkbox--disabled','.ucs-cc-checkbox-root','rest','opacity'],
['Switch off','atoms-switch--default','[role=switch] > span','rest','width,height,backgroundColor'],
['Switch on','atoms-switch--on','[role=switch] > span','rest','backgroundColor'],
['Switch sm','atoms-switch--small','[role=switch] > span','rest','width,height'],
['Tab selected','molecules-tabs--default','.ds-tabs__trigger[data-state=active]','rest','color,borderBottomColor,borderBottomWidth'],
['Tab inactive','molecules-tabs--default','.ds-tabs__trigger[data-state=inactive]','rest','color'],
['Tab hover','molecules-tabs--default','.ds-tabs__trigger[data-state=inactive]','hover','color,backgroundColor'],
['Tab minimal selected','molecules-tabs--minimal','.ds-tabs__trigger[data-state=active]','rest','color,backgroundColor'],
['Segmented track','molecules-segmentedcontrol--playground','.ds-segmented','rest','backgroundColor,borderTopColor,borderTopWidth,borderRadius'],
['Segmented chip','molecules-segmentedcontrol--playground','.ds-segmented__indicator, .ds-segmented__item[aria-checked=true]','rest','backgroundColor,borderRadius,boxShadow'],
['Menu','molecules-menu--playground','.ds-menu','CLICK','backgroundColor,borderTopColor,borderRadius,boxShadow'],
['Menu item','molecules-menu--playground','.ds-menu__item:not([aria-disabled=true])','CLICKFOCUS','minHeight,borderRadius,backgroundColor'],
['Modal','molecules-modal--default','.modal-content','CLICK','backgroundColor,borderRadius,boxShadow'],
['Modal title','molecules-modal--default','.modal-title','CLICK','fontFamily,fontSize,fontWeight,lineHeight'],
['Modal primary','molecules-modal--default','.modal-footer .btn-primary','CLICK','height,borderRadius'],
['Card','molecules-card--default','[data-card-variant]','rest','backgroundColor,borderTopColor,borderRadius,paddingTop,boxShadow'],
['Card inset','molecules-card--default','#cardpad','CARDPAD','paddingTop,paddingLeft'],
['Card selected','molecules-card--selectable-tiles','[data-card-selected=true]','rest','backgroundColor,borderTopColor,boxShadow'],
['Badge neutral','atoms-badge--playground','.ds-badge','rest','backgroundColor,color,borderRadius,fontSize,fontWeight'],
['Badge success','atoms-badge--gallery','.ds-badge[data-variant=success][data-tone=soft]','rest','backgroundColor,color'],
['Badge brand','atoms-badge--gallery','.ds-badge[data-variant=primary][data-tone=soft]','rest','backgroundColor,color'],
['Alert','molecules-alert--variants','.ds-alert','rest','backgroundColor,borderTopColor,borderRadius'],
['Alert danger','molecules-alert--variants','.ds-alert[data-variant=danger]','rest','borderTopColor'],
['Toast','molecules-toast--variants','.ds-toast','rest','backgroundColor,color,borderRadius,boxShadow,borderLeftWidth'],
['ToolTip','molecules-tooltip--controlled','[role=tooltip]','rest','backgroundColor,color,borderRadius,boxShadow'],
['AppSidebar rail','molecules-appsidebar--playground','.app-sidebar','rest','width,backgroundColor'],
['Nav item','molecules-appsidebar--playground','.app-sidebar__link:not(.app-sidebar__link--active)','rest','height,borderRadius,paddingLeft,fontSize,color'],
['Nav item icon','molecules-appsidebar--playground','.app-sidebar__link:not(.app-sidebar__link--active) .app-sidebar__item-icon','rest','color'],
['Nav item hover','molecules-appsidebar--playground','.app-sidebar__link:not(.app-sidebar__link--active)','hover','backgroundColor'],
['Nav item active','molecules-appsidebar--playground',':is(.app-sidebar__link--active,.app-sidebar__parent--active)','rest','backgroundColor,color,boxShadow'],
['Nav item active icon','molecules-appsidebar--playground',':is(.app-sidebar__link--active,.app-sidebar__parent--active) .app-sidebar__item-icon','rest','color'],
['List row hover','molecules-list--@hover','.ds-list[data-hoverable=true] > .ds-list-item:not([data-selected=true])','hover','backgroundColor,borderRadius'],
['List row selected','molecules-list--@sel','.ds-list-item[data-selected=true]','rest','backgroundColor,borderRadius,boxShadow'],
['Table row selected','molecules-table--@sel','.table-ui-tr--selected > :first-child, .table-row-selected td','rest','backgroundColor,boxShadow'],
['PageHeader title','molecules-pageheader--playground','#storybook-root .ds-page-header :is(h1,h2)','rest','fontFamily,fontSize,fontWeight,lineHeight'],
];
module.exports=async p=>{await p.viewport(1440);await p.send('DOM.enable');await p.send('CSS.enable');await p.send('Emulation.setFocusEmulationEnabled',{enabled:true});
 const idx=Object.keys(JSON.parse(fs.readFileSync(S+'/sb-after/index.json')).entries);const out={};
 const open=async(id,t)=>{await p.goto(`http://127.0.0.1:6112/iframe.html?id=design-system-${id}&viewMode=story&globals=theme:${t}`,900);await p.sleep(500)};
 const find=async(pre,sel,t)=>{for(const i of idx.filter(x=>x.startsWith('design-system-'+pre)&&!x.endsWith('--docs'))){await open(i.slice(14),t);if(await p.eval(`!!document.querySelector(${JSON.stringify(sel)})`))return i.slice(14)}return null};
 const cache={};
 for(const t of ['atlas-light','atlas-dark'])for(const [n,st,sel,state,props] of C){try{
  let id=st;if(st.includes('@')){id=cache[n]??=await find(st.split('@')[0],sel,t);if(!id){(out[n]??={})[t]='no story';continue}}
  await open(id,t);
  if(/CLICK/.test(state)){await p.eval(`document.querySelector('#storybook-root button')?.click()`);await p.sleep(700)}
  if(state=='CARDPAD')await p.eval(`(()=>{const e=[...document.querySelectorAll('[data-card-variant] *')].find(x=>parseFloat(getComputedStyle(x).paddingTop)>0);if(e)e.id='cardpad'})()`);const ex=await p.eval(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>!x.closest('.sb-wrapper'));if(!e)return 0;e.setAttribute('data-probe','1');return 1})()`);
  if(!ex){(out[n]??={})[t]='MISSING element';continue}
  await p.eval(`(()=>{const s=document.createElement('style');s.textContent='*{transition:none!important;animation:none!important}';document.head.append(s)})()`);
  const f={hover:['hover'],CLICKHOVER:['hover'],active:['hover','active'],focus:['focus','focus-visible']}[state];
  const {root}=await p.send('DOM.getDocument',{depth:0});
  if(f||state=='PARENTHOVER'){const {nodeId}=await p.send('DOM.querySelector',{nodeId:root.nodeId,selector:state=='PARENTHOVER'?'.ucs-cc-checkbox-root':'[data-probe]'});await p.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:f||['hover']})}
  if(state=='CLICKFOCUS')await p.eval(`document.querySelector('[data-probe]').focus()`);
  if(state.startsWith('REAL'))await p.eval(`document.querySelector(${JSON.stringify('#storybook-root '+state.slice(5))}).focus()`);
  await p.sleep(80);
  const v=await p.eval(`(()=>{const c=getComputedStyle(document.querySelector('[data-probe]'),${JSON.stringify(state)}==='PLACEHOLDER'?'::placeholder':null);const hx=s=>s.replace(/rgb\\((\\d+), (\\d+), (\\d+)\\)/g,(_,a,b,d)=>'#'+[a,b,d].map(x=>(+x).toString(16).padStart(2,'0')).join(''));return ${JSON.stringify(props.split(','))}.map(k=>k+'='+hx(c[k])).join(' ; ')})()`);
  (out[n]??={})[t]=v}catch(e){(out[n]??={})[t]='ERR '+e.message.slice(0,120)}}
 for(const [t,d] of [['atlas-light','18a'],['atlas-dark','19a']])fs.writeFileSync(`${ev}${d}/computed-${t}.txt`,Object.entries(out).map(([n,v])=>n.padEnd(26)+v[t]).join('\n')+'\n');
 for(const [n,v] of Object.entries(out))console.log(n+'\n  L '+v['atlas-light']+'\n  D '+v['atlas-dark']);p.logs.length=0;
};
