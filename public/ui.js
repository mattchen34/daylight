// Shared visual primitives. Motion never runs when reduced motion is requested.
const paths={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>',
 today:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 week:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M7 2v4m10-4v4M3 10h18m-12 0v11m6-11v11"/>',
 tasks:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7.5 12 3 3 6-6"/>',
 calendar:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M7 2v4m10-4v4M3 10h18m-13 5h3m2 0h3"/>',
 reminders:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
 swipe:'<path d="M4 8h16M4 16h16M7 5 4 8l3 3m10 2 3 3-3 3"/>'
};
export function icon(name){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.spark}</svg>`;}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastView=null;
const openSections=new Set();
export function animateIn(element,delay=0){if(!element||reduced())return;return element.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:440,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});}
export function animateToast(element){if(!reduced())element.animate([{opacity:0,translate:'0 8px',scale:'.98'},{opacity:1,translate:'0 0',scale:'1'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'});}
export async function closeDialog(dialog){if(dialog.dataset.closing)return;dialog.dataset.closing='yes';if(!reduced())await dialog.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(8px) scale(.99)'}],{duration:140,easing:'ease-in'}).finished.catch(()=>{});dialog.close();delete dialog.dataset.closing;}
export async function checkMotion(button){if(!button||reduced())return;button.disabled=true;await button.animate([{transform:'scale(1)'},{transform:'scale(.8)',offset:.45},{transform:'scale(1.12)',offset:.8},{transform:'scale(1)'}],{duration:180,easing:'ease-out'}).finished.catch(()=>{});}
function collapseCard(card,key){if(!card)return;const title=card.querySelector('h2');if(!title)return;const details=document.createElement('details');details.className=card.className+' settings-disclosure';details.open=openSections.has(key);const summary=document.createElement('summary');summary.append(title);summary.insertAdjacentHTML('beforeend',icon('chevron'));const content=document.createElement('div');content.className='disclosure-body';while(card.firstChild)content.append(card.firstChild);details.append(summary,content);details.addEventListener('toggle',()=>{if(details.open){openSections.add(key);animateIn(content);}else openSections.delete(key);});card.replaceWith(details);}
export function updateThemeControls(){const dark=document.documentElement.dataset.mode==='dark';for(const b of document.querySelectorAll('.theme-toggle')){b.innerHTML=icon(dark?'sun':'moon');b.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');b.setAttribute('title',dark?'Switch to light theme':'Switch to dark theme');}}
export function initializeUI(){
 document.querySelector('.skip-link').onclick=e=>{e.preventDefault();document.querySelector('#main').focus();};
 document.querySelector('.sun').innerHTML=icon('sun');document.querySelector('.leaf').innerHTML=icon('spark');
 document.querySelectorAll('nav button').forEach(b=>{const name=b.dataset.view;if(name==='calendar')b.setAttribute('aria-label','Google Calendar');const count=b.querySelector('b');const label=name==='today'?'Today':name==='week'?'My week':name==='tasks'?'All tasks':name==='calendar'?'Google Calendar':'Reminders';b.replaceChildren();const symbol=document.createElement('span');symbol.innerHTML=icon(name);symbol.setAttribute('aria-hidden','true');const text=document.createElement('span');text.className='nav-text';text.textContent=label;b.append(symbol,text);if(count)b.append(count);});
 document.querySelector('#top-add').innerHTML=icon('plus')+'<span>Add new</span>';
 document.querySelector('#close-editor').innerHTML=icon('close');
 const dialog=document.querySelector('#editor');dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog(dialog);});
 updateThemeControls();
}
export function polishView(view){
 const main=document.querySelector('#main');main.dataset.view=view;
 document.querySelectorAll('nav button').forEach(b=>{if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 const crumb=document.querySelector('#breadcrumb');const parts=crumb.textContent.split('/');if(parts.length>1){crumb.replaceChildren();const parent=document.createElement('span');parent.className='crumb-parent';parent.textContent='Your space';const divider=document.createElement('span');divider.className='crumb-divider';divider.textContent='/';const current=document.createElement('span');current.className='crumb-current';current.textContent=parts.at(-1).trim();crumb.append(parent,divider,current);}
 main.querySelectorAll('.empty-icon').forEach(e=>e.innerHTML=icon(e.textContent.includes('✓')?'tasks':e.textContent.includes('♧')?'reminders':'today'));
 main.querySelectorAll('.connection-icon').forEach((e,i)=>e.innerHTML=icon(i===0?'calendar':'reminders'));
 main.querySelectorAll('.check.done').forEach(e=>e.innerHTML=icon('check'));
 main.querySelectorAll('.day-add,.quick-add button').forEach(e=>e.innerHTML=icon('plus'));
 main.querySelectorAll('button').forEach(b=>{if(b.childElementCount===0&&b.textContent.trim().startsWith('＋')){const label=b.textContent.replace('＋','').trim();b.innerHTML=icon('plus');b.append(document.createTextNode(label));}});
 const badge=main.querySelector('.day-badge span');if(badge)badge.innerHTML=icon('sun');
 const overview=main.querySelector('.overview');if(overview){overview.insertAdjacentHTML('beforeend','<div class="orbit-art" aria-hidden="true"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="70"/><ellipse cx="100" cy="100" rx="85" ry="35" transform="rotate(-35 100 100)"/><ellipse cx="100" cy="100" rx="85" ry="35" transform="rotate(35 100 100)"/><circle cx="100" cy="100" r="7" class="star"/><circle cx="100" cy="30" r="3" class="star"/><circle cx="40" cy="136" r="2" class="star"/></svg></div>');const progress=overview.querySelector('.progress-track');if(progress){progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Today’s tasks completed');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');progress.setAttribute('aria-valuenow',String(Math.round(parseFloat(progress.firstElementChild.style.width)||0)));}}
 if(view==='week'){const hint=document.createElement('p');hint.className='week-hint';hint.innerHTML=icon('swipe')+'<span>Make a little room. Select + on any day to add a plan.</span>';const scroller=main.querySelector('.week-scroll');scroller.after(hint);if(matchMedia('(max-width:760px)').matches){hint.querySelector('span').textContent='Swipe through the week. Tap + to make a plan.';if(lastView!==view){const current=scroller.querySelector('.is-today')?.closest('.day-column');if(current)scroller.scrollLeft=current.offsetLeft-scroller.offsetLeft-(scroller.clientWidth-current.clientWidth)/2;}}}
 if(view==='calendar'){const cards=[...main.querySelectorAll('.settings-card:not(.cal-sync-card)')];cards.forEach((c,i)=>collapseCard(c,'calendar-'+i));}
 if(view==='reminders'){const cards=[...main.querySelectorAll('.settings-card')];collapseCard(cards.at(-1),'reminders-data');const first=cards[0];const exportHeading=first?.querySelector('h3');if(exportHeading){const details=document.createElement('details');details.className='export-disclosure';const summary=document.createElement('summary');summary.textContent='Calendar export (optional)';summary.insertAdjacentHTML('beforeend',icon('chevron'));const body=document.createElement('div');body.className='export-body';let el=exportHeading.nextSibling;while(el){const next=el.nextSibling;body.append(el);el=next;}exportHeading.replaceWith(details);details.append(summary,body);details.open=openSections.has('export');details.ontoggle=()=>{if(details.open){openSections.add('export');animateIn(body);}else openSections.delete('export');};}}
 const changed=lastView!==view;
 if(changed){lastView=view;window.scrollTo({top:0,behavior:'instant'});[...main.children].filter(e=>e.offsetHeight>0).slice(0,7).forEach((e,i)=>animateIn(e,Math.min(i*45,180)));}
}
