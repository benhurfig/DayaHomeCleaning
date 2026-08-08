const logoMenu=document.querySelector('#logo-menu-toggle');
const nav=document.querySelector('#main-nav');
const startButton=document.querySelector('.get-started>button');
const startMenu=document.querySelector('#start-menu');

logoMenu?.addEventListener('click',event=>{
  if(window.matchMedia('(max-width:900px)').matches){
    event.preventDefault();
    const open=logoMenu.getAttribute('aria-expanded')==='true';
    logoMenu.setAttribute('aria-expanded',String(!open));
    logoMenu.classList.toggle('menu-open',!open);
    nav.classList.toggle('open',!open);
  }
});

nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  logoMenu?.setAttribute('aria-expanded','false');
  logoMenu?.classList.remove('menu-open');
  nav.classList.remove('open');
}));

startButton?.addEventListener('click',()=>{
  const open=startButton.getAttribute('aria-expanded')==='true';
  startButton.setAttribute('aria-expanded',String(!open));
  startMenu.classList.toggle('open',!open);
});

document.addEventListener('click',event=>{
  if(!event.target.closest('.get-started')){
    startButton?.setAttribute('aria-expanded','false');
    startMenu?.classList.remove('open');
  }
});
