(()=>{
const $=s=>document.querySelector(s), stage=$('#stage'), slides=[...document.querySelectorAll('.slide')]
if(location.search==='?print=1'){document.body.classList.add('print');return}
const anchors=[...document.querySelectorAll('[data-jump]')]
let current=-1,revealed=0,points=[]
const pad=x=>String(x).padStart(2,'0')
function render(){
 points.forEach((p,i)=>{p.classList.toggle('pending',i>=revealed);p.setAttribute('aria-hidden',i>=revealed)})
 $('#position').textContent=pad(current+1)+' / '+pad(slides.length)
 $('#prev').disabled=current===0
 $('#next').disabled=current===slides.length-1 && revealed===points.length
 $('#all').hidden=points.length<2
 $('#all').textContent=revealed<points.length?'Revelar tudo':'Reiniciar itens'
 $('#next').title=revealed<points.length?'Mostrar ponto '+(revealed+1)+' de '+points.length:'Próxima lâmina'
}
function visit(i,complete=false){
 if(!slides[i])return
 slides.forEach((s,n)=>{s.classList.toggle('active',i===n);anchors[n].setAttribute('aria-current',i===n)})
 current=i;points=[...slides[i].querySelectorAll('[data-point]')]
 revealed=complete?points.length:Math.min(1,points.length)
 render();stage.scrollTop=0
 const hash='#capitulo-'+pad(i+1)
 if(location.hash!==hash)history.replaceState(null,'',hash)
}
function advance(dir){
 if(dir>0&&revealed<points.length||dir<0&&revealed>1){
  revealed+=dir;render()
  const r=points[revealed-1].getBoundingClientRect()
  if(r.bottom>stage.clientHeight||r.top<0)points[revealed-1].scrollIntoView({block:'nearest',behavior:'smooth'})
 }else visit(current+dir,dir<0)
}
function route(){visit(Math.min(slides.length,Math.max(1,parseInt(location.hash.split('-')[1])||1))-1)}
window.addEventListener('hashchange',route);route()
$('#prev').onclick=()=>advance(-1);$('#next').onclick=()=>advance(1)
$('#all').onclick=()=>{revealed=revealed===points.length?1:points.length;render()}
$('#menu').onclick=()=>$('#index').showModal()
document.querySelectorAll('.diagnose').forEach(b=>b.onclick=()=>$('#diagnostic').showModal())
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
anchors.forEach(b=>b.onclick=()=>{$('#index').close();visit(+b.dataset.jump)})
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#full').setAttribute('aria-label',document.fullscreenElement?'Sair da tela cheia':'Tela cheia')
let touch=null,swiped=0
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
stage.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy)){swiped=Date.now();advance(dx<0?1:-1)}
},{passive:true})
stage.onclick=e=>{if(!e.target.closest('button,a')&&!getSelection().toString()&&Date.now()-swiped>500)advance(1)}
document.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||$('dialog[open]'))return
 if(e.key===' '&&e.target.matches('button:focus-visible,a:focus-visible'))return
 const actions={ArrowRight:()=>advance(1),PageDown:()=>advance(1),' ':()=>advance(1),ArrowLeft:()=>advance(-1),PageUp:()=>advance(-1),Home:()=>visit(0),End:()=>visit(slides.length-1),m:()=>$('#menu').click(),f:()=>$('#full').click()}
 if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
}
document.querySelectorAll('.pdf').forEach(a=>a.setAttribute('aria-label','Baixar apresentação em PDF'))
})()
