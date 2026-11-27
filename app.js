'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readCSV(input){
 const text=input.replace(/^\uFEFF/,''); let rows=[],row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}else if(!quoted&&c===','){row.push(cell);cell=''}else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell=''}else cell+=c}
 if(cell||row.length){row.push(cell);rows.push(row)}const header=rows.shift();return rows.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(header.map((k,i)=>[k,r[i]??''])));
}
async function data(name){const response=await fetch('data/'+name);if(!response.ok)throw Error(name);return readCSV(await response.text())}
function link(url,label='看原文'){try{const u=new URL(url);if(!['https:','http:'].includes(u.protocol))return esc(label);return '<a href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>'}catch{return esc(label)}}
function category(r){
 const a=r['發話者'],p=r['發布單位／作者'];
 if(/立委/.test(a))return '立法委員';
 if(/總統/.test(a))return '總統';
 if(/台大醫院院長/.test(a))return '醫界';
 if(/衛生福利部|行政院長/.test(a))return '行政機關';
 if(/台灣癌症基金會|病友團體|病友小蕭/.test(a))return '病友團體';
 if(/立法院法制局/.test(p)&&/撰稿者/.test(a))return '立法院幕僚';
 if(/記者敘述/.test(a))return '媒體';
 if(/台灣癌症基金會/.test(p))return '病友團體';
 return '其他';
}
function groupTerm(t){return /^(病友|癌友)權益$/.test(t)?'病友／癌友權益':/平權$/.test(t)?'平權（醫療・治療・新藥）':t}
function highlight(s,t){return String(s).split(t).map(esc).join('<mark>'+esc(t)+'</mark>')}
function record(r){return '<article class="entry"><span class="badge '+(r['類別']==='權利'?'rights':'law')+'">'+esc(r['用語'])+'</span><p>'+highlight(r['短句'],r['用語'])+'</p><div class="entry-meta">'+esc(r['發話者'])+' ｜ '+esc(r['日期'])+' ｜ '+esc(r['標題'])+' ｜ '+link(r['網址'])+'</div></article>'}
function events(rows){rows.sort((a,b)=>a['日期'].localeCompare(b['日期']));$('event-list').innerHTML=rows.map(r=>'<article class="entry"><div class="entry-meta">'+esc(r['日期'])+' ｜ '+esc(r['路徑'])+'</div>'+(r['轉折標記']?'<span class="badge">'+esc(r['轉折標記'])+'</span>':'')+'<p>'+esc(r['事件'])+'</p>'+link(r['網址'])+'</article>').join('')}
function grid(rows,terms){
 const rights=terms.filter(r=>r['類別']==='權利'),cats=[...new Set(rows.slice().sort((a,b)=>+a['發話者排序']-+b['發話者排序']).map(r=>r['發話者類別']))],words=[...new Set(rows.slice().sort((a,b)=>+a['用語排序']-+b['用語排序']).map(r=>r['用語']))];
 let table='<table class="grid-table"><thead><tr><th>用語</th>'+cats.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>';
 words.forEach(w=>{table+='<tr><th class="row-label">'+(w==='健康權'?'<button data-word="健康權" aria-pressed="false">健康權</button>':esc(w))+'</th>';cats.forEach(c=>{const n=+(rows.find(r=>r['用語']===w&&r['發話者類別']===c)?.['出現次數']??0);table+='<td class="'+(n?'level'+Math.min(n,3):'zero')+'">'+(n||w==='健康權'?'<button aria-pressed="false" aria-label="'+esc(w+' '+c+' '+n+' 次')+'" data-word="'+esc(w)+'" data-cat="'+esc(c)+'">'+(n||'—')+'</button>':'—')+'</td>'});table+='</tr>'});$('grid').innerHTML=table+'</tbody></table>';
 $('grid').addEventListener('click',e=>{const b=e.target.closest('button[data-word]');if(!b)return;$('grid').querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));const w=b.dataset.word,c=b.dataset.cat;if(w==='健康權'){$('grid-detail').innerHTML='<p><strong>13 份文本中皆未出現。</strong></p>';return}const hits=rights.filter(r=>groupTerm(r['用語'])===w&&category(r)===c);$('grid-detail').innerHTML='<h3>'+esc(w)+' · '+esc(c)+'（'+hits.length+' 筆）</h3>'+hits.map(record).join('')});
 for(const row of rows){const hits=rights.filter(r=>groupTerm(r['用語'])===row['用語']&&category(r)===row['發話者類別']);if(hits.length!==+row['出現次數'])console.error('grid mismatch',row,hits)}
}
function cards(terms){
 const sortDate=d=>{const y=d.match(/\d{4}/)?.[0]||'9999';return /^\d{4}/.test(d)?d:y+'-01-01'};
 const groups=Object.values(terms.reduce((m,r)=>((m[r['文本編號']]??=[]).push(r),m),{})).sort((a,b)=>sortDate(a[0]['日期']).localeCompare(sortDate(b[0]['日期'])));
 const fill=(id,label,values)=>$(id).innerHTML='<option value="">'+esc(label)+'</option>'+values.map(x=>'<option>'+esc(x)+'</option>').join('');
 fill('speaker-filter','全部發話者',[...new Set(terms.map(category))].sort());fill('term-filter','全部用語',[...new Set(terms.map(r=>r['用語']))].sort());
 function render(){const c=$('speaker-filter').value,t=$('term-filter').value;const filtered=groups.filter(g=>g.some(r=>(!c||category(r)===c)&&(!t||r['用語']===t)));$('card-count').textContent='顯示 '+filtered.length+' / '+groups.length+' 份文本';$('cards').innerHTML=filtered.map(g=>{const r=g[0],tags=[...new Map(g.map(x=>[x['用語'],x])).values()];return '<details><summary><span class="card-meta">'+esc(r['日期'])+' ｜ '+esc(r['發布單位／作者'])+'</span><span class="card-title">'+esc(r['標題'])+'</span>'+tags.map(x=>'<span class="badge '+(x['類別']==='權利'?'rights':'law')+'">'+esc(x['用語'])+'</span>').join('')+'</summary><div class="entry">'+link(r['網址'],r['標題'])+'</div>'+g.map(record).join('')+'</details>'}).join('')}
 $('speaker-filter').addEventListener('change',render);$('term-filter').addEventListener('change',render);render()
}
const definitions={};document.querySelectorAll('#s9 tbody tr').forEach(r=>definitions[r.cells[0].textContent]=r.cells[1].textContent);
const tip=$('gloss-tip');let pinned=null;
function show(b){tip.textContent=definitions[b.dataset.term];tip.hidden=false;const r=b.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(r.left,innerWidth-tip.offsetWidth-12))+'px';tip.style.top=(r.bottom+tip.offsetHeight+10>innerHeight?Math.max(8,r.top-tip.offsetHeight-8):r.bottom+8)+'px'}
document.querySelectorAll('.gloss').forEach(b=>{b.addEventListener('mouseenter',()=>show(b));b.addEventListener('mouseleave',()=>{if(!pinned)tip.hidden=true});b.addEventListener('focus',()=>show(b));b.addEventListener('blur',()=>{if(!pinned)tip.hidden=true});b.addEventListener('click',()=>{if(pinned===b){pinned=null;tip.hidden=true}else{pinned=b;show(b)}})});
document.addEventListener('click',e=>{if(!e.target.closest('.gloss')&&!e.target.closest('#gloss-tip')){pinned=null;tip.hidden=true}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=null;tip.hidden=true}});window.addEventListener('scroll',()=>{pinned=null;tip.hidden=true},{passive:true});
Promise.all([data('timeline_events.csv'),data('rights_terms_grid.csv'),data('terms.csv')]).then(([e,g,t])=>{events(e);grid(g,t);cards(t);hero(g,t);timeline(e);enhanceGrid()}).catch(e=>{console.error(e);['event-list','grid','cards'].forEach(id=>$(id).textContent='資料讀取失敗，請確認以本機 HTTP Server 開啟。')});

// Accessible full-screen viewer; click image/backdrop or Esc to close.
const viewer=$('image-viewer'), viewerImg=viewer.querySelector('img');
let previousImage=null;
document.querySelectorAll('figure a:has(img)').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();previousImage=a;viewerImg.src=a.href;viewerImg.alt=a.querySelector('img').alt;viewer.showModal();document.body.style.overflow='hidden'})});
viewer.addEventListener('click',()=>viewer.close());
viewer.addEventListener('close',()=>{document.body.style.overflow='';viewerImg.removeAttribute('src');previousImage?.focus()});

const palette={'用藥權益':'#0072B2','病友／癌友權益':'#D55E00','平權（醫療・治療・新藥）':'#009E73','健康權益':'#8DB8D8'};
function hero(grids,terms){
 const records=terms.filter(r=>r['類別']==='權利'),keys=Object.keys(palette),field=$('hero-dots'),legend=$('dot-legend');let i=0;
 for(const k of keys){const hits=records.filter(r=>groupTerm(r['用語'])===k),expected=grids.filter(r=>r['用語']===k).reduce((sum,r)=>sum+Number(r['出現次數']),0);if(hits.length!==expected)console.error('hero count mismatch',k);
  hits.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='hero-dot';b.style.setProperty('--dot',palette[k]);b.style.setProperty('--delay',i++*65+'ms');b.setAttribute('aria-label',r['用語']+'：'+r['發話者']);b.dataset.speaker=category(r);b.dataset.year=r['日期'].match(/\d{4}/)?.[0]||'2026';b.dataset.order=String(i-1);b.addEventListener('click',()=>{$('hero-detail').hidden=false;$('hero-detail').innerHTML=record(r)});field.append(b)});
  let key=document.createElement('span');key.className='dot-key';key.innerHTML='<i style="--dot:'+palette[k]+'"></i>'+esc(k==='平權（醫療・治療・新藥）'?'平權':k)+' '+hits.length;legend.append(key)
 }
 const b=document.createElement('button');b.type='button';b.className='hero-dot empty';b.style.setProperty('--delay',i*65+'ms');b.setAttribute('aria-label','健康權 0 次');b.addEventListener('click',()=>{$('hero-detail').hidden=false;$('hero-detail').innerHTML='<p>13 份文本中皆未出現。</p>'});field.append(b);legend.insertAdjacentHTML('beforeend','<span class="dot-key"><i class="empty"></i>健康權 0</span>');setupHeroViews(field);
}
const NS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs={},text){const el=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));if(text!==undefined)el.textContent=text;return el}
function timeline(rows){
 const svg=$('timeline'),lanes=[...new Set(rows.slice().sort((a,b)=>a['路徑排序']-b['路徑排序']).map(r=>r['路徑']))],colors=['#0072B2','#D55E00','#009E73'],selected=new Set(lanes),start=Date.UTC(2019,0,1),end=Date.UTC(2027,0,1),x=d=>170+(Date.parse(d)-start)/(end-start)*800,y=n=>104+n*86;
 const filters=$('lane-filters');const all=document.createElement('button');all.type='button';all.textContent='全部泳道';all.setAttribute('aria-pressed','true');filters.append(all);const buttons=lanes.map((l,i)=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.setAttribute('aria-pressed','true');b.style.borderBottom='3px solid '+colors[i];filters.append(b);b.addEventListener('click',()=>{if(selected.has(l))selected.delete(l);else selected.add(l);render()});return b});all.onclick=()=>{lanes.forEach(l=>selected.add(l));render()};
 function render(){
  svg.replaceChildren();all.setAttribute('aria-pressed',String(selected.size===lanes.length));buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(selected.has(lanes[i]))));
  for(let year=2019;year<=2027;year++){const xx=x(year+'-01-01');svg.append(svgEl('line',{x1:xx,y1:58,x2:xx,y2:296,stroke:'#CFC5B3','stroke-dasharray':'2 4'}));svg.append(svgEl('text',{x:xx,y:320,'text-anchor':'middle',fill:'#1E2A36','font-size':13},year))}
  lanes.forEach((l,i)=>{const yy=y(i);svg.append(svgEl('line',{x1:170,x2:970,y1:yy,y2:yy,stroke:'#CFC5B3'}));const label=svgEl('text',{x:12,y:yy-7,fill:'#1E2A36','font-size':13});const parts=l.includes('（')?l.split('（'):[l];label.append(svgEl('tspan',{x:12,dy:0},parts[0]));if(parts[1])label.append(svgEl('tspan',{x:12,dy:19},'（'+parts[1]));svg.append(label)});
  const last=lanes.map(()=>[]);rows.forEach((r,j)=>{const lane=lanes.indexOf(r['路徑']);if(!selected.has(r['路徑']))return;const xx=x(r['日期']);let offset=0;while(last[lane].some(p=>Math.abs(p.x-xx)<17&&Math.abs(p.offset-offset)<16))offset=offset<=0?-offset+17:-offset;last[lane].push({x:xx,offset});const yy=y(lane)+offset,turn=r['轉折標記'];const group=svgEl('g',{class:'event-dot',tabindex:0,role:'button','aria-label':r['日期']+' '+r['事件'],'data-event':j});group.append(svgEl('title',{},r['日期']+'｜'+r['事件']));group.append(svgEl('circle',{cx:xx,cy:yy,r:13,fill:'transparent'}));group.append(svgEl('circle',{cx:xx,cy:yy,r:turn?7:5.5,fill:turn?'#D55E00':colors[lane],stroke:'#FBF8F2','stroke-width':1.5}));if(turn){const ty=lane===1?yy-30:yy-24;group.append(svgEl('line',{x1:xx,x2:xx,y1:yy-9,y2:ty+6,stroke:'#D55E00'}));group.append(svgEl('text',{x:xx+(turn.includes('前')?-7:7),y:ty,'text-anchor':turn.includes('前')?'end':'start',fill:'#D55E00','font-weight':700,'font-size':13},turn))}
   const preview=()=>{$('timeline-preview').textContent=r['日期']+'｜'+r['事件']};group.addEventListener('mouseenter',preview);group.addEventListener('focus',preview);group.addEventListener('click',()=>{preview();$('event-detail').innerHTML='<article class="entry"><div class="entry-meta">'+esc(r['日期'])+' ｜ '+esc(r['路徑'])+'</div>'+(turn?'<span class="badge rights">'+esc(turn)+'</span>':'')+'<p>'+esc(r['事件'])+'</p>'+link(r['網址'])+'</article>'});group.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();group.dispatchEvent(new Event('click'))}});svg.append(group)
  })
 }
 render()
}
function enhanceGrid(){
 const g=$('grid'),drawer=$('grid-drawer'),row=g.querySelector('tbody tr');if(row){row.querySelector('th button').insertAdjacentHTML('beforeend','<small class="zero-count">0 次</small>')}
 function clear(){g.querySelectorAll('.grid-hover').forEach(x=>x.classList.remove('grid-hover'))}
 function light(cell){clear();if(!cell)return;const index=cell.cellIndex;[...cell.parentElement.cells].forEach(x=>x.classList.add('grid-hover'));g.querySelectorAll('tr').forEach(r=>r.cells[index]?.classList.add('grid-hover'))}
 g.addEventListener('pointerover',e=>light(e.target.closest('td,th')));g.addEventListener('pointerleave',clear);g.addEventListener('focusin',e=>light(e.target.closest('td,th')));g.addEventListener('focusout',clear);
 g.addEventListener('click',e=>{if(e.target.closest('button[data-word]')){drawer.showModal();document.body.style.overflow='hidden'}});drawer.querySelector('.drawer-close').onclick=()=>drawer.close();drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}});drawer.addEventListener('close',()=>{document.body.style.overflow=''})
}
document.querySelectorAll('.viz-tabs').forEach(tabs=>tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-panel]');if(!b)return;tabs.querySelectorAll('button').forEach(x=>{const active=x===b;x.setAttribute('aria-selected',String(active));$(x.dataset.panel).hidden=!active})}));
const sections=[...document.querySelectorAll('main>section')],navLinks=[...document.querySelectorAll('.masthead nav a')];
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('read-progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';let active=sections[0];sections.forEach(s=>{if(s.getBoundingClientRect().top<150)active=s});const map={s3:'s2',s6:'s5'};navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+(map[active.id]||active.id)))}
window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();$('back-top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{threshold:.08});sections.forEach(s=>observer.observe(s))}
function setupHeroViews(field){
 const dots=[...field.querySelectorAll('.hero-dot')],empty=dots.pop(),axis=$('dot-axis'),tabs=[...document.querySelectorAll('.hero-views button')],speakers=['病友團體','立法委員','立法院幕僚','行政機關','總統','醫界','媒體'],years=Array.from({length:8},(_,i)=>String(2019+i));
 function reorder(view){
  const before=new Map([...dots,empty].map(b=>[b,b.getBoundingClientRect()]));
  tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  field.dataset.view=view;
  const labels=view==='speaker'?speakers:view==='time'?years:[];
  axis.hidden=!labels.length;axis.dataset.view=view;axis.replaceChildren(...labels.map(x=>{const s=document.createElement('span');s.textContent=x;return s}));
  const counts={};dots.forEach(b=>{b.style.gridColumn='';b.style.gridRow='';if(view!=='term'){const key=view==='speaker'?b.dataset.speaker:b.dataset.year;const col=labels.indexOf(key);counts[key]=(counts[key]||0)+1;b.style.gridColumn=String(Math.max(0,col)+1);b.style.gridRow=String(counts[key]);}});
  empty.style.gridColumn=view==='term'?'':String(labels.length);empty.style.gridRow=view==='term'?'':String(Math.max(1,...Object.values(counts))+1);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const b of [...dots,empty]){const last=b.getBoundingClientRect(),first=before.get(b);b.getAnimations().forEach(a=>a.cancel());b.animate([{transform:'translate('+(first.left-last.left)+'px,'+(first.top-last.top)+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.75,.25,1)'})}
 }
 tabs.forEach(b=>b.addEventListener('click',()=>reorder(b.dataset.view)));
}
