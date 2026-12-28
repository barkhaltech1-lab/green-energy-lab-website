const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const menus=all('.dropdown button,#toggle')
function closeMenus(){menus.forEach(b=>b.setAttribute('aria-expanded','false'))}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!menus.includes(b)){closeMenus();return}
 const open=b.getAttribute('aria-expanded')==='true'
 menus.forEach(m=>{if(m.id!=='toggle'||b.id)m.setAttribute('aria-expanded','false')})
 b.setAttribute('aria-expanded',String(!open))
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=$('.dropdown [aria-expanded=true]')||$('#toggle[aria-expanded=true]');closeMenus();b?.focus();$('.info')?.removeAttribute('open')}})
if($('#filters')){
 const [q,y,k,r,topic]=all('.filters>*')
 function apply(){
 let n=0
 all('.year').forEach(group=>{
 let m=0
 group.querySelectorAll('article').forEach(card=>{
 card.hidden=!!((topic.selectedIndex&&card.dataset.topic!==topic.value)||(y.selectedIndex&&group.querySelector('h2').textContent!==y.value)||(k.selectedIndex&&k.value!==card.dataset.kind)||(r.selectedIndex&&!card.dataset.role.includes(r.value))||!card.textContent.toLowerCase().includes(q.value.toLowerCase().trim()))
 if(!card.hidden)m++
 })
 const total=group.querySelector('.year-total')
 if(total)total.textContent=m+' record'+(m===1?'':'s')
 group.hidden=!m;n+=m
 })
 $('#count').textContent=n?n+' matching record'+(n===1?'':'s'):'No matching publications. Try a different search or filter.'
 }
 $('#filters').oninput=apply
 $('#filters').onchange=apply
 $('#reset-pubs').onclick=()=>{q.value='';[y,k,r,topic].forEach(el=>el.selectedIndex=0);apply();q.focus()}
 apply()
}
all('.map button').forEach((b,i)=>b.onclick=()=>{all('.map button').forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));all('#places article').forEach((c,j)=>c.hidden=i!==j)})
if($('#events') && $('select'))$('select').onchange=e=>{let n=0;all('#events article').forEach(c=>{c.hidden=!!e.target.selectedIndex&&c.dataset.category!==e.target.value;if(!c.hidden)n++});$('#empty').hidden=!!n}
if($('#join')){
 const form=$('#join'),button=form.querySelector('button[type=submit]'),status=$('#response')
 let submission=''
 form.addEventListener('input',()=>{submission='';status.textContent=''})
 form.onsubmit=async e=>{
  e.preventDefault()
  if(button.disabled)return
  const data=new FormData(form),file=data.get('cv')
  if(file.name && (!file.size||file.size>5000000||!file.name.toLowerCase().endsWith('.pdf'))){
   status.textContent='Please choose a PDF no larger than 5 MB or remove the file.'
   return
  }
  submission ||= crypto.randomUUID()
  data.set('submission',submission)
  const fields=[...form.elements]
  fields.forEach(el=>el.disabled=true)
  status.textContent='Submitting your application…'
  try{
   const res=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(90000)})
   const result=await res.json()
   if(!res.ok || !result.receipt){
    status.textContent=result.error||'We could not confirm your application. Please try again.'
    return
   }
   form.reset()
   submission=''
   status.textContent='Thank you. Green Energy Lab received your application. Keep this reference for your records: '+result.receipt
   status.focus()
  }catch{
   status.textContent='We could not confirm receipt. Check your connection and try again with the same details.'
  }finally{fields.forEach(el=>el.disabled=false)}
 }
}
document.querySelectorAll('.journal-index a, #paper-1049 a[href$="#paper-10"], #paper-10 a[href$="#paper-1049"]').forEach(link=>link.addEventListener('click',()=>{
 const record=document.querySelector(link.hash)
 if(record?.hidden) document.getElementById('reset-pubs').click()
}))
