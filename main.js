const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('.menu');
function showNav(open) {
  menu.setAttribute('aria-expanded', open);
  one('header').classList.toggle('expanded', open);
}
menu.onclick = () => showNav(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) showNav(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && one('.expanded')) { showNav(false); menu.focus(); }
});
const categories = all('.filters button');
const lists = all('.lists ul');
function category(index) {
  categories.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index);
    lists[i].hidden = i !== index;
  });
}
category(0);
categories.forEach((button, i) => button.onclick = () => category(i));

function carousel(root, count, render) {
  let current = 0;
  function go(index) {
    current = (index + count) % count;
    render(current);
  }
  root.querySelector('.next').onclick = () => go(current + 1);
  root.querySelector('.prev').onclick = () => go(current - 1);
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(current + 1);
    if (e.key === 'ArrowLeft') go(current - 1);
  });
  let start;
  root.addEventListener('touchstart', e => { start = e.touches[0]; }, {passive:true});
  root.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(current - Math.sign(dx));
    start = null;
  });
  return go;
}
const slides = all('.scene img');
carousel(one('.hero'), slides.length, n => {
  slides.forEach((slide, i) => {
    slide.classList.toggle('shown', i === n);
    slide.setAttribute('aria-hidden', i !== n);
  });
  one('.counter b').textContent = String(n + 1).padStart(2,'0');
});
const viewer = one('#viewer');
const gallery = all('.grid img');
const displayPhoto = carousel(viewer, gallery.length, n => {
  const photo = viewer.querySelector('img');
  photo.src = gallery[n].src;
  photo.alt = gallery[n].alt;
  viewer.querySelector('span').textContent = (n+1) + ' / ' + gallery.length;
});
gallery.forEach((img, i) => img.parentElement.onclick = () => {
  displayPhoto(i);
  viewer.showModal();
});
one('.book').onclick = e => {
  if (one('#booking').showModal) {
    e.preventDefault();
    one('#booking').showModal();
  }
};
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click',e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
});
