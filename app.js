const $ = id => document.getElementById(id);
let records = [], analysis = null, demo = true;
const el = (name, text, cls) => {const e=document.createElement(name); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;};
function score(t){return Math.round(t.reach*t.impact*t.confidence/t.effort*100)/100;}
function refreshScores(){analysis.themes.forEach(t=>{t.score=score(t); $('score-'+t.theme).textContent=t.score.toFixed(2);}); $('top').textContent=[...analysis.themes].sort((a,b)=>b.score-a.score)[0]?.theme||"—";}
function options(id, values, all){$(id).replaceChildren(new Option(all,''),...values.map(x=>new Option(x,x)));}
function render(){
  $('total').textContent=analysis.feedback.length; $('count').textContent=analysis.themes.length;
  $('negative').textContent=Math.round(100*analysis.feedback.filter(x=>x.sentiment==='Negative').length/analysis.feedback.length)+'%';
  options('theme',analysis.themes.map(t=>t.theme),'All themes'); options('source',[...new Set(analysis.feedback.map(x=>x.source))],'All sources');
  $('themes').replaceChildren();
  analysis.themes.forEach(t=>{
    const tr=el('tr'), name=el('td'), btn=el('button',t.theme);
    btn.addEventListener('click',()=>{$('theme').value=t.theme; renderEvidence();});
    name.append(btn);tr.append(name,el('td',t.reach));
    for(const [k,min,max,step] of [['impact',0,3,.25],['confidence',0,1,.05],['effort',.25,100,.25]]){
      const td=el('td'),field=el('input');field.type='number';field.min=min;field.max=max;field.step=step;field.value=t[k];field.setAttribute('aria-label',t.theme+' '+k);
      field.addEventListener('change',()=>{const v=field.value===''?NaN:Number(field.value); if(Number.isFinite(v)&&v>=min&&v<=max){t[k]=v;refreshScores();}else field.value=t[k];});td.append(field);tr.append(td);
    }
    const out=el('td');out.id='score-'+t.theme;tr.append(out);$('themes').append(tr);
  });
  refreshScores();renderEvidence();
}
function renderEvidence(){
  if(!analysis)return;
  const rows=analysis.feedback.filter(x=>(!$('theme').value||x.theme===$('theme').value)&&(!$('source').value||x.source===$('source').value));
  $('evidence').replaceChildren();
  if(!rows.length)$('evidence').append(el('p','No matching feedback.'));
  rows.forEach(x=>{const d=el('div',undefined,'feedback');d.append(el('span',x.source,'tag'),el('span',x.theme,'tag'),el('span',x.sentiment,'tag '+x.sentiment),el('p',x.text));$('evidence').append(d);});
}
async function run(){
  $('refresh').disabled=true;$('sample').disabled=true;$('file').disabled=true;$('status').textContent='Analyzing feedback…';
  try{
    const mode=$('mode').value;
    if(mode==='ai'&&!window.confirm('AI mode sends feedback text and source labels to the configured OpenAI service. Continue only with approved or synthetic data.')){ $('status').textContent='AI classification canceled.';return;}
    const response=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({feedback:records,mode})});
    const body=await response.json();if(!response.ok)throw Error(body.error||'Analysis failed.');
    analysis=body;render();$('status').textContent=(demo?'Synthetic demo data':'Imported data')+' · '+body.mode+' classification';
  }catch(e){$('status').textContent=e.message;}finally{$('refresh').disabled=false;$('sample').disabled=false;$('file').disabled=false;}
}
async function loadSample(){const r=await fetch('/sample.json');records=await r.json();demo=true;$('mode').value='offline';$('mode').dispatchEvent(new Event('change'));await run();}
$('file').addEventListener('change',async e=>{try{if(!e.target.files.length)return;const f=e.target.files[0];if(f.size>500000)throw Error('File exceeds 500 KB.');records=JSON.parse(await f.text());demo=false;await run();}catch(err){$('status').textContent='Import failed: '+err.message;}});
$('mode').addEventListener('change',()=>{$('mode-note').textContent=$('mode').value==='ai'?'AI mode transmits feedback to OpenAI; do not use sensitive data.':'Offline mode never sends feedback externally.';});
$('refresh').addEventListener('click',run);$('sample').addEventListener('click',()=>loadSample().catch(e=>$('status').textContent=e.message));
$('theme').addEventListener('change',renderEvidence);$('source').addEventListener('change',renderEvidence);
$('export').addEventListener('click',()=>{if(!analysis)return;const cols=['theme','reach','impact','confidence','effort','score'];const csv=[cols.join(','),...analysis.themes.map(t=>cols.map(k=>t[k]).join(','))].join('\n');const u=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=el('a');a.href=u;a.download='signal-priorities.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
loadSample().catch(e=>$('status').textContent=e.message);
