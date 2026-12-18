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
 }else{
 const minutes=val('slot')-val('walk')
 content='<div class=route><span>Arena A<b>14h45</b></span><i></i><span>Arena C<b>'+(val('walk')===15?'15h00':'14h'+(45+val('walk')))+'</b></span></div><b class="'+(minutes<0?'warning':'good')+'">'+(minutes<0?'Faltam '+(-minutes)+' minutos':minutes===0?'Chegada no início da sessão':minutes+' minutos de folga')+'</b><span>'+(minutes<0?'Você consegue chegar para a sessão das 15h15.':'Você pode reservar este horário.')+'</span>'
 }
 demo.querySelector('output').innerHTML=content
}
demo.addEventListener('change',updateDemo)
updateDemo()
