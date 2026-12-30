'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const statusNames={analysis:'Em análise',pending:'Pendência',approved:'Aprovada',denied:'Recusada'}, statusMarks={analysis:'◷',pending:'!',approved:'✓',denied:'×'};
const eventNames={submission:'Envio da proposta',assignment:'Responsável',decision:'Decisão',resubmission:'Reenvio'};
const priorityNames={high:'Alta',normal:'Normal'};
const stamp=()=>new Date().toISOString();
const event=(type,message,actor='Analista demo',time=stamp())=>({type,message,actor,time});
const seed=()=>[
 ['LT-1048','Marina A.',5000,12,'analysis','high','Analista demo', '2026-12-29T12:30:00Z'],
 ['LT-1047','André B.',8500,18,'pending','high','Analista demo', '2026-12-29T11:10:00Z'],
 ['LT-1046','Sofia C.',3000,6,'approved','normal','Analista demo','2026-12-29T10:42:00Z'],
 ['LT-1045','Gabriel D.',6000,12,'analysis','normal','', '2026-12-29T10:15:00Z'],
 ['LT-1044','Laura E.',4000,12,'denied','normal','Analista demo','2026-12-29T09:45:00Z'],
 ['LT-1043','Pedro F.',12000,18,'analysis','high','', '2026-12-28T20:00:00Z'],
 ['LT-1042','Clara G.',2500,6,'approved','normal','Analista demo','2026-12-28T19:30:00Z'],
 ['LT-1041','Rafael H.',10000,18,'pending','normal','Analista demo','2026-12-28T18:40:00Z'],
 ['LT-1040','Isabela I.',4500,12,'analysis','normal','', '2026-12-28T17:00:00Z'],
 ['LT-1039','Lucas J.',7000,18,'approved','normal','Analista demo','2026-12-28T15:50:00Z']
].map(([id,name,amount,term,status,priority,assignee,created])=>{
 const history=[event('submission','Proposta recebida pelo sistema.','Cliente demo',created)];
 if(assignee)history.push(event('assignment','Proposta atribuída ao analista demonstrativo.',assignee,created));
 if(status==='pending')history.push(event('decision','Pendência: revisar a documentação demonstrativa.',assignee,created));
 if(status==='approved')history.push(event('decision','Aprovada na análise demonstrativa.',assignee,created));
 if(status==='denied')history.push(event('decision','Recusada na análise demonstrativa.',assignee,created));
 return{id,name,amount,term,status,priority,assignee,created,history};
});
let proposals=seed(), amount=5000,term=12,step=0,clientId=null,selected=proposals[0].id,reason='',activeView='queue',page=1;
const perPage=6, checkedIds=new Set();
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function badge(s){return '<span class="status '+s+'">'+statusMarks[s]+' '+statusNames[s]+'</span>';}
function dateFmt(s){return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}).format(new Date(s));}
function costs(a=amount,t=term){const rate=.018;const part=a*rate/(1-Math.pow(1+rate,-t));return{part,total:part*t};}
function summary(){const c=costs();return '<div class="summary"><div class="row"><span>Parcela ilustrativa</span><strong>'+money(c.part)+'</strong></div><div class="row"><span>Total ilustrativo</span><strong>'+money(c.total)+'</strong></div><small>Taxa fictícia de 1,8% ao mês. Sem tarifas ou tributos, não é uma oferta de crédito.</small></div>';}
function announce(s){$('#announce').textContent=s;}
function addEvent(p,type,message,actor){p.history.push(event(type,message,actor));}
function clientRender(focus=false){
 $('#steps').innerHTML=Array.from({length:4},(_,i)=>'<span class="'+(i<=step?'active':'')+'"></span>').join('');
 const el=$('#client-content');
 if(step===0){el.innerHTML='<span class="eyebrow">Etapa 1 de 4 · Simulação</span><h2 tabindex="-1">Quanto você precisa?</h2><label for="amount">Valor pretendido</label><div class="amount" id="amount-text">'+money(amount)+'</div><input id="amount" type="range" min="1000" max="15000" step="500" value="'+amount+'" aria-valuetext="'+money(amount)+'"><div class="row muted"><small>R$ 1.000</small><small>R$ 15.000</small></div><label id="term-label">Em quantos meses?</label><div class="terms" role="group" aria-labelledby="term-label">'+[6,12,18].map(n=>'<button data-term="'+n+'" aria-pressed="'+(term===n)+'">'+n+' meses</button>').join('')+'</div><div id="summary">'+summary()+'</div><button id="next" class="primary full">Revisar condições →</button>';
 $('#amount').oninput=e=>{amount=Number(e.target.value);$('#amount-text').textContent=money(amount);e.target.setAttribute('aria-valuetext',money(amount));$('#summary').innerHTML=summary();};
 el.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{term=Number(b.dataset.term);el.querySelectorAll('[data-term]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#summary').innerHTML=summary();});
 $('#next').onclick=()=>{step=1;clientRender(true);};
 }else if(step===1){el.innerHTML='<span class="eyebrow">Etapa 2 de 4 · Revisão</span><h2 tabindex="-1">Confira a simulação.</h2><div class="summary"><div class="row"><span>Valor</span><strong>'+money(amount)+'</strong></div><div class="row"><span>Prazo</span><strong>'+term+' meses</strong></div></div>'+summary()+'<p class="muted">Nenhuma contratação será realizada neste ambiente.</p><div class="actions"><button class="secondary" id="prev">Voltar</button><button class="primary" id="next">Continuar →</button></div>';$('#prev').onclick=()=>{step=0;clientRender(true)};$('#next').onclick=()=>{step=2;clientRender(true)};
 }else if(step===2){el.innerHTML='<span class="eyebrow">Etapa 3 de 4 · Validação</span><h2 tabindex="-1">Validação demonstrativa.</h2><p class="muted">Neste protótipo não solicitamos documento, biometria ou dados pessoais reais.</p><div class="checks"><label><input type="checkbox" id="check1">Simular a verificação de identidade.</label><label><input type="checkbox" id="check2">Entendi que essa solicitação é fictícia.</label></div><div class="actions"><button class="secondary" id="prev">Voltar</button><button class="primary" id="next" disabled>Enviar proposta →</button></div>';$('#prev').onclick=()=>{step=1;clientRender(true)};const gate=()=>$('#next').disabled=!($('#check1').checked&&$('#check2').checked);$('#check1').onchange=gate;$('#check2').onchange=gate;$('#next').onclick=()=>{clientId='LT-'+(Math.max(1048,...proposals.map(p=>Number(p.id.split('-')[1])))+1);proposals.unshift({id:clientId,name:'Cliente demo',amount,term,status:'analysis',priority:'normal',assignee:'',created:stamp(),history:[event('submission','Proposta enviada pelo aplicativo.','Cliente demo')]});selected=clientId;step=3;clientRender(true);announce('Proposta '+clientId+' enviada para análise.');};
 }else{const p=proposals.find(x=>x.id===clientId);if(!p){step=0;return clientRender(focus)}
 const message={analysis:'Sua solicitação está aguardando uma análise demonstrativa.',pending:'Existe uma pendência. Você pode simular a correção e reenviar a solicitação.',approved:'Sua solicitação foi aprovada na simulação.',denied:'Sua solicitação foi recusada na simulação.'}[p.status];
 el.innerHTML='<span class="eyebrow">Etapa 4 de 4 · Acompanhamento</span><h2 tabindex="-1">Sua proposta.</h2><div class="tracking"><small>Protocolo '+esc(p.id)+'</small><p>'+badge(p.status)+'</p><p>'+message+'</p><hr><small>Última atualização</small><p>'+esc(p.history[p.history.length-1].message)+'</p></div>'+(p.status==='pending'?'<button class="primary full" id="resubmit">Simular correção e reenviar</button>':'')+'<button class="secondary full" id="open-ops" style="margin-top:8px">Ver no Backoffice ↗</button><button class="secondary full" id="new" style="margin-top:8px">Nova simulação</button>';
 if(p.status==='pending')$('#resubmit').onclick=()=>{p.status='analysis';addEvent(p,'resubmission','Pendência corrigida na simulação. Proposta reenviada.','Cliente demo');clientRender(true);announce('Proposta reenviada para análise.');};
 $('#open-ops').onclick=()=>{clearFilters(false);selected=p.id;page=1;switchTab('ops');setView('queue');};
 $('#new').onclick=()=>{step=0;clientId=null;clientRender(true)};}
 if(focus)el.querySelector('h2')?.focus();
}
function eventRows(){return proposals.flatMap(p=>p.history.map(h=>({...h,id:p.id,name:p.name}))).sort((a,b)=>new Date(b.time)-new Date(a.time));}
function metricMarkup(interactive){return Object.keys(statusNames).map(k=>{const n=proposals.filter(p=>p.status===k).length;return '<div class="metric '+k+'" '+(interactive?'data-active="'+($('#status-filter').value===k)+'"':'')+'><span class="metric-label"><span class="metric-dot"></span>'+statusNames[k]+'</span><strong>'+String(n).padStart(2,'0')+'</strong><small>'+Math.round(n/Math.max(proposals.length,1)*100)+'% das propostas</small>'+(interactive?'<button data-metric="'+k+'" aria-label="Filtrar: '+statusNames[k]+'" aria-pressed="'+($('#status-filter').value===k)+'"></button>':'')+'</div>'}).join('');}
function renderOverview(){ $('#overview-metrics').innerHTML=metricMarkup(false);
 const max=Math.max(...Object.keys(statusNames).map(k=>proposals.filter(p=>p.status===k).reduce((a,p)=>a+p.amount,0)),1);
 $('#distribution').innerHTML=Object.keys(statusNames).map(k=>{const n=proposals.filter(p=>p.status===k).length;return '<div class="distribution-row"><div class="row"><span>'+statusNames[k]+'</span><strong>'+n+'</strong></div><div class="track" role="img" aria-label="'+n+' de '+proposals.length+'"><span class="'+k+'" style="width:'+n/Math.max(proposals.length,1)*100+'%"></span></div></div>'}).join('');
 $('#volume').innerHTML=Object.keys(statusNames).map(k=>{const val=proposals.filter(p=>p.status===k).reduce((a,p)=>a+p.amount,0);return '<div class="distribution-row"><div class="row"><span>'+statusNames[k]+'</span><strong>'+money(val)+'</strong></div><div class="track" role="img" aria-label="'+money(val)+'"><span class="'+k+'" style="width:'+val/max*100+'%"></span></div></div>'}).join('');
 $('#recent').innerHTML=eventRows().slice(0,5).map(eventMarkup).join('');}
function eventMarkup(h){return '<div class="audit-event"><div><div class="event-type">'+eventNames[h.type]+'</div><small>'+dateFmt(h.time)+' · '+esc(h.actor)+'</small></div><div class="audit-action">'+esc(h.message)+'</div><div class="audit-proposal">'+esc(h.id)+'<small>'+esc(h.name)+'</small></div></div>'}
function filtered(){const q=$('#search').value.trim().toLowerCase(), f=$('#status-filter').value, priority=$('#priority-filter').value, sort=$('#sort').value;return proposals.filter(p=>(!f||p.status===f)&&(!priority||p.priority===priority)&&(!q||(p.id+' '+p.name).toLowerCase().includes(q))).sort((a,b)=>sort==='oldest'?a.id.localeCompare(b.id):sort==='value'?b.amount-a.amount:sort==='priority'?(a.priority===b.priority?b.id.localeCompare(a.id):(a.priority==='high'?-1:1)):b.id.localeCompare(a.id));}
function clearFilters(render=true){$('#search').value='';$('#status-filter').value='';$('#priority-filter').value='';$('#sort').value='latest';page=1;reason='';if(render)renderQueue();}
function renderQueue(){
 $('#side-count').textContent=proposals.filter(p=>p.status==='analysis'||p.status==='pending').length;
 $('#metrics').innerHTML=metricMarkup(true);$$('[data-metric]').forEach(b=>b.onclick=()=>{$('#status-filter').value=$('#status-filter').value===b.dataset.metric?'':b.dataset.metric;page=1;reason='';renderQueue()});
 const matching=filtered(), maxPage=Math.max(1,Math.ceil(matching.length/perPage));
 page=Math.min(Math.max(page,1),maxPage);
 if(!matching.some(p=>p.id===selected)){selected=matching[(page-1)*perPage]?.id||null;reason='';}
 const current=matching.slice((page-1)*perPage,page*perPage);
 $('#result-count').textContent=matching.length+' proposta'+(matching.length===1?'':'s');
 $('#rows').innerHTML=current.length?current.map(p=>'<tr class="'+(p.id===selected?'selected-row':'')+'"><td><input type="checkbox" data-check="'+p.id+'" aria-label="Selecionar '+p.id+'" '+(checkedIds.has(p.id)?'checked':'')+'></td><td><button class="proposal-select" data-id="'+p.id+'" aria-pressed="'+(p.id===selected)+'">'+p.id+'</button><span class="proposal-meta">'+esc(p.name)+'</span><small>'+dateFmt(p.created)+'</small></td><td><strong>'+money(p.amount)+'</strong><small>'+p.term+' parcelas</small></td><td><span class="priority '+p.priority+'">'+priorityNames[p.priority]+'</span></td><td>'+badge(p.status)+'</td><td>'+esc(p.assignee||'Não atribuído')+'</td><td><button class="row-arrow" data-id="'+p.id+'" aria-label="Abrir proposta '+p.id+'">›</button></td></tr>').join(''):'<tr><td colspan="7" class="empty">Nenhuma proposta encontrada. Experimente ajustar os filtros.</td></tr>';
 $('#rows').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{selected=b.dataset.id;reason='';renderQueue();$('#detail h2')?.focus({preventScroll:true});if(matchMedia('(max-width:1250px)').matches)$('#detail').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
 $('#rows').querySelectorAll('[data-check]').forEach(b=>b.onchange=()=>{if(b.checked)checkedIds.add(b.dataset.check);else checkedIds.delete(b.dataset.check);renderSelection(current);});
 $('#select-all').onchange=e=>{current.forEach(p=>e.target.checked?checkedIds.add(p.id):checkedIds.delete(p.id));renderQueue()};
 renderSelection(current);$('#page-label').textContent=matching.length?'Exibindo '+((page-1)*perPage+1)+'–'+Math.min(page*perPage,matching.length)+' de '+matching.length:'0 resultados';
 $('#prev-page').disabled=page===1;$('#next-page').disabled=page===maxPage;
 renderDetail(matching.find(p=>p.id===selected));
}
function renderSelection(current){
 const n=checkedIds.size, all=$('#select-all');all.checked=!!current.length&&current.every(p=>checkedIds.has(p.id));all.indeterminate=current.some(p=>checkedIds.has(p.id))&&!all.checked;all.disabled=!current.length;
 $('#selection-bar').hidden=n===0;$('#selection-count').textContent=n+' proposta'+(n===1?' selecionada':'s selecionadas');
}
function renderDetail(p){
 if(!p){$('#detail').innerHTML='<div class="detail-main"><h2>Detalhes da proposta</h2><p class="muted">Selecione uma proposta para visualizar informações.</p></div>';return;}
 const open=p.status==='analysis'||p.status==='pending';
 $('#detail').innerHTML='<div class="detail-head"><span class="eyebrow">'+esc(p.id)+'</span><h2 tabindex="-1">'+esc(p.name)+'</h2>'+badge(p.status)+'</div><div class="detail-main"><h3 class="detail-section-title">Dados da solicitação</h3><dl><div><dt>Valor solicitado</dt><dd>'+money(p.amount)+'</dd></div><div><dt>Prazo</dt><dd>'+p.term+' meses</dd></div><div><dt>Parcela simulada</dt><dd>'+money(costs(p.amount,p.term).part)+'</dd></div><div><dt>Prioridade</dt><dd>'+priorityNames[p.priority]+'</dd></div></dl><hr><h3 class="detail-section-title">Responsável</h3><div class="assignee-card"><div><strong>'+esc(p.assignee||'Não atribuído')+'</strong><small>'+ (p.assignee?'Analista responsável':'Fila compartilhada')+'</small></div>'+(open?'<button class="secondary compact" id="assign">'+(p.assignee?'Liberar':'Assumir')+'</button>':'')+'</div><hr><h3 class="detail-section-title">Validações demonstrativas</h3><ul class="checks-list"><li><b>✓</b>Identidade simulada</li><li><b>✓</b>Condições revisadas</li><li><b>'+ (p.status==='pending'?'!':'✓')+'</b>'+ (p.status==='pending'?'Pendência informada':'Solicitação recebida')+'</li></ul><hr><h3 class="detail-section-title">Histórico da proposta</h3>'+p.history.map(h=>'<div class="event">'+esc(h.message)+'<small>'+dateFmt(h.time)+' · '+esc(h.actor)+'</small></div>').join('')+(open?'<hr><h3 class="detail-section-title">Registrar decisão</h3>'+(p.assignee?'<label for="reason" class="muted">Justificativa demonstrativa</label><textarea maxlength="200" id="reason" placeholder="Ex.: conferência concluída">'+esc(reason)+'</textarea><div id="decisions"><button class="decision" data-state="approved" disabled>✓ Aprovar proposta</button><button class="decision pendingbtn" data-state="pending" disabled>! Solicitar pendência</button><button class="decision deny" data-state="denied" disabled>× Recusar proposta</button></div>':'<p class="muted">Assuma a proposta para registrar uma decisão.</p>'):'<hr><p class="muted">Análise concluída. A decisão permanece no histórico.</p>')+'</div>';
 const assign=$('#assign');if(assign)assign.onclick=()=>{const release=!!p.assignee;p.assignee=release?'':'Analista demo';addEvent(p,'assignment',release?'Proposta devolvida à fila compartilhada.':'Proposta atribuída ao analista demonstrativo.','Analista demo');reason='';announce(release?'Proposta liberada.':'Proposta assumida.');renderQueue()};
 const inp=$('#reason');if(inp){const buttons=$('#decisions').querySelectorAll('button');function gate(){reason=inp.value;buttons.forEach(b=>b.disabled=!reason.trim());}inp.oninput=gate;gate();buttons.forEach(b=>b.onclick=()=>{if(!p.assignee||!reason.trim())return;p.status=b.dataset.state;addEvent(p,'decision',statusNames[p.status]+': '+reason.trim(),'Analista demo');reason='';announce('Status da proposta '+p.id+' atualizado: '+statusNames[p.status]);renderQueue();});}
}
function renderAudit(){const q=$('#audit-search').value.trim().toLowerCase(), f=$('#audit-filter').value;const rows=eventRows().filter(h=>(!f||h.type===f)&&(!q||(h.id+' '+h.actor+' '+h.message+' '+eventNames[h.type]).toLowerCase().includes(q)));$('#audit-list').innerHTML=rows.length?rows.map(eventMarkup).join(''):'<p class="empty">Nenhum evento encontrado.</p>';}
function setView(view,focus=false){activeView=view;for(const v of ['overview','queue','audit'])$('#'+v+'-screen').hidden=v!==view;$$('[data-view]').forEach(b=>b.setAttribute('aria-current',b.dataset.view===view?'page':'false'));$('#side-count').textContent=proposals.filter(p=>p.status==='analysis'||p.status==='pending').length;({overview:renderOverview,queue:renderQueue,audit:renderAudit}[view])();if(focus)$('#'+view+'-title').focus({preventScroll:true});}
function switchTab(name){const client=name==='client';$('#client-tab').setAttribute('aria-selected',String(client));$('#ops-tab').setAttribute('aria-selected',String(!client));$('#client-view').hidden=!client;$('#ops-view').hidden=client;if(client)clientRender();else setView(activeView);}
function csvCell(v){const s=String(v??'');return '"'+(/^[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"';}
function downloadCsv(name,headers,rows){const payload='\ufeff'+[headers,...rows].map(r=>r.map(csvCell).join(';')).join('\r\n');const href=URL.createObjectURL(new Blob([payload],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=href;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(href),500);}
function exportProposals(list){downloadCsv('lastro-propostas-demo.csv',['Proposta','Cliente','Valor (R$)','Prazo (meses)','Status','Prioridade','Responsável'],list.map(p=>[p.id,p.name,p.amount,p.term,statusNames[p.status],priorityNames[p.priority],p.assignee||'Não atribuído']));}
$('#client-tab').onclick=()=>switchTab('client');$('#ops-tab').onclick=()=>switchTab('ops');
$('.tabbar').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const next=$('#client-tab').getAttribute('aria-selected')==='true'?'ops':'client';switchTab(next);$('#'+next+'-tab').focus();}});
$$('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view,true));$$('[data-go]').forEach(b=>b.onclick=()=>setView(b.dataset.go,true));
$('#search').oninput=()=>{page=1;reason='';renderQueue()};['#status-filter','#priority-filter','#sort'].forEach(s=>$(s).onchange=()=>{page=1;reason='';renderQueue()});
$('#clear-filters').onclick=()=>clearFilters();$('#prev-page').onclick=()=>{page--;renderQueue()};$('#next-page').onclick=()=>{page++;renderQueue()};
$('#clear-selection').onclick=()=>{checkedIds.clear();renderQueue()};$('#export').onclick=()=>exportProposals(filtered());$('#export-selected').onclick=()=>exportProposals(proposals.filter(p=>checkedIds.has(p.id)));
$('#audit-search').oninput=renderAudit;$('#audit-filter').onchange=renderAudit;
$('#export-audit').onclick=()=>downloadCsv('lastro-historico-demo.csv',['Proposta','Evento','Responsável','Data','Descrição'],eventRows().map(h=>[h.id,eventNames[h.type],h.actor,dateFmt(h.time),h.message]));
$('#reset').onclick=()=>{proposals=seed();amount=5000;term=12;step=0;clientId=null;selected=proposals[0].id;reason='';checkedIds.clear();clearFilters(false);$('#audit-search').value='';$('#audit-filter').value='';setView(activeView);announce('Demonstração reiniciada.');};
clientRender();
