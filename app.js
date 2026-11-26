const menu = document.querySelector('.menu-button');
if(menu){const nav=document.querySelector('#mobile-nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open;menu.textContent=open?'Menu':'Close';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.textContent='Menu';}));}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b===button;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});let count=0;document.querySelectorAll('.project').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;if(!card.hidden)count++;});document.querySelector('#filter-status').textContent=`Showing ${count} ${count===1?'project':'projects'}.`;}));
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{await navigator.clipboard.writeText(button.dataset.copy);status.textContent='Email address copied.';}catch{status.textContent=button.dataset.copy;}}));
document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());

const spotlight = document.querySelector('.spotlight');
if (spotlight) {
  const viewport = spotlight.querySelector('.spot-window');
  const slides = [...viewport.children];
  const choices = [...spotlight.querySelectorAll('.spot-select button')];
  const pause = spotlight.querySelector('.spot-pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let selected = 0;
  spotlight.hidden = false;

  function selectSlide(index, animate = true) {
    selected = index;
    viewport.scrollTo({left: index * viewport.clientWidth, behavior: animate && !motion.matches ? 'smooth' : 'instant'});
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.tabIndex = active ? 0 : -1;
      slide.setAttribute('aria-hidden', String(!active));
      choices[i].setAttribute('aria-pressed', String(active));
    });
  }
  function setPaused(value) {
    paused = value;
    pause.textContent = paused ? 'Play' : 'Pause';
    pause.setAttribute('aria-label', paused ? 'Play automatic rotation' : 'Pause automatic rotation');
  }
  choices.forEach((button, index) => {
    button.addEventListener('click', () => selectSlide(index));
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectSlide(index);
    });
    button.addEventListener('focus', () => selectSlide(index));
  });
  pause.addEventListener('click', () => setPaused(!paused));
  motion.addEventListener('change', () => setPaused(motion.matches));
  new ResizeObserver(() => selectSlide(selected, false)).observe(viewport);
  setPaused(paused);
  setInterval(() => {
    if (!paused && !document.hidden && !spotlight.matches(':hover, :focus-within')) {
      selectSlide((selected + 1) % slides.length);
    }
  }, 5500);
}
const photo = document.querySelector('.hero-photo');
photo?.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;
  const bounds = photo.getBoundingClientRect();
  photo.style.setProperty('--photo-x', ((event.clientX - bounds.left) / bounds.width - .5) * 8 + 'px');
  photo.style.setProperty('--photo-y', ((event.clientY - bounds.top) / bounds.height - .5) * 8 + 'px');
});

// Preserve previously shared section links after moving sections to their own pages.
if (document.querySelector('.hero')) {
  const previousSections = {'#work':'work.html', '#about':'about.html', '#approach':'about.html#methods', '#contact':'about.html#contact'};
  if (previousSections[location.hash]) location.replace(previousSections[location.hash]);
}
if (location.hash === '#methods') document.querySelector('#methods')?.setAttribute('open', '');
