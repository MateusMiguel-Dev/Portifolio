const $=s=>document.querySelector(s), places=['Arena A','Auditório B','Arena C','Estúdio D'],types=['Demonstração','Painel','Torneio','Oficina'],walk=[[0,5,10,12],[5,0,6,8],[10,6,0,5],[12,8,5,0]]
const data=[
[17,600,60,3,3,3,'Arte de poções','Crie um ícone de poção para Caldeirão com a equipe de arte. Material disponível no estúdio.'],
[17,680,55,2,2,2,'Copa Poeira 86','Assista às classificatórias de corrida em dupla. A arquibancada fica no setor C.'],
[17,840,45,0,0,0,'Laje Solar','Experimente as manobras da fase dos telhados com os desenvolvedores. Rodadas de cinco minutos por ordem de chegada.'],
[17,870,60,1,1,1,'Rios de Dentro','O estúdio mostra como criou a floresta sonora do jogo. Perguntas do público nos últimos 15 minutos.'],
[17,890,30,2,0,4,'Vento Sul','Pilote uma moto voadora pelos céus da cidade. A equipe ensina os comandos antes de cada partida.'],
[17,915,30,2,0,4,'Vento Sul','Segunda turma da demonstração com controles adaptados disponíveis na bancada.'],
[17,1020,40,3,3,3,'Caldeirão','Monte uma receita e aprenda a equilibrar os poderes dos ingredientes no jogo.'],
[18,630,45,1,1,4,'Cidade em movimento','O time de Vento Sul apresenta os primeiros desenhos e a construção da cidade.'],
[18,720,45,0,0,1,'Rios de Dentro','Jogue o capítulo do rio e converse com os criadores ao fim da sessão.'],
[18,790,50,3,3,0,'Desenhe sua pista','Construa um circuito de skate no editor de Laje Solar. A oficina inclui um teste em dupla.'],
[18,900,60,2,2,2,'Final de Poeira 86','Acompanhe as quatro equipes finalistas na última corrida da convenção.'],
[18,990,45,1,1,3,'Histórias de Caldeirão','Roteiristas e dubladores apresentam cenas inéditas e respondem a perguntas.']
].map(([day,start,length,room,type,art,title,desc],id)=>({id,day,start,end:start+length,room,type,art,title,desc}))
const time=n=>Math.floor(n/60)+'h'+String(n%60).padStart(2,'0'),date=e=>e.day===17?'Sáb, 17':'Dom, 18',hours=e=>time(e.start)+' – '+time(e.end),pic=e=>'assets/'+(e.art===4?'vento.jpg':'expo'+e.art+'.webp'),clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
let day=17,view='all',saved=[],local=true
try{let list=JSON.parse(localStorage.getItem('combo-bh-2027')||'[]');saved=data.filter(e=>list.includes(e.id))}catch{local=false}
function persist(){try{localStorage.setItem('combo-bh-2027',JSON.stringify(saved.map(e=>e.id)))}catch{local=false}}
const search=$('input'),area=$('#area'),kind=$('#kind'),dialog=$('dialog')
for(const [sel,items] of [[area,places],[kind,types]])items.forEach((x,i)=>sel.add(new Option(x,i)))
function issue(e){
for(const other of saved.filter(x=>x.day===e.day&&x!==e)){
 const [a,b]=e.start<other.start?[e,other]:[other,e]
 let gap=b.start-a.end,route=walk[a.room][b.room]
 if(gap<0)return ['busy','Conflito de horário','Há '+(Math.min(a.end,b.end)-b.start)+' min em comum com '+other.title+' ('+hours(other)+').']
 if(gap<route)return ['travel','Faltam '+(route-gap)+' min','De '+places[a.room]+' até '+places[b.room]+' são '+route+' min. Saindo de '+a.title+' às '+time(a.end)+', você chega às '+time(a.end+route)+'.']
}
}
function row(e){
let active=saved.includes(e)
return '<button class="event" data-id="'+e.id+'"><img src="'+pic(e)+'" alt=""><span><span class="eyebrow">'+hours(e)+' · '+places[e.room]+'</span><strong>'+e.title+'</strong>'+types[e.type]+(active?' <small> · Na agenda</small>':'')+'</span><em aria-hidden="true">'+(active?'✓':'↗')+'</em></button>'
}
function show(target=view){
view=target
$('#count').textContent=saved.length
document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view))
document.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.day===day))
let result=$('#other'),q=clean(search.value.trim()),filters=q||area.value||kind.value
$('#explore').hidden=view!=='all'
result.hidden=view==='all'
$('#bill').hidden=view!=='all'||Boolean(filters)
let hero=data[day===17?4:10]
$('#bill').innerHTML='<div class="hero" style="--art:url('+pic(hero)+')"><div class="eyebrow">Destaque de '+(day===17?'sábado':'domingo')+'</div><h2>'+hero.title+'</h2><p>'+types[hero.type]+' · '+time(hero.start)+' · '+places[hero.room]+'</p><button class="primary" data-id="'+hero.id+'">Ver atividade &nbsp; ↗</button></div>'
if(view==='all'){
let events=data.filter(e=>(q||e.day===day)&&(area.value===''||e.room===+area.value)&&(kind.value===''||e.type===+kind.value)&&clean([e.title,e.desc,places[e.room],types[e.type]].join(' ')).includes(q))
$('.days').hidden=!!q
$('.days').style.display=q?'none':'flex'
$('#results').textContent=events.length+(events.length===1?' atividade':' atividades')+(q?' nos dois dias':' · '+(day===17?'sábado':'domingo'))
$('#list').innerHTML=events.map(e=>row(e).replace('eyebrow">','eyebrow">'+(q?date(e)+' · ':''))).join('')||'<div class="empty"><h2>Nada por aqui</h2><p>Tente outro nome ou retire os filtros de espaço e tipo.</p><button class="secondary" data-reset>Limpar filtros</button></div>'
}else if(view==='saved'){
result.innerHTML='<h1>Minha agenda</h1><p>'+(local?'Suas escolhas ficam salvas neste navegador.':'O armazenamento está bloqueado. A agenda dura até você recarregar a página.')+'</p>'
if(!saved.length)result.innerHTML+='<div class="empty"><h2>Qual é a primeira parada?</h2><p>Abra uma atividade para escolher o horário e adicionar à agenda.</p><button class="primary" data-reset>Explorar atividades</button></div>'
for(let d of [17,18]){
 let group=saved.filter(e=>e.day===d)
 if(!group.length)continue
 result.innerHTML+='<h2>'+(d===17?'Sábado, 17':'Domingo, 18')+' de julho</h2>'+group.map((e,i)=>{let prev=group[i-1],mins=prev?walk[prev.room][e.room]:0;return (prev?'<div class="agenda-line">'+(mins?mins+' min a pé':'Mesmo espaço')+'<span>'+(e.start-prev.end-mins)+' min de folga</span></div>':'')+row(e)}).join('')
}
}else{
result.innerHTML='<h1>Mapa da convenção</h1><p>Selecione um espaço para ver a programação de '+(day===17?'sábado':'domingo')+'.</p><div class="map">'+places.map((p,i)=>'<button data-room="'+i+'"><b>'+p.slice(-1)+'</b>'+p.slice(0,-2)+'</button>').join('')+'</div><h2>Tempo estimado a pé</h2>'+places.map((p,i)=>places.slice(i+1).map((t,j)=>'<div class="agenda-line">'+p+' ↔ '+t+'<span>'+walk[i][i+j+1]+' min</span></div>').join('')).join('')+'<p>Esquema ilustrativo, sem escala. O tempo pode variar com o movimento dos corredores.</p>'
}
}
function openEvent(id,confirm=false,added=false){
let e=data[id],active=saved.includes(e),problem=issue(e),alt=data.find(x=>x!==e&&x.title===e.title&&x.day===e.day&&!saved.includes(x)&&!issue(x))
let body='<img src="'+pic(e)+'" alt=""><div class="body"><span class="eyebrow">'+types[e.type]+' / '+places[e.room]+'</span><h2 id="eventTitle">'+e.title+'</h2><b>'+date(e)+' de julho · '+hours(e)+'</b><p>'+e.desc+'</p>'
if(active){
body+=confirm?'<div class="notice">Remover esta atividade da agenda?</div><button class="primary" data-id="'+id+'">Manter na agenda</button><button class="secondary" data-remove="'+id+'">Sim, remover</button>':'<div class="notice saved" role="status">'+(added?'Adicionado à agenda':'Já está na sua agenda')+'. Acesso por ordem de chegada.</div><button class="primary" data-view="saved">Ver minha agenda</button><button class="secondary" data-confirm="'+id+'">Remover da agenda</button>'
}else{
if(problem)body+='<div class="notice '+problem[0]+'"><b>'+problem[1]+'</b><br>'+problem[2]+'</div>'
else body+='<button class="primary" data-add="'+id+'">Adicionar à agenda</button>'
if(alt)body+='<button class="'+(problem?'primary':'secondary')+'" data-id="'+alt.id+'">Ver sessão das '+time(alt.start)+'</button>'
if(problem)body+='<button class="secondary" data-view="saved">Revisar minha agenda</button>'
}
$('#info').innerHTML=body+'</div>'
if(!dialog.open)dialog.showModal()
$('#close').focus({preventScroll:true});dialog.scrollTop=0
}
function clear(){area.value=kind.value=search.value=''}
document.addEventListener('click',ev=>{
let b=ev.target.closest('button')
if(!b)return
const d=b.dataset
if(b.id==='close'){dialog.close();return}
if('id'in d)return openEvent(+d.id)
if('confirm'in d)return openEvent(+d.confirm,true)
if('add'in d){let e=data[+d.add];if(!saved.includes(e)&&!issue(e)){saved.push(e);saved.sort((a,b)=>a.id-b.id);persist();show()}return openEvent(e.id,false,true)}
if('remove'in d){saved=saved.filter(x=>x.id!==+d.remove);persist();d.view='saved'}
if(dialog.open)dialog.close()
if('day'in d){day=+d.day;show();return}
if('reset'in d||'room'in d){clear();if('room'in d)area.value=d.room;d.view='all'}
if(d.view){show(d.view);window.scrollTo(0,0);document.querySelector('nav [aria-pressed=true]').focus({preventScroll:true})}
})
for(let el of [search,area,kind])el.oninput=()=>show()
show()

