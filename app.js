'use strict';
const EN=document.documentElement.lang==='en';
const DICT={"癌友與癌症新藥的距離！癌友的用藥權益在哪裡？": "Distance between patients and new cancer drugs: Where are patients' rights and interests in medication access?", "癌症新藥相關法制問題之初探": "A preliminary study of legal issues relating to new cancer drugs", "癌防法闖關！13病友團體聯名呼籲設癌症新藥基金": "Cancer Control Act amendment: 13 patient groups call for a Cancer Drug Fund", "跨黨派立委支持「癌症新藥基金」 籲政府修訂癌症防治法": "Cross-party legislators support the Cancer Drug Fund and call for amendment of the Cancer Control Act", "百億癌症新藥基金 陳建仁：以暫時性支付為主": "NT$10 billion Cancer Drug Fund: Chen Chien-jen says temporary payment will predominate", "設置百億癌症基金及健康投資等事項專題報告（書面報告）": "Special report on establishing an NT$10 billion Cancer Drug Fund and health investment (written report)", "卓揆：…建立百億癌症新藥基金 落實健康臺灣目標": "Premier Cho: Establish an NT$10 billion Cancer Drug Fund to realize Healthy Taiwan", "癌症新藥基金上路首年 賴清德承諾：預算維持一定水位": "First year of the Cancer Drug Fund: Lai Ching-te pledges to maintain funding", "癌症新藥基金法制化 永續守護癌友生命線": "Statutory codification of the Cancer Drug Fund to sustainably protect patients' lifeline", "百億癌藥基金只編50億？病團、立委齊呼修法 讓癌友延續生機": "Only NT$5 billion for a NT$10 billion fund? Patient groups and legislators call for amendment", "總統強調政府對癌症防治已有完善規劃 盼立法院早日通過相關預算 以維護民眾健康福祉": "President emphasizes comprehensive cancer control planning and urges the Legislative Yuan to pass related budgets to protect health and well-being", "癌症新藥基金給付限期 病友憂斷炊": "Time-limited Cancer Drug Fund reimbursement raises patients' concerns", "未來行動｜TmCDF": "Future action — TmCDF", "台灣癌症基金會／賴威如": "Taiwan Cancer Foundation / Lai Wei-ru", "立法院法制局／楊盛旺": "Legislative Yuan Legal Bureau / Yang Sheng-wang", "環球生技月刊／吳培安": "Global Bio & Investment / Wu Pei-an", "中時新聞網／王家瑜": "China Times / Wang Chia-yu", "中央社／林敬殷": "Central News Agency / Lin Ching-yin", "衛生福利部": "Ministry of Health and Welfare (MOHW)", "行政院新聞傳播處": "Executive Yuan Department of Information Services", "公視新聞網／賴淑敏、蔣龍祥": "Public Television Service News / Lai Shu-min and Chiang Lung-hsiang", "Uho優活健康網／企劃部": "Uho Health / Planning Department", "信傳媒／陳稚華": "C Media / Chen Chih-hua", "總統府": "Presidential Office", "元氣網（聯合報）／蔡怡真等": "United Daily News Health / Tsai Yi-chen et al.", "台灣癌症基金會": "Taiwan Cancer Foundation", "撰稿者（台灣癌症基金會）": "Author (Taiwan Cancer Foundation)", "撰稿者（轉述民間團體）": "Author (reporting civil society groups)", "撰稿者": "Author", "記者敘述": "Reporter narrative", "病友團體": "Patient groups", "立委吳玉琴": "Legislator Wu Yu-chin", "立委王婉諭": "Legislator Wang Wan-yu", "行政院長陳建仁": "Premier Chen Chien-jen", "立委劉建國": "Legislator Liu Chien-kuo", "行政院長卓榮泰": "Premier Cho Jung-tai", "記者敘述（轉述民間團體）": "Reporter narrative (reporting civil society groups)", "副執行長蔡麗娟（台灣癌症基金會）": "Deputy CEO Tsai Li-chuan (Taiwan Cancer Foundation)", "病友小蕭": "Patient Hsiao", "立委廖偉翔": "Legislator Liao Wei-hsiang", "執行長張文震（台灣癌症基金會）": "CEO Chang Wen-chen (Taiwan Cancer Foundation)", "顧問丁旗源（東亞政經塾）": "Adviser Ting Chi-yuan (East Asia Political Economy Academy)", "總統（新聞稿敘述）": "President (press release narrative)", "台大醫院院長余忠仁": "NTU Hospital Superintendent Yu Chung-jen", "用藥權益": "rights and interests in medication access", "癌友權益": "cancer patients' rights and interests", "治療平權": "treatment equity", "法源": "legal basis", "修法": "legislative amendment", "癌症防治法": "Cancer Control Act", "暫時性支付": "temporary payment", "醫療平權": "healthcare equity", "法制化": "statutory codification", "病友權益": "patients' rights and interests", "新藥平權": "equity in new drug access", "作業原則": "Operational Guidelines", "健康權益": "health rights and interests", "民間團體建言提出設立癌症新藥基金構想，援引英國癌症藥物基金": "Civil society groups propose a Cancer Drug Fund, citing the UK Cancer Drugs Fund", "病友團體建議修正《癌症防治法》第16條，明定國家設置基金": "Patient groups propose amending Article 16 of the Cancer Control Act to require the state to establish a fund", "13個病友團體聯名呼籲設立癌症新藥基金": "Thirteen patient groups jointly call for a Cancer Drug Fund", "衛福部以新設基金的財源與疾病間公平為由，建議維持原條文": "MOHW recommends retaining existing provisions, citing funding sources and equity across diseases", "跨黨派立委召開記者會，呼籲修正《癌症防治法》": "Cross-party legislators hold a press conference calling for amendment of the Cancer Control Act", "總統參選人提出成立百億癌症新藥基金": "A presidential candidate proposes an NT$10 billion Cancer Drug Fund", "行政院長表示將在法制化作業上努力；衛福部長表示若只修《癌症防治法》，只處理了癌症": "The premier pledges efforts toward statutory codification; the MOHW minister notes that amending the Cancer Control Act alone would address only cancer", "行政院長表示基金以暫時性支付為主": "The premier says the fund will primarily use temporary payment", "衛福部表示將朝修正《癌症防治法》設立基金，並優先以公務預算撥入健保基金": "MOHW indicates that it will establish the fund by amending the Cancer Control Act, prioritizing public-budget transfers to National Health Insurance", "病友團體要求法制化；回覆問卷的59名立委中97%表示支持": "Patient groups demand statutory codification; 97% of 59 responding legislators support it", "行政院規劃2025年以公務預算挹注50億元，並研議修法": "The Executive Yuan plans an NT$5 billion public-budget allocation for 2025 and considers legislative amendment", "公務預算50億元專款上路": "The NT$5 billion public-budget allocation begins operating", "公告癌症新藥暫時性支付專款作業原則（給付協議以2至3年為原則）": "Operational Guidelines for the Temporary Payment Fund for New Cancer Drugs announced (agreements generally last two to three years)", "修正全民健康保險基金收支保管及運用辦法": "Regulations governing National Health Insurance fund receipts, expenditures, custody and utilization amended", "總統表示基金預算未來會維持一定水位": "The president states that the fund's budget will be maintained at a certain level", "2026年度預算再編列50億元": "NT$5 billion allocated again in the 2026 budget", "病友團體主張現行安排欠缺法源，要求基金入法": "Patient groups argue that the existing arrangement lacks a legal basis and call for statutory codification", "病友團體表示已獲106位立委連署支持基金法制化": "Patient groups announce that 106 legislators have signed in support of statutory codification", "立委批評預算連續兩年僅編50億元": "Legislators criticize the allocation of only NT$5 billion in two consecutive years", "衛福部稱修正後的辦法已確立「適法法源」，對17件修法草案均建議維持原條文": "MOHW states that amended regulations establish an adequate legal basis and recommends retaining existing provisions for all 17 bills", "總統將預算延宕的風險與病友的健康權益相連結": "The president links risks of budget delays to patients' health rights and interests", "病友團體憂慮暫時性支付屆期後，能否銜接健保常規給付": "Patient groups express concern about transition to regular National Health Insurance reimbursement upon expiry of temporary payment", "首批藥品陸續屆期，估計2027年最多15項藥品需銜接健保常規給付": "The first drugs approach expiry; up to 15 drugs are projected to require transition to regular reimbursement in 2027", "中央社（2019）": "Central News Agency (2019)", "羅承宗、施妤青（2024）": "Luo Cheng-tsung and Shih Yu-ching (2024)", "吳培安（2023）": "Wu Pei-an (2023)", "衛生福利部（2023）": "MOHW (2023)", "王家瑜（2023）": "Wang Chia-yu (2023)", "中央社（2023）": "Central News Agency (2023)", "林敬殷（2023）": "Lin Ching-yin (2023)", "林敬殷（2024）": "Lin Ching-yin (2024)", "衛生福利部（2024）": "MOHW (2024)", "中央社（2024）": "Central News Agency (2024)", "行政院（2024）": "Executive Yuan (2024)", "健保署（2025a）": "NHIA (2025a)", "衛生福利部（2025）": "MOHW (2025)", "公視新聞網（2025）": "PTS News (2025)", "曾以寧（2025）": "Tseng Yi-ning (2025)", "中央社（2025）": "Central News Agency (2025)", "優活健康網（2025）": "Uho Health (2025)", "陳稚華（2025）": "Chen Chih-hua (2025)", "總統府（2025）": "Presidential Office (2025)", "蔡怡真等人（2026）": "Tsai Yi-chen et al. (2026)", "羅盛典（2026）": "Luo Sheng-tien (2026)", "病友團體與立委（要求入法）": "Patient groups and legislators", "行政機關": "Administrative agencies", "總統與政治承諾": "President / commitments", "轉折前：要修法": "Before: amendment needed", "轉折後：不必修法": "After: no amendment needed", "病友／癌友權益": "Patients’ / cancer patients’ rights and interests", "平權（醫療・治療・新藥）": "Equity (healthcare, treatment, new drugs)", "平權": "equity", "健康權": "the right to health", "立法委員": "Legislators", "立法院幕僚": "Legislative Yuan staff", "總統": "President", "醫界": "Medical professionals", "媒體": "Media", "其他": "Other", "全部發話者": "All speakers", "全部用語": "All terms", "全部發話者": "All speaker groups", "看原文": "View source", "未載（附錄三：約2019）": "Undated (Appendix 3: ca. 2019)", "未載（附錄三：2026）": "Undated (Appendix 3: 2026)"};
const tr=x=>EN?(DICT[x]??x):x;
'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readCSV(input){
 const text=input.replace(/^\uFEFF/,''); let rows=[],row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}else if(!quoted&&c===','){row.push(cell);cell=''}else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell=''}else cell+=c}
 if(cell||row.length){row.push(cell);rows.push(row)}const header=rows.shift();return rows.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(header.map((k,i)=>[k,r[i]??''])));
}
async function data(name){const response=await fetch('data/'+name);if(!response.ok)throw Error(name);return readCSV(await response.text())}
function link(url,label='看原文'){try{const u=new URL(url);if(!['https:','http:'].includes(u.protocol))return esc(tr(label));return '<a href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(tr(label))+'</a>'}catch{return esc(tr(label))}}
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
function record(r){return '<article class="entry"><span class="badge '+(r['類別']==='權利'?'rights':'law')+'">'+(EN?esc(r['用語'])+' ('+esc(tr(r['用語']))+')':esc(r['用語']))+'</span><p>'+highlight(r['短句'],r['用語'])+'</p><div class="entry-meta">'+esc(tr(r['發話者']))+' ｜ '+esc(tr(r['日期']))+' ｜ '+esc(tr(r['標題']))+' ｜ '+link(r['網址'])+'</div></article>'}
function events(rows){rows.sort((a,b)=>a['日期'].localeCompare(b['日期']));$('event-list').innerHTML=rows.map(r=>'<article class="entry"><div class="entry-meta">'+esc(tr(r['日期']))+' ｜ '+esc(tr(r['路徑']))+'</div>'+(r['轉折標記']?'<span class="badge">'+esc(tr(r['轉折標記']))+'</span>':'')+'<p>'+esc(tr(r['事件']))+'</p>'+link(r['網址'])+'</article>').join('')}
function grid(rows,terms){
 const rights=terms.filter(r=>r['類別']==='權利'),cats=[...new Set(rows.slice().sort((a,b)=>+a['發話者排序']-+b['發話者排序']).map(r=>r['發話者類別']))],words=[...new Set(rows.slice().sort((a,b)=>+a['用語排序']-+b['用語排序']).map(r=>r['用語']))];
 let table='<table class="grid-table"><thead><tr><th>'+ (EN?'Term':'用語') +'</th>'+cats.map(c=>'<th>'+esc(tr(c))+'</th>').join('')+'</tr></thead><tbody>';
 words.forEach(w=>{table+='<tr><th class="row-label">'+(w==='健康權'?'<button data-word="健康權" aria-pressed="false">'+esc(tr('健康權'))+'</button>':esc(tr(w)))+'</th>';cats.forEach(c=>{const n=+(rows.find(r=>r['用語']===w&&r['發話者類別']===c)?.['出現次數']??0);table+='<td class="'+(n?'level'+Math.min(n,3):'zero')+'">'+(n||w==='健康權'?'<button aria-pressed="false" aria-label="'+esc(tr(w)+' '+tr(c)+' '+n+(EN?' occurrences':' 次'))+'" data-word="'+esc(w)+'" data-cat="'+esc(c)+'">'+(n||'—')+'</button>':'—')+'</td>'});table+='</tr>'});$('grid').innerHTML=table+'</tbody></table>';
 $('grid').addEventListener('click',e=>{const b=e.target.closest('button[data-word]');if(!b)return;$('grid').querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));const w=b.dataset.word,c=b.dataset.cat;if(w==='健康權'){$('grid-detail').innerHTML='<p><strong>'+(EN?'Absent from all 13 texts.':'13 份文本中皆未出現。')+'</strong></p>';return}const hits=rights.filter(r=>groupTerm(r['用語'])===w&&category(r)===c);$('grid-detail').innerHTML='<h3>'+esc(tr(w))+' · '+esc(tr(c))+' ('+hits.length+(EN?' records)':' 筆）')+'</h3>'+hits.map(record).join('')});
 for(const row of rows){const hits=rights.filter(r=>groupTerm(r['用語'])===row['用語']&&category(r)===row['發話者類別']);if(hits.length!==+row['出現次數'])console.error('grid mismatch',row,hits)}
}
function cards(terms){
 const sortDate=d=>{const y=d.match(/\d{4}/)?.[0]||'9999';return /^\d{4}/.test(d)?d:y+'-01-01'};
 const groups=Object.values(terms.reduce((m,r)=>((m[r['文本編號']]??=[]).push(r),m),{})).sort((a,b)=>sortDate(a[0]['日期']).localeCompare(sortDate(b[0]['日期'])));
 const fill=(id,label,values)=>$(id).innerHTML='<option value="">'+esc(tr(label))+'</option>'+values.map(x=>'<option value="'+esc(x)+'">'+esc(tr(x))+'</option>').join('');
 fill('speaker-filter','全部發話者',[...new Set(terms.map(category))].sort());fill('term-filter','全部用語',[...new Set(terms.map(r=>r['用語']))].sort());
 function render(){const c=$('speaker-filter').value,t=$('term-filter').value;const filtered=groups.filter(g=>g.some(r=>(!c||category(r)===c)&&(!t||r['用語']===t)));$('card-count').textContent=(EN?'Showing ':'顯示 ')+filtered.length+' / '+groups.length+(EN?' texts':' 份文本');$('cards').innerHTML=filtered.map(g=>{const r=g[0],tags=[...new Map(g.map(x=>[x['用語'],x])).values()];return '<details><summary><span class="card-meta">'+esc(tr(r['日期']))+' ｜ '+esc(tr(r['發布單位／作者']))+'</span><span class="card-title">'+esc(tr(r['標題']))+'</span><span class="card-topics">'+tags.map(x=>'<span class="badge '+(x['類別']==='權利'?'rights':'law')+'">'+esc(tr(x['用語']))+'</span>').join('')+'</span></summary><div class="entry">'+link(r['網址'],r['標題'])+'</div>'+g.map(record).join('')+'</details>'}).join('')}
 $('speaker-filter').addEventListener('change',render);$('term-filter').addEventListener('change',render);render()
}
const definitions={};document.querySelectorAll('#s9 tbody tr').forEach(r=>definitions[r.cells[0].textContent]=r.cells[1].textContent);
const tip=$('gloss-tip');let pinned=null;
function show(b){tip.textContent=definitions[tr(b.dataset.term)]||definitions[b.dataset.term];tip.hidden=false;const r=b.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(r.left,innerWidth-tip.offsetWidth-12))+'px';tip.style.top=(r.bottom+tip.offsetHeight+10>innerHeight?Math.max(8,r.top-tip.offsetHeight-8):r.bottom+8)+'px'}
document.querySelectorAll('.gloss').forEach(b=>{b.addEventListener('mouseenter',()=>show(b));b.addEventListener('mouseleave',()=>{if(!pinned)tip.hidden=true});b.addEventListener('focus',()=>show(b));b.addEventListener('blur',()=>{if(!pinned)tip.hidden=true});b.addEventListener('click',()=>{if(pinned===b){pinned=null;tip.hidden=true}else{pinned=b;show(b)}})});
document.addEventListener('click',e=>{if(!e.target.closest('.gloss')&&!e.target.closest('#gloss-tip')){pinned=null;tip.hidden=true}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=null;tip.hidden=true}});window.addEventListener('scroll',()=>{pinned=null;tip.hidden=true},{passive:true});
Promise.all([data('timeline_events.csv'),data('rights_terms_grid.csv'),data('terms.csv')]).then(([e,g,t])=>{events(e);grid(g,t);cards(t);hero(g,t);timeline(e);enhanceGrid();observeResearchCharts()}).catch(e=>{console.error(e);['event-list','grid','cards'].forEach(id=>$(id).textContent='資料讀取失敗，請確認以本機 HTTP Server 開啟。')});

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
  hits.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='hero-dot';b.style.setProperty('--dot',palette[k]);b.style.setProperty('--delay',i++*65+'ms');b.setAttribute('aria-label',tr(r['用語'])+' : '+tr(r['發話者']));b.dataset.speaker=category(r);b.dataset.year=r['日期'].match(/\d{4}/)?.[0]||'2026';b.dataset.order=String(i-1);b.addEventListener('click',()=>{$('hero-detail').hidden=false;$('hero-detail').innerHTML=record(r)});field.append(b)});
  let key=document.createElement('span');key.className='dot-key';key.innerHTML='<i style="--dot:'+palette[k]+'"></i>'+esc(tr(k==='平權（醫療・治療・新藥）'?'平權':k))+' '+hits.length;legend.append(key)
 }
 const b=document.createElement('button');b.type='button';b.className='hero-dot empty';b.style.setProperty('--delay',i*65+'ms');b.setAttribute('aria-label',(EN?'Right to health: 0 occurrences':'健康權 0 次'));b.addEventListener('click',()=>{$('hero-detail').hidden=false;$('hero-detail').innerHTML='<p>'+(EN?'Absent from all 13 texts.':'13 份文本中皆未出現。')+'</p>'});field.append(b);legend.insertAdjacentHTML('beforeend','<span class="dot-key"><i class="empty"></i>'+esc(tr('健康權'))+' 0</span>');setupHeroViews(field);
}
const NS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs={},text){const el=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));if(text!==undefined)el.textContent=text;return el}
function timeline(rows){
 const svg=$('timeline'),lanes=[...new Set(rows.slice().sort((a,b)=>a['路徑排序']-b['路徑排序']).map(r=>r['路徑']))],colors=['var(--blue)','var(--orange)','var(--green)'],selected=new Set(lanes),start=Date.UTC(2019,0,1),end=Date.UTC(2027,0,1),x=d=>170+(Date.parse(d)-start)/(end-start)*800,y=n=>79+n*72;
 const filters=$('lane-filters');const all=document.createElement('button');all.type='button';all.textContent=tr('全部發話者');all.setAttribute('aria-pressed','true');filters.append(all);const buttons=lanes.map((l,i)=>{const b=document.createElement('button');b.type='button';b.textContent=tr(l);b.setAttribute('aria-pressed','true');b.style.setProperty('--lane-color',colors[i]);filters.append(b);b.addEventListener('click',()=>{if(selected.has(l))selected.delete(l);else selected.add(l);render()});return b});all.onclick=()=>{lanes.forEach(l=>selected.add(l));render()};
 function render(){
  svg.replaceChildren();all.setAttribute('aria-pressed',String(selected.size===lanes.length));buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(selected.has(lanes[i]))));
  for(let year=2019;year<=2027;year++){const xx=x(year+'-01-01');svg.append(svgEl('line',{x1:xx,y1:33,x2:xx,y2:258,stroke:'var(--line)','stroke-dasharray':'2 4'}));svg.append(svgEl('text',{x:xx,y:280,'text-anchor':'middle',fill:'var(--ink)','font-size':13},year))}
  lanes.forEach((l,i)=>{const yy=y(i);svg.append(svgEl('line',{x1:170,x2:970,y1:yy,y2:yy,stroke:'var(--line)'}));const label=svgEl('text',{x:12,y:yy-7,fill:'var(--ink)','font-size':13});const parts=EN?(i===0?['Patient groups','and legislators']:i===2?['President','/ commitments']:[tr(l)]):l.includes('（')?l.split('（'):[l];label.append(svgEl('tspan',{x:12,dy:0},tr(parts[0])));if(parts[1])label.append(svgEl('tspan',{x:12,dy:19},(EN?'':'（')+parts[1]));svg.append(label)});
  const last=lanes.map(()=>[]);rows.forEach((r,j)=>{const lane=lanes.indexOf(r['路徑']);if(!selected.has(r['路徑']))return;const xx=x(r['日期']);let offset=0;while(last[lane].some(p=>Math.abs(p.x-xx)<17&&Math.abs(p.offset-offset)<16))offset=offset<=0?-offset+17:-offset;last[lane].push({x:xx,offset});const yy=y(lane)+offset,turn=r['轉折標記'];const group=svgEl('g',{class:'event-dot',tabindex:0,role:'button','aria-label':r['日期']+' '+tr(r['事件']),'data-event':j,'data-lane':lane,'data-turn':String(Boolean(turn))});group.append(svgEl('title',{},r['日期']+' | '+tr(r['事件'])));group.append(svgEl('circle',{cx:xx,cy:yy,r:13,fill:'transparent'}));group.append(svgEl('circle',{cx:xx,cy:yy,r:turn?8:6.5,fill:turn?'var(--orange)':colors[lane],stroke:'var(--wash)','stroke-width':1}));if(turn){const ty=lane===1?yy-30:yy-24;group.append(svgEl('line',{x1:xx,x2:xx,y1:yy-9,y2:ty+6,stroke:'var(--orange)'}));group.append(svgEl('text',{x:xx+(turn.includes('前')?-7:7),y:ty,'text-anchor':turn.includes('前')?'end':'start',fill:'var(--orange)','font-weight':700,'font-size':13},tr(turn)))}
   const preview=()=>{$('timeline-preview').textContent=r['日期']+' | '+tr(r['事件'])};group.addEventListener('mouseenter',preview);group.addEventListener('focus',preview);group.addEventListener('click',()=>{preview();$('event-detail').innerHTML='<article class="entry"><div class="entry-meta">'+esc(tr(r['日期']))+' ｜ '+esc(tr(r['路徑']))+'</div>'+(turn?'<span class="badge rights">'+esc(tr(turn))+'</span>':'')+'<p>'+esc(tr(r['事件']))+'</p>'+link(r['網址'])+'</article>'});group.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();group.dispatchEvent(new Event('click'))}});svg.append(group)
  })
 }
 render()
}
function enhanceGrid(){
 const g=$('grid'),drawer=$('grid-drawer'),row=g.querySelector('tbody tr');if(row){row.querySelector('th button').insertAdjacentHTML('beforeend','<small class="zero-count">'+(EN?'0 occurrences':'0 次')+'</small>')}
 function clear(){g.querySelectorAll('.grid-hover').forEach(x=>x.classList.remove('grid-hover'))}
 function light(cell){clear();if(!cell)return;const index=cell.cellIndex;[...cell.parentElement.cells].forEach(x=>x.classList.add('grid-hover'));g.querySelectorAll('tr').forEach(r=>r.cells[index]?.classList.add('grid-hover'))}
 g.addEventListener('pointerover',e=>light(e.target.closest('td,th')));g.addEventListener('pointerleave',clear);g.addEventListener('focusin',e=>light(e.target.closest('td,th')));g.addEventListener('focusout',clear);
 g.addEventListener('click',e=>{if(e.target.closest('button[data-word]')){drawer.showModal();document.body.style.overflow='hidden'}});drawer.querySelector('.drawer-close').onclick=()=>drawer.close();drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}});drawer.addEventListener('close',()=>{document.body.style.overflow=''})
}
document.querySelectorAll('.viz-tabs').forEach(tabs=>tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-panel]');if(!b)return;tabs.querySelectorAll('button').forEach(x=>{const active=x===b;x.setAttribute('aria-selected',String(active));$(x.dataset.panel).hidden=!active})}));
const sections=[...document.querySelectorAll('main>section')],navLinks=[...document.querySelectorAll('.masthead nav a')];
let lastNavActive=null;
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('read-progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';let active=sections[0];const threshold=(document.querySelector('.masthead')?.getBoundingClientRect().bottom||80)+25;sections.forEach(s=>{if(s.getBoundingClientRect().top<threshold)active=s});const map={s3:'s2',s6:'s5'},activeHash='#'+(map[active.id]||active.id),index=navLinks.findIndex(a=>a.hash===activeHash);navLinks.forEach((a,i)=>{a.classList.toggle('active',i===index);a.classList.toggle('nav-past',i<index);a.classList.toggle('nav-next',i===index+1);if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});if(index!==lastNavActive&&index>=0){lastNavActive=index;const a=navLinks[index],nav=a.parentElement;const r=a.getBoundingClientRect(),nr=nav.getBoundingClientRect();if(r.left<nr.left||r.right>nr.right)nav.scrollTo({left:a.offsetLeft-nav.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:'auto'})}}
window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();$('back-top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
// Scroll choreography: titles respond to the actual reading position, while
// selected editorial exhibits and data marks unfold when they enter the view.
// Body copy, layout and coordinates of data marks are left untouched.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const chapterLabels=[];
const chapterGates=[...document.querySelectorAll('.chapter-gate')].map(gate=>({gate,start:gate.dataset.gateStart.split(',').map(Number),end:gate.dataset.gateEnd.split(',').map(Number)}));
const motionFeatures=new Map();
sections.forEach(section=>{
 const label=section.querySelector('.eyebrow:not(.hero-kicker)');
 if(label?.nextElementSibling?.tagName==='H2'){label.classList.add('scroll-chapter');chapterLabels.push(label)}
});
let chapterFrame=0;
function renderReadingRhythm(){
 chapterFrame=0;
 if(reducedMotion.matches)return;
 const height=window.innerHeight;
 const inquiry=document.querySelector('.research-inquiry-transition');
 if(inquiry&&inquiry.getClientRects().length){const top=inquiry.getBoundingClientRect().top;const q=Math.max(0,Math.min(1,(height*.96-top)/(height*.48)));inquiry.style.setProperty('--inquiry-dash',String(1-q));inquiry.style.setProperty('--inquiry-label',String(Math.max(0,(q-.25)/.75)));}

 // A compact chapter interlude opens toward the next topic as it is crossed.
 // Movement follows the reader's position rather than an arbitrary timer.
 for(const {gate,start,end} of chapterGates){
  const top=gate.getBoundingClientRect().top;
  const q=Math.max(0,Math.min(1,(height*.95-top)/(height*.55)));
  gate.style.setProperty('--gate-old-opacity',(.90-.32*q).toFixed(3));
  gate.style.setProperty('--gate-old-shift',(-13*q).toFixed(1)+'px');
  // Cumulatively reconstruct the same A1.5 curves used in the introduction.
  // These fractions control how a line is drawn; they are not research metrics.
  const [law,rights,wash,center]=start.map((v,i)=>v+(end[i]-v)*q);
  gate.style.setProperty('--gate-law-dash',(1-law).toFixed(3));
  gate.style.setProperty('--gate-rights-dash',(1-rights).toFixed(3));
  gate.style.setProperty('--gate-law-alpha',Math.min(1,law*12).toFixed(3));
  gate.style.setProperty('--gate-rights-alpha',Math.min(1,rights*12).toFixed(3));
  gate.style.setProperty('--gate-wash-alpha',wash.toFixed(3));
  gate.style.setProperty('--gate-center-alpha',center.toFixed(3));
  gate.style.setProperty('--gate-new-opacity',(.20+.80*q).toFixed(3));
  gate.style.setProperty('--gate-reveal',((1-q)*96).toFixed(1)+'%');
 }
 // The heading itself does not move the marker used to compute progress.
 for(const label of chapterLabels){
  const top=label.getBoundingClientRect().top;
  const p=Math.max(0,Math.min(1,(height*.94-top)/(height*.37)));
  label.style.setProperty('--chapter-rule',String(.08+.92*p));
  const heading=label.nextElementSibling;
  heading.style.setProperty('--chapter-lift',((1-p)*25).toFixed(1)+'px');
  heading.style.setProperty('--chapter-alpha',(.38+.62*p).toFixed(3));
 }
 // Each exhibit uses the group's stable position. Individual rows follow a
 // small stagger in the same scroll interval, so the animation can be read
 // at the visitor's own pace and reversed naturally.
 for(const [group,items] of motionFeatures){
  const top=group.getBoundingClientRect().top;
  const p=Math.max(0,Math.min(1,(height*.96-top)/(height*.48)));
  const spread=.14*(items.length-1);
  items.forEach((item,i)=>{
   const q=Math.max(0,Math.min(1,p*(1+spread)-i*.14));
   item.style.setProperty('--exhibit-alpha',(.22+.78*q).toFixed(3));
   item.style.setProperty('--exhibit-lift',((1-q)*32).toFixed(1)+'px');
   item.style.setProperty('--exhibit-rule',String(.08+.92*q));
  });
 }
}
function queueReadingRhythm(){if(!chapterFrame)chapterFrame=requestAnimationFrame(renderReadingRhythm)}
window.addEventListener('scroll',queueReadingRhythm,{passive:true});
window.addEventListener('resize',queueReadingRhythm);
document.querySelector('.intro-summary')?.addEventListener('toggle',()=>{progress();queueReadingRhythm()});
function resetMotion(el){
 el.classList.remove('motion-art-in','motion-feature-in','motion-data-in');
 el.querySelectorAll('.motion-point-in,.motion-item-in').forEach(item=>item.classList.remove('motion-point-in','motion-item-in'));
}
function replayMotion(el){
 if(reducedMotion.matches)return;
 const kind=el.dataset.motionKind;
 if(kind==='art')el.classList.add('motion-art-in');
 else if(kind==='timeline'){
  el.querySelectorAll('.event-dot').forEach((dot,i)=>{dot.style.setProperty('--motion-delay',Math.min(i,22)*31+'ms');dot.classList.add('motion-point-in')});
  el.classList.add('motion-data-in');
 }else if(kind==='grid'){
  el.querySelectorAll('tbody tr').forEach((row,i)=>row.querySelectorAll('td.level1,td.level2,td.level3').forEach(cell=>{cell.style.setProperty('--motion-delay',i*115+'ms');cell.classList.add('motion-point-in')}));
  el.classList.add('motion-data-in');
 }
}
// Exit completely before rearming, so a small scroll or an interaction will
// not restart a running animation; returning to a previous exhibit will.
const visibleMotion=new WeakSet();
const motionObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries){
  const el=entry.target;
  if(entry.isIntersecting&&entry.intersectionRatio>=.12){
   if(!visibleMotion.has(el)){visibleMotion.add(el);replayMotion(el)}
  }else if(!entry.isIntersecting&&visibleMotion.has(el)){
   visibleMotion.delete(el);resetMotion(el);
  }
 }
},{threshold:[0,.12],rootMargin:'0px 0px -9% 0px'}):null;
function observeScrollCue(el,kind){if(!el||!motionObserver)return;el.dataset.motionKind=kind;motionObserver.observe(el)}
observeScrollCue(document.querySelector('.legitimation-study'),'art');
for(const [selector,itemSelector] of [
 ['.objectives-display','.objective-row'],['.research-observations','.evidence-observation'],
 ['.research-links','.study-link'],['.typographic-steps',':scope > div'],
 ['.funding-figure','.route-path'],['.argument-figure','.burden-row'],['.scope-figure','.scope-row']
]){
 const group=document.querySelector(selector);if(!group)continue;
 const items=[...group.querySelectorAll(itemSelector)];if(!items.length)continue;
 group.classList.add('scroll-exhibit');group.dataset.motionKind='feature';items.forEach(item=>item.classList.add('scroll-exhibit-item'));motionFeatures.set(group,items);
}
renderReadingRhythm();
function observeResearchCharts(){observeScrollCue($('timeline-scroll'),'timeline');observeScrollCue($('grid'),'grid');queueReadingRhythm()}
reducedMotion.addEventListener('change',()=>{
 if(reducedMotion.matches)document.querySelectorAll('[data-motion-kind]').forEach(resetMotion);
 else queueReadingRhythm();
});
function setupHeroViews(field){
 const dots=[...field.querySelectorAll('.hero-dot')],empty=dots.pop(),axis=$('dot-axis'),tabs=[...document.querySelectorAll('.hero-views button')],speakers=['病友團體','立法委員','立法院幕僚','行政機關','總統','醫界','媒體'],years=Array.from({length:8},(_,i)=>String(2019+i));
 function reorder(view){
  const before=new Map([...dots,empty].map(b=>[b,b.getBoundingClientRect()]));
  tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  field.dataset.view=view;
  const labels=view==='speaker'?speakers:view==='time'?years:[];
  axis.hidden=!labels.length;axis.dataset.view=view;axis.replaceChildren(...labels.map(x=>{const s=document.createElement('span');s.textContent=tr(x);return s}));
  const counts={};dots.forEach(b=>{b.style.gridColumn='';b.style.gridRow='';if(view!=='term'){const key=view==='speaker'?b.dataset.speaker:b.dataset.year;const col=labels.indexOf(key);counts[key]=(counts[key]||0)+1;b.style.gridColumn=String(Math.max(0,col)+1);b.style.gridRow=String(counts[key]);}});
  empty.style.gridColumn=view==='term'?'':String(labels.length);empty.style.gridRow=view==='term'?'':String(Math.max(1,...Object.values(counts))+1);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const b of [...dots,empty]){b.getAnimations().forEach(a=>a.cancel());b.animate([{opacity:.5},{opacity:1}],{duration:180})}
 }
 tabs.forEach(b=>b.addEventListener('click',()=>reorder(b.dataset.view)));
}
