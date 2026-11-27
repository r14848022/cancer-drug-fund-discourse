'use strict';
(()=>{
 const root=document.documentElement,media=matchMedia('(prefers-color-scheme: dark)'),theme=document.getElementById('theme-toggle');
 const saved=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 function setTheme(v){root.dataset.theme=v;theme.textContent=v==='dark'?'☀':'☾';theme.setAttribute('aria-pressed',String(v==='dark'))}
 setTheme(saved('cdf-theme')||(media.matches?'dark':'light'));media.addEventListener('change',()=>{if(!saved('cdf-theme'))setTheme(media.matches?'dark':'light')});
 theme.onclick=()=>{const v=root.dataset.theme==='dark'?'light':'dark';save('cdf-theme',v);setTheme(v)};
 const lang=document.getElementById('lang-toggle');
 lang.onclick=()=>{const en=root.lang==='en';save('cdf-lang',en?'zh':'en');location.href=(en?'index.html':'en.html')+location.hash};
 if(root.lang==='en')save('cdf-lang','en');
 if(root.lang!=='en'&&saved('cdf-lang')==='en')location.replace('en.html'+location.hash);
 const stories=[...document.querySelectorAll('.story-grid')],charts=[...document.querySelectorAll('#s5,#s6')];
 function current(points,y){let i=0;points.forEach(p=>{if(p.getBoundingClientRect().top<=y)i=Number(p.dataset.storyStep??p.dataset.chartStage)});return i}
 function chart(section,stage){const n=section.id==='s5'?5:6;if(n===5){
 const dots=[...section.querySelectorAll('.event-dot')];if(!dots.length)return;
 dots.forEach(d=>{const a=d.getAttribute('aria-label')||'',date=a.slice(0,10),row=Number(d.dataset.lane),turn=d.dataset.turn==='true';const on=stage<0?true:stage===0?row===0:stage===1?turn:stage===2?date.startsWith('2025-01'):stage===3?date==='2025-09-30'||date==='2025-11-13':true;d.classList.toggle('chart-stage-muted',!on)});
 }else{section.querySelectorAll('.grid-table tbody tr').forEach((r,i)=>{r.classList.toggle('chart-stage-muted',stage===0?i!==0:stage===1?i===0:false);r.classList.toggle('chart-stage-focus',stage===0?i===0:stage===1?i>0:false)});section.querySelectorAll('.grid-table thead th').forEach((c,i)=>c.classList.toggle('chart-stage-focus',stage===2&&i>0))}
 }
 function refresh(){root.style.setProperty('--mast-height',document.querySelector('.masthead').getBoundingClientRect().height+'px');const y=innerHeight*(innerWidth<=700?.72:.48);
 stories.forEach(s=>{const i=current([...s.querySelectorAll('[data-story-step]')],y);s.querySelectorAll('[data-panel-step]').forEach(p=>p.classList.toggle('active',+p.dataset.panelStep===Math.min(i,3)));s.querySelectorAll('[data-lit]').forEach(p=>p.classList.toggle('lit',+p.dataset.lit===i||s.dataset.story==='4'&&+p.dataset.lit<=i))});
 charts.forEach(s=>{const pts=[...s.querySelectorAll('[data-chart-stage]')];if(!pts.length)return;chart(s,pts[0].getBoundingClientRect().top>y?-1:current(pts,y))})}
 let queued=false;function queue(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}}
 const observer=new IntersectionObserver(queue,{threshold:[0,.1,.5,1]});document.querySelectorAll('[data-story-step],[data-chart-stage]').forEach(p=>observer.observe(p));window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);new MutationObserver(queue).observe(document.getElementById('timeline'),{childList:true});new MutationObserver(queue).observe(document.getElementById('grid'),{childList:true});refresh();
 Promise.all([data('terms.csv'),data('timeline_events.csv')]).then(([terms,events])=>{
 const unique=(rows,key)=>[...new Map(rows.filter(r=>r[key]).map(r=>[r[key],r])).values()];
 $('ref-texts').innerHTML=unique(terms,'文本編號').map(r=>'<li>'+esc(tr(r['發布單位／作者']))+'（'+esc(tr(r['日期']))+'）。'+esc(r['標題'])+(EN?' ['+esc(tr(r['標題']))+']':'')+'。'+link(r['網址'],r['網址'])+'</li>').join('');
 $('ref-events').innerHTML=unique(events,'網址').map(r=>'<li>'+esc(tr(r['來源']))+'。'+link(r['網址'],r['網址'])+'</li>').join('');
 });
})();
