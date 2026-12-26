const services=[["Interiors", "Walls and woodwork", "Start with the things you’re keeping. The colour of your floorboards, favourite chair or curtains can guide the choice of wall colour and trim."], ["Colour advice", "A palette in daylight", "A soft green can look grey in the morning and golden in lamplight. We compare samples in the room before settling on a shade."], ["Exteriors", "A fresh front door", "A painted door frames the entrance to your home. Bring a picture of the brickwork and surrounding trim to help narrow down the colour."]];
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const images=[$('.picture img').src,"images/1.webp","images/2.webp"];
let selected=0;
function choose(n){
  selected=(n+3)%3;
  const [label,headline,body]=services[selected];
  all('[data-i]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.i===selected));
  $('#story h3').textContent=headline;
  $('#story p').textContent=body;
  $('.frame img').src=images[selected];
  $('.frame img').alt=label;
  if($('#caption')){
    $('#caption').textContent='0'+(selected+1)+' / 03   '+label;
    $('.picture img').src=images[selected];
    $('.picture img').alt=label;
  }
}
all('[data-i]').forEach(el=>el.onclick=()=>{
  choose(+el.dataset.i);
  if(el.closest('.choices'))$('#services').scrollIntoView();
});
if($('#caption')){
  $('#prev').onclick=()=>choose(selected-1);
  $('#next').onclick=()=>choose(selected+1);
}
if($('#light')){
  $('#light').oninput=()=>{
    const light=$('#light').value;
    $('output').textContent=light+'%';
    $('.picture img').style.filter='brightness('+light/85+')';
  }
}
all('#chips button').forEach(el=>el.onclick=()=>{
  all('#chips button').forEach(b=>b.setAttribute('aria-pressed',el===b));
  $('#shade').textContent=el.getAttribute('aria-label');
  $('.hero').style.setProperty('--paint',el.style.getPropertyValue('--swatch'));
});
const menu=$('#menu'), nav=$('nav');
function showMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
const modal=$('dialog');
function review(on){
  $('form').hidden=on;
  $('#review').hidden=!on;
  $('#heading').textContent=on?'Your request':$('.cta').textContent.trim();
}
all('[data-open]').forEach(el=>el.onclick=()=>{
  $('form').reset();review(false);
  $('#service').selectedIndex=selected;
  modal.showModal();
});
$('form').onsubmit=e=>{
  e.preventDefault();
  $('#result').textContent=all('select').map(el=>el.value).join(' · ');
  review(true);
  $('#edit').focus();
};
$('#edit').onclick=()=>{review(false);$('#service').focus()};
$('#close').onclick=$('#done').onclick=()=>modal.close();
