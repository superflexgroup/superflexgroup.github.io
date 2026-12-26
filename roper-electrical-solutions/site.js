const services=[["Lighting", "Set the mood", "Kitchen lighting has two jobs. Bright, even light helps with cooking, while softer pendants make the same space work for a late dinner."], ["Sockets & wiring", "Power in the right places", "Plan sockets around the way you use a room. A desk, a coffee station or a new appliance can all change where you need power."], ["EV charging", "Charge where you park", "Tell us where your car parks and what charger you have in mind. A site assessment can establish the cable route and installation options."]];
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
