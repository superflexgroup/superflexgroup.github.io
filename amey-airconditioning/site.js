const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('.mobile');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('nav').classList.toggle('open',open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const pictures = all('.photos img');
const tabs = all('.tabs button');
const descriptions = [
  $('#roomCopy').textContent,
  'A bedroom needs gentle airflow at night. We look at where the bed sits and compare quiet settings so you can cool the room without a draught across your pillow.',
  'Computers, people and afternoon sun can quickly warm up an office. We take the desk layout and busiest hours into account when recommending a unit.'
];
let room = 0;
function showRoom(i) {
  room = (i + pictures.length) % pictures.length;
  pictures.forEach((img,n) => {
    img.classList.toggle('active', n === room);
    img.setAttribute('aria-hidden', String(n !== room));
  });
  $('.counter b').textContent = '0' + (room+1);
  $('.track').style.setProperty('--progress', (room+1)*100/3+'%');
  $('#room').textContent = tabs[room].textContent;
  showExample(room);
}
let example = 1;
function showExample(i){
  example = i;
  tabs.forEach((tab,n) => tab.setAttribute('aria-pressed', String(n===i)));
  $('#roomCopy').textContent = descriptions[i];
  $('#spacePic').src = pictures[i].src;
  $('#spacePic').alt = tabs[i].textContent + ' air conditioning concept';
}
showExample(example);
tabs.forEach((button,i) => button.onclick = () => showRoom(i));
all('.arrows button').forEach((button,i) => button.onclick = () => showRoom(room+(i?1:-1)));
let start;
$('.hero').addEventListener('touchstart',e=>{start = e.touches[0];},{passive:true});
$('.hero').addEventListener('touchend',e=>{
  const dx = e.changedTouches[0].clientX-start.clientX;
  if(Math.abs(dx)>65 && Math.abs(e.changedTouches[0].clientY-start.clientY)<45) showRoom(room+(dx>0?-1:1));
});
const modal = $('#quote'), form = $('form'), fields = form.elements;
const guides = {
  Installation:'We’ll look at room sizes, sunlight and possible positions for the indoor and outdoor units.',
  Servicing:'A service includes checking the filters, airflow and drainage, then testing how the unit runs.',
  Repairs:'Tell us which space is affected. For a real visit, a model number and any fault code will help with diagnosis.'
};
function setGuide(){ $('#guide').textContent = guides[fields.service.value]; }
function reviewMode(review) {
  form.hidden = review;
  $('#review').hidden = !review;
  $('#quoteTitle').textContent = review?'Your request':'Request a quote';
}
fields.service.onchange = setGuide;
all('[data-quote],[data-service]').forEach(button => button.onclick = () => {
  form.reset();
  fields.service.value = button.dataset.service || button.dataset.quote || 'Installation';
  fields.space.selectedIndex = button.closest('#spaces') ? example : room;
  setGuide();
  reviewMode(false);
  modal.showModal();
});
form.onsubmit = event => {
  event.preventDefault();
  $('#summary').textContent = [fields.service.value, fields.space.value,fields.count.value].join(' · ');
  reviewMode(true);
  $('#edit').focus();
};
$('#edit').onclick = () => { reviewMode(false); fields.service.focus(); };
all('.close,#done').forEach(button => button.onclick = () => modal.close());
