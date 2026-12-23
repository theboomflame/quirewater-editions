
const shelf=document.querySelector('#catalogue');
if(shelf){
 const cards=[...shelf.querySelectorAll('[data-topic]')];
 const controls=[...document.querySelectorAll('[data-filter]')];
 const status=document.querySelector('#count');
 controls.forEach(button=>button.addEventListener('click',()=>{
  const topic=button.dataset.filter;
  controls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  const motion=typeof window!=='undefined'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const card of cards){
   const hidden=topic!=='All'&&card.dataset.topic!==topic;
   const returning=card.hidden&&!hidden;
   card.hidden=hidden;
   if(returning&&motion&&card.animate)card.animate([{opacity:.45,transform:'translateX(-7px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
  }
  const visible=cards.filter(card=>!card.hidden).length;
  status.textContent=visible+' '+(visible===1?'book':'books');
 }));
}

