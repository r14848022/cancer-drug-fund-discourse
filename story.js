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
 const mobile=matchMedia('(max-width: 700px)');
 let mobileLayout=false;
 const moves=[],inlineBlocks=[];
 // Move the actual visual nodes, preserving existing links, listeners and desktop markup.
 function inlineAt(story,step,nodes){
  const candidates=[...story.querySelectorAll('.story-copy [data-story-step="'+step+'"]')];
  const marker=candidates[candidates.length-1];
  const present=nodes.filter(Boolean);if(!marker||!present.length)return;
  const box=document.createElement('div');box.className='story-visual story-inline';
  marker.before(box);inlineBlocks.push(box);
  for(const node of present){
   const anchor=document.createComment('desktop-visual-position');
   node.before(anchor);moves.push([node,anchor]);box.append(node);
  }
 }
 function layoutMobile(){
  if(mobile.matches===mobileLayout)return;
  mobileLayout=mobile.matches;
  if(!mobileLayout){
   moves.splice(0).reverse().forEach(([node,anchor])=>anchor.replaceWith(node));
   inlineBlocks.splice(0).forEach(box=>box.remove());
   stories.forEach(s=>s.classList.remove('story-mobile'));
   return;
  }
  stories.forEach(story=>{
   const original=story.querySelector(':scope > .story-visual'),n=Number(story.dataset.story);
   if(!original)return;
   story.classList.add('story-mobile');
   const q=sel=>original.querySelector(sel);
   const head=[q('.viz-kicker'),q('.infographic h3')],caption=q('.viz-caption');
   if(n===1){for(let i=0;i<4;i++)inlineAt(story,i,[q('[data-panel-step="'+i+'"]')]);}
   else if(n===2){inlineAt(story,0,[...head,q('[data-lit="0"]')]);inlineAt(story,1,[q('[data-lit="1"]')]);inlineAt(story,2,[q('[data-lit="2"]')]);inlineAt(story,3,[q('[data-lit="3"]'),caption]);}
   else if(n===3||n===4||n===7){
    const total=n===7?4:3;
    for(let i=0;i<total;i++){
     const node=q('[data-lit="'+i+'"]');
     inlineAt(story,i,[...(i===0?head:[]),node,...(i===total-1?[caption]:[])]);
    }
   }
   story.querySelectorAll('.story-inline [data-lit]').forEach(p=>p.classList.remove('lit'));
  });
 }
 layoutMobile();

 function current(points,y){let i=0;points.forEach(p=>{if(p.getBoundingClientRect().top<=y)i=Number(p.dataset.storyStep??p.dataset.chartStage)});return i}
 function chart(section,stage){const n=section.id==='s5'?5:6;if(n===5){
 const dots=[...section.querySelectorAll('.event-dot')];if(!dots.length)return;
 dots.forEach(d=>{const a=d.getAttribute('aria-label')||'',date=a.slice(0,10),row=Number(d.dataset.lane),turn=d.dataset.turn==='true';const on=stage<0?true:stage===0?row===0:stage===1?turn:stage===2?date.startsWith('2025-01'):stage===3?date==='2025-09-30'||date==='2025-11-13':true;d.classList.toggle('chart-stage-muted',!on)});
 }else{section.querySelectorAll('.grid-table tbody tr').forEach((r,i)=>{r.classList.toggle('chart-stage-muted',stage===0?i!==0:stage===1?i===0:false);r.classList.toggle('chart-stage-focus',stage===0?i===0:stage===1?i>0:false)});section.querySelectorAll('.grid-table thead th').forEach((c,i)=>c.classList.toggle('chart-stage-focus',stage===2&&i>0))}
 }
 function refresh(){root.style.setProperty('--mast-height',document.querySelector('.masthead').getBoundingClientRect().height+'px');layoutMobile();if(mobile.matches){charts.forEach(s=>chart(s,-1));return;}const y=innerHeight*.48;
 stories.forEach(s=>{const i=current([...s.querySelectorAll('[data-story-step]')],y);s.querySelectorAll('[data-panel-step]').forEach(p=>p.classList.toggle('active',+p.dataset.panelStep===Math.min(i,3)));s.querySelectorAll('[data-lit]').forEach(p=>p.classList.toggle('lit',+p.dataset.lit===i||s.dataset.story==='4'&&+p.dataset.lit<=i))});
 charts.forEach(s=>{const pts=[...s.querySelectorAll('[data-chart-stage]')];if(!pts.length)return;chart(s,pts[0].getBoundingClientRect().top>y?-1:current(pts,y))})}
 let queued=false;function queue(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}}
 const observer=new IntersectionObserver(queue,{threshold:[0,.1,.5,1]});document.querySelectorAll('[data-story-step],[data-chart-stage]').forEach(p=>observer.observe(p));window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);mobile.addEventListener('change',queue);new MutationObserver(queue).observe(document.getElementById('timeline'),{childList:true});new MutationObserver(queue).observe(document.getElementById('grid'),{childList:true});refresh();
 function closeReferences(){document.querySelectorAll('#s10 details').forEach(d=>{d.open=false});}
 if(location.hash==='#s10')closeReferences();
 window.addEventListener('hashchange',()=>{if(location.hash==='#s10')closeReferences()});
 document.querySelectorAll('a[href="#s10"]').forEach(a=>a.addEventListener('click',closeReferences));
 Promise.all([data('terms.csv'),data('timeline_events.csv')]).then(([terms,events])=>{
 const unique=(rows,key)=>[...new Map(rows.filter(r=>r[key]).map(r=>[r[key],r])).values()];
 $('ref-texts').innerHTML=unique(terms,'文本編號').map(r=>'<li>'+esc(tr(r['發布單位／作者']))+'（'+esc(tr(r['日期']))+'）。'+esc(r['標題'])+(EN?' ['+esc(tr(r['標題']))+']':'')+'。'+link(r['網址'],r['網址'])+'</li>').join('');
 $('ref-events').innerHTML=unique(events,'網址').map(r=>'<li>'+esc(tr(r['來源']))+'。'+link(r['網址'],r['網址'])+'</li>').join('');
 });
})();
