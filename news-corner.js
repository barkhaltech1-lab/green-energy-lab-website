(()=>{
 const corner=document.querySelector('.news-corner')
 if(!corner)return
 const deck=corner.querySelector('.corner-stories'), cards=[...deck.children]
 const [cover,...stories]=cards
 if(!stories.length)return
 const sequence=stories.flatMap(story=>[cover,story])
 const controls=corner.querySelector('.corner-controls'), [prev,toggle,next]=controls.querySelectorAll('button')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduced.matches,index=0,timer,hover=false
 function schedule(){
  clearTimeout(timer)
  if(!paused && !hover && !document.hidden && !deck.contains(document.activeElement))timer=setTimeout(()=>show(1),8000)
 }
 function setPause(value){
  paused=value
  toggle.setAttribute('aria-label',paused?'Play rotation':'Pause rotation')
  toggle.querySelector('path').setAttribute('d',paused?'M7 4l12 8-12 8Z':'M9 5v14M15 5v14')
  deck.setAttribute('aria-live',paused?'polite':'off')
  schedule()
 }
 function loadPhoto(card){
  const img=card.querySelector('img[data-image]')
  if(!img)return
  img.src=img.dataset.image
  img.parentElement.style.setProperty('--photo','url("'+img.src+'")')
  img.removeAttribute('data-image')
 }
 function show(step){
  const old=sequence[index]
  index=(index+step+sequence.length)%sequence.length
  const active=sequence[index]
  loadPhoto(active)
  loadPhoto(sequence[(index+1)%sequence.length])
  cards.forEach(card=>{
   card.getAnimations().forEach(a=>a.cancel())
   card.inert=card!==active
   card.setAttribute('aria-hidden',String(card!==active))
  })
  if(step && !reduced.matches){
   const face={transform:'rotateY(0deg)',visibility:'visible'}
   old.animate([face,{transform:'rotateY('+(-step*90)+'deg)',visibility:'visible'}],{duration:265,easing:'ease-in'})
   active.animate([{transform:'rotateY('+(step*90)+'deg)'},face],{delay:265,duration:300,fill:'backwards',easing:'ease-out'})
  }
  controls.querySelector('.corner-number').textContent=String(Math.floor(index/2)+1).padStart(2,'0')
  controls.style.setProperty('--position',(index+1)*100/sequence.length+'%')
  schedule()
 }
 prev.onclick=()=>{setPause(true);show(-1)}
 next.onclick=()=>{setPause(true);show(1)}
 toggle.onclick=()=>setPause(!paused)
 deck.onmouseenter=()=>{hover=true;schedule()}
 deck.onmouseleave=()=>{hover=false;schedule()}
 deck.onfocusin=()=>setPause(true)
 document.addEventListener('visibilitychange',schedule)
 reduced.onchange=()=>setPause(reduced.matches)
 controls.hidden=false
 deck.classList.add('ready')
 setPause(paused)
 show(0)
})()
