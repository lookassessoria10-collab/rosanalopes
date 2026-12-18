(()=>{
const root=document.querySelector('#form')
const steps=[
 ['Perfil da clínica',[
  ['name','Seu nome ou o da clínica','text','Opcional'],
  ['area','Qual é a especialidade ou área de atuação?','text','Ex. Cardiologia ou clínica multidisciplinar'],
  ['profile','Como você trabalha?','radio',['Profissional autônomo','Consultório com equipe','Clínica com várias especialidades','Hospital ou rede']],
  ['volume','Quantos atendimentos a equipe faz por semana?','select',['Até 30','De 31 a 80','De 81 a 200','Mais de 200','Não tenho essa estimativa']]
 ]],
 ['Rotina e prioridades',[
  ['task','Qual tarefa você quer melhorar primeiro?','radio',['Agendamento e retornos','Registros e relatórios','Orientações ao paciente','Pesquisa e atualização','Organização da equipe','Financeiro e estoque']],
  ['time','Quanto tempo a equipe dedica a ela por semana?','select',['Menos de 1 hora','De 1 a 3 horas','De 4 a 8 horas','Mais de 8 horas','Ainda não medimos']],
  ['context','Como a tarefa acontece e onde há retrabalho?','textarea','Quem inicia, quais etapas se repetem e quem confere o resultado? (Opcional)']
 ]],
 ['Ferramentas e cuidados',[
  ['tools','Quais recursos vocês usam hoje?','checkbox',['Prontuário eletrônico','Agenda digital','Mensagens ou WhatsApp','Sistema de gestão ou CRM','Planilhas','Papel ou outros recursos']],
  ['ai','Como a equipe usa IA?','select',['Ainda não usa','Faz testes pontuais','Usa em algumas tarefas','Já tem fluxos definidos']],
  ['safety','Que cuidados já fazem parte do processo?','checkbox',['Anonimização de dados','Revisão por um profissional','Controle de acesso','Orientação da equipe','Ainda precisamos verificar']]
 ]],
 ['Condições para começar',[
  ['owner','Quem pode validar o primeiro teste?','radio',['Profissional de saúde','Recepção ou secretaria','Gestão da clínica','Ainda vamos definir']],
  ['goal','Como vocês pretendem avaliar o resultado?','radio',['Tempo economizado','Menos correções','Menos retornos pendentes','Respostas mais consistentes']],
  ['limit','O que pode dificultar a implementação?','select',['Tempo para treinar a equipe','Integração com o sistema atual','Privacidade e segurança','Orçamento','Adesão da equipe','Ainda não sabemos']],
  ['notes','Há algum requisito, prazo ou combinado a registrar?','textarea','Opcional. Não informe dados de pacientes.']
 ]]
]
const pilots=[
 'Teste uma lista de retornos com prazos e responsáveis. Use situações fictícias e confira os itens antes de atualizar a agenda.',
 'Crie um modelo de relatório com campos fixos e teste o preenchimento com um caso fictício. O profissional deve conferir o texto e as omissões.',
 'Escolha três perguntas recorrentes e prepare respostas a partir de orientações já aprovadas. Peça ao profissional de saúde que revise cada versão.',
 'Escolha dois artigos públicos sobre um tema e compare métodos e limitações em uma tabela. Confira cada afirmação nas fontes originais.',
 'Descreva uma rotina de passagem de turno e teste uma lista de pendências com prazos e responsáveis.',
 'Use uma planilha fictícia para testar um resumo de entradas, saídas e divergências. Confira os valores antes de adotar o modelo.'
]
const limits=['Reserve um teste curto com uma única tarefa.','Verifique as opções de integração antes de conectar sistemas.','Mapeie permissões e regras de uso dos dados antes de avançar.','Compare custos por usuário e por volume antes de contratar ferramentas.','Inclua no teste quem executa a tarefa diariamente.','Registre as dificuldades durante a primeira rodada.']
const metrics=['Compare os minutos gastos por tarefa antes e depois do teste.','Conte quantos itens exigiram correção em cada rodada.','Compare o número de retornos pendentes ao fim de cada semana.','Verifique quantas respostas seguem o modelo aprovado.']
const questions=steps.flatMap(s=>s[1])
const field=k=>questions.find(q=>q[0]===k)
let index=0, values={}, editing=false
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const answer=k=>Array.isArray(values[k])?values[k].join(', '):(values[k]||'').trim()
const choose=k=>field(k)[3].indexOf(answer(k))
function advice(){
 const result=[pilots[choose('task')],limits[choose('limit')]]
 if(choose('owner')===3)result.push('Antes de começar, defina quem confere o resultado e autoriza o uso.')
 if(!values.safety.includes(field('safety')[3][1])||!values.safety.includes(field('safety')[3][0]))result.push('Combine a revisão humana e a proteção dos dados antes de testar com a equipe.')
 if(choose('time')===4)result.push('Meça quanto tempo a tarefa leva hoje para criar uma referência.')
 result.push(metrics[choose('goal')])
 return result
}
function input(q){
 const [key,label,type,options]=q
 const optional=['name','notes','context'].includes(key)
 const attrs='name="'+key+'" aria-label="'+esc(label)+'" '+(optional?'':'required')
 let html=''
 if(type==='text')html='<input type="text" maxlength="80" '+attrs+' placeholder="'+options+'" value="'+esc(values[key]||'')+'">'
 if(type==='textarea')html='<textarea maxlength="550" '+attrs+' placeholder="'+options+'">'+esc(values[key]||'')+'</textarea>'
 if(type==='select')html='<select '+attrs+'><option value="">Selecione uma opção</option>'+options.map(o=>'<option '+(o===values[key]?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>'
 if(type==='checkbox'||type==='radio'){
  html='<div class="choices">'+options.map(o=>'<label><input type="'+type+'" name="'+key+'" value="'+esc(o)+'" '+((type==='checkbox'?values[key]?.includes(o):values[key]===o)?'checked':'')+'>'+esc(o)+'</label>').join('')+'</div>'
 }
 return '<fieldset><legend>'+label+(type==='checkbox'?' <small>Marque uma ou mais.</small>':'')+'</legend>'+html+'</fieldset>'
}
function show(focus=true){
 const done=index===steps.length
 root.innerHTML='<div class="kicker">'+(done?'Resumo da anamnese':'Etapa '+(index+1)+' de '+steps.length)+'</div><h2 tabindex="-1">'+(done?'Primeiro teste sugerido':steps[index][0])+'</h2>'+
 (done?summary():'<p class="hint">Responda sobre a rotina da equipe, sem incluir dados de pacientes.</p><progress max="4" value="'+(index+1)+'"></progress><form autocomplete="off" novalidate>'+steps[index][1].map(input).join('')+'<p role="alert"></p><div class="buttons">'+(index?'<button type="button" class="link" id="back">Voltar</button>':'<span></span>')+'<button class="primary" type="submit">'+(index===3||editing?'Ver resumo':'Continuar →')+'</button></div></form>')+
 '<div class="buttons"><button class="link" id="reset" '+(index||Object.keys(values).length?'':'hidden')+'>Limpar respostas</button></div>'
 if(!done){
 const form=root.querySelector('form')
 form.oninput=e=>{
  const el=e.target, key=el.name
  const clear=root.querySelector('#reset')
  if(clear)clear.hidden=false
  if(el.type==='checkbox'){
   const set=[...form.elements].filter(x=>x.name===key&&x.type==='checkbox')
   if(key==='safety'&&el.checked)set.forEach(x=>{if((x===set.at(-1))!==(el===set.at(-1)))x.checked=false})
   values[key]=set.filter(x=>x.checked).map(x=>x.value)
  }else values[key]=el.value
  root.querySelector('[role=alert]').textContent=''
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const missing=steps[index][1].find(([k])=>!['name','notes','context'].includes(k)&&!answer(k))
  if(missing){
   root.querySelector('[role=alert]').textContent='Falta responder a esta pergunta. '+missing[1]
   form.querySelector('[name="'+missing[0]+'"]').focus()
   return
  }
  index=editing?steps.length:index+1;editing=false;show()
 }
 if(index)root.querySelector('#back').onclick=()=>{index--;editing=false;show()}
 }else{
  root.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.edit);editing=true;show()})
  root.querySelector('#report').onclick=()=>{try{savePDF()}catch(err){console.error(err);root.querySelector('[role=alert]').textContent='Não foi possível gerar o PDF. Tente em outro navegador.'}}
  root.querySelector('#share').onclick=()=>{
   const msg='Olá, Rosana! Gostaria de conversar sobre IA na prática médica.\n\n'+questions.filter(([k])=>answer(k)).map(([k,t])=>t+'\n'+answer(k)).join('\n\n')
   window.open('https://wa.me/5571988311331?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')
  }
 }
 const reset=root.querySelector('#reset')
 if(reset)reset.onclick=()=>{
  reset.parentElement.innerHTML='<span>Apagar todas as respostas?</span><button class="link" id="cancel">Cancelar</button><button class="link" id="yes">Apagar</button>'
  root.querySelector('#cancel').onclick=()=>show(false)
  root.querySelector('#yes').onclick=()=>{index=0;values={};editing=false;show()}
 }
 if(focus){
 root.querySelector('h2').focus({preventScroll:true})
 if(root.closest('dialog'))root.closest('dialog').scrollTop=0
 else root.scrollIntoView({block:'start',behavior:'instant'})
 }
}
function summary(){
 return '<p class="hint">Sugestão inicial com base nas suas respostas. A viabilidade depende da avaliação da clínica.</p><div class="advice"><b>'+esc(answer('task'))+'</b>'+advice().map(a=>'<p>'+a+'</p>').join('')+'</div>'+
 '<details><summary>Conferir ou editar respostas</summary>'+steps.map(([label,fields],i)=>'<dl>'+fields.map(([k,t])=>'<dt>'+esc(t)+'</dt><dd>'+esc(answer(k)||'Não informado')+'</dd>').join('')+'</dl><button class="link" data-edit="'+i+'">Editar · '+label+'</button>').join('')+'</details>'+
 '<div class="buttons"><button class="primary" id="report">Baixar respostas em PDF</button><button class="primary share" id="share">Abrir WhatsApp</button></div><p role="alert"></p><p class="hint" style="margin-top:1em">Ao abrir o WhatsApp, suas respostas serão levadas para a conversa com Rosana. Confira a mensagem e toque em enviar. Nada é enviado automaticamente.</p>'
}
function savePDF(){
 const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true})
 pdf.setProperties({title:'Anamnese da clínica | Rosana Lopes'})
 const date=new Date().toLocaleDateString('pt-BR')
 let y
 function header(){
 pdf.setFillColor('#1f2a30');pdf.rect(0,0,210,30,'F')
 pdf.setFont('times','italic');pdf.setFontSize(22);pdf.setTextColor('#ffffff');pdf.text('Anamnese da clínica',17,19)
 pdf.setFont('helvetica','normal');pdf.setFontSize(10);pdf.text('FALA.RO    /    '+date,193,18,{align:'right'})
 pdf.setTextColor('#724a19');pdf.setFontSize(9);pdf.text('IA NA PRÁTICA MÉDICA     /     ROSANA LOPES      +55 71 98831-1331',17,286)
 pdf.text(String(pdf.getNumberOfPages()),193,286,{align:'right'});y=43
 }
 const room=h=>{if(y+h>275){pdf.addPage();header()}}
 function write(t,type){
 const title=type===2,question=type===1
 const size=title?17:question?10:11,dy=title?8:5.2
 function style(){pdf.setFont(title?'times':'helvetica',type?'bold':'normal');pdf.setFontSize(size);pdf.setTextColor(title?'#724a19':question?'#203c3e':'#34281f')}
 style()
 const str=t.normalize('NFC').replace(/[^\u0020-\u00FF\n]/gu,' ')
 const lines=pdf.splitTextToSize(str,174)
 room(title?25:question?dy*lines.length+9:dy)
 lines.forEach(l=>{room(dy);style();pdf.text(l,17,y);y+=dy})
 y+=question?1:3
 }
 header()
 steps.forEach(([label,fields],i)=>{
  if(i===2&&pdf.getNumberOfPages()===1){pdf.addPage();header()}
  write('0'+(i+1)+'   '+label,2)
  fields.forEach(([key,t])=>{write(t,1);write(answer(key)||'Não informado',0)})
  y+=6
 })
 write('Primeiro teste sugerido',2);advice().forEach(t=>write(t,0))
 write('A viabilidade depende de avaliação com a equipe da clínica.',1)
 pdf.save('Anamnese-IA-na-Pratica-Medica.pdf')
}
show(false)
})()
