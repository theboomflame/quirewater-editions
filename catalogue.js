
const shelf=document.querySelector('#catalogue');
if(shelf){
 const cards=[...shelf.querySelectorAll('[data-topic]')];
 const controls=[...document.querySelectorAll('[data-filter]')];
 const status=document.querySelector('#count');
 controls.forEach(button=>button.addEventListener('click',()=>{
  const topic=button.dataset.filter;
  controls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  for(const card of cards)card.hidden=topic!=='All'&&card.dataset.topic!==topic;
  const visible=cards.filter(card=>!card.hidden).length;
  status.textContent=visible+' '+(visible===1?'book':'books');
 }));
}

