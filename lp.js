const toggle=document.querySelector('#toggle'),nav=document.querySelector('header nav')
function menu(on){nav.classList.toggle('open',on);toggle.setAttribute('aria-expanded',on)}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const tabs=[...document.querySelectorAll('.tabs button')]
tabs.forEach(b=>b.onclick=()=>tabs.forEach(t=>{
 t.setAttribute('aria-pressed',t===b)
 document.getElementById(t.getAttribute('aria-controls')).hidden=t!==b
}))
const list=[...document.querySelectorAll('details')]
list.forEach(d=>d.ontoggle=()=>{if(d.open)list.forEach(item=>{if(item!==d)item.open=false})})

