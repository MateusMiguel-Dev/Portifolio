const demo=document.querySelector('.sample')
const val=name=>Number(demo.querySelector('input[name="'+name+'"]:checked').value)
function updateDemo(){
 let content
 if(demo.id==='veria'){
 const n=val('size'),ship=val('shipping')
 content='<b>Conjunto Terra · '+['PP','P','M','G','GG'][n]+'</b><span>Busto '+(80+n*4)+' · Cintura '+(62+n*4)+' · Quadril '+(88+n*4)+' cm</span><span>'+(ship?'Frete de R$ 18,00':'Retirada gratuita')+'</span><b>Total de R$ '+(280+ship)+',00</b>'
 }else if(demo.id==='orbit'){
 const [name,initials,state,tip]=[['Sem responsável','—','Aguarda resposta','Lia leu a mensagem. A equipe ainda precisa responder.'],['Rafael (você)','RM','Aguarda resposta','Você assumiu a conversa. Seu rascunho está pronto para envio.'],['Júlia','J','Envio bloqueado','Júlia assumiu antes do envio. Salve o rascunho como nota interna para compartilhar com ela.'],['Rafael (você)','RM','Mensagem não enviada','Sem conexão. O rascunho continua aqui para você tentar de novo.']][val('status')]
 content='<div class="person"><i aria-hidden="true">'+initials+'</i><b>'+name+'</b></div><b>'+state+'</b><span>'+tip+'</span>'
 }else{
 const minutes=val('slot')-val('walk')
 content='<b class="'+(minutes<0?'warning':'good')+'">'+(minutes<0?'Faltam '+(-minutes)+' minutos':minutes===0?'Chegada no início da sessão':minutes+' minutos de folga')+'</b><span>Chegada prevista às '+(val('walk')===15?'15h00':'14h'+(45+val('walk')))+'. '+(minutes<0?'Você consegue chegar para a sessão das 15h15.':'Você pode reservar este horário.')+'</span>'
 }
 demo.querySelector('output').innerHTML=content
}
demo.addEventListener('change',updateDemo)
updateDemo()
