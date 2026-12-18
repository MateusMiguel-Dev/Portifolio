const menu=document.querySelector('#mobileNav'),burger=document.querySelector('#burgerBtn'),theme=document.querySelector('#themeToggle')
burger.onclick=()=>{const open=menu.classList.toggle('open');burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){burger.click();burger.focus()}})
function setTheme(dark){
  document.documentElement.dataset.theme=dark?'dark':'light'
  theme.setAttribute('aria-pressed',dark)
  theme.setAttribute('aria-label',dark?'Ativar modo claro':'Ativar modo escuro')
  theme.querySelector('svg').style.fill=dark?'currentColor':'none'
}
try{setTheme(localStorage.getItem('portfolio-theme')==='dark')}catch{setTheme(false)}
theme.onclick=()=>{
  setTheme(document.documentElement.dataset.theme!=='dark')
  try{localStorage.setItem('portfolio-theme',document.documentElement.dataset.theme)}catch{}
}
