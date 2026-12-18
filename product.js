const demo=document.querySelector('.sample')
const val=name=>Number(demo.querySelector('input[name="'+name+'"]:checked').value)
function updateDemo(){
 let content
 if(demo.id==='veria'){
 const n=val('size'),ship=val('shipping')
 content='<div class=measure><span>Busto<b>'+(80+n*4)+' cm</b></span><span>Cintura<b>'+(62+n*4)+' cm</b></span><span>Quadril<b>'+(88+n*4)+' cm</b></span></div><span>'+(ship?'Frete de R$ 18,00':'Retirada gratuita')+'</span><b>Total de R$ '+(280+ship)+',00</b>'
 }else if(demo.id==='orbit'){
 const [name,initials,state,tip]=[['Sem responsável','—','Aguarda resposta','Lia leu a mensagem. A equipe ainda precisa responder.'],['Rafael (você)','RM','Aguarda resposta','Você assumiu a conversa. Seu rascunho está pronto para envio.'],['Júlia','J','Envio bloqueado','Júlia assumiu antes do envio. Salve o rascunho como nota interna para compartilhar com ela.'],['Rafael (você)','RM','Mensagem não enviada','Sem conexão. O rascunho continua aqui para você tentar de novo.']][val('status')]
 demo.dataset.step=val('status');content='<div class="person"><i aria-hidden="true">'+initials+'</i><div>Responsável<b>'+name+'</b></div></div><b class=badge>'+state+'</b><span>'+tip+'</span>'
 }
 demo.querySelector('output').innerHTML=content
 if(demo.id==='veria'){
  demo.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size==val('size')))
 }else{
  let step=val('status')
  send.textContent=['Assumir conversa','Enviar resposta','Salvar nota interna','Reconectar e reenviar'][step]
  send.disabled=step!==0&&!draft.value.trim()
  result.textContent=''
  draft.readOnly=step===0
 }
}
const send=demo.querySelector('#send'),draft=demo.querySelector('#draft'),result=demo.querySelector('#result')
if(send){
 draft.oninput=()=>{send.disabled=!draft.value.trim();result.textContent=''}
 send.onclick=()=>{
  let step=val('status')
  if(!step){demo.querySelector('[name=status][value="1"]').click();draft.focus();return}
  let tag=demo.querySelector('.badge')
  tag.textContent=step===2?'Aguarda resposta':'Respondida'
  tag.nextElementSibling.textContent=step===2?'Apenas a equipe pode ler esta nota.':'Mensagem enviada na simulação.'
  result.textContent=(step===2?'Nota interna salva para Júlia — ':'Resposta para Ana — ')+draft.value
  send.disabled=true
 }
}else{
 demo.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{
  let choice=demo.querySelector('[name=size][value="'+b.dataset.size+'"]')
  choice.click()
  demo.querySelector('details').open=false
  choice.focus()
 })
}
demo.addEventListener('change',e=>{if(e.target.type==='radio')updateDemo()})
updateDemo()
