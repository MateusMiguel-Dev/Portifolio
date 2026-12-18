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
const links=[...document.querySelectorAll('aside a')]
function highlight(){
  let active=links[0]
  for(const link of links) if(document.querySelector(link.hash).getBoundingClientRect().top<=150) active=link
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=links.at(-1)
  for(const link of links) if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
}
addEventListener('scroll',highlight,{passive:true})
addEventListener('resize',highlight)
highlight()
const frame=document.querySelector('iframe')
frame.addEventListener('load',()=>{
  const body=frame.contentDocument.body
  new ResizeObserver(()=>frame.style.height=body.getBoundingClientRect().height+4+'px').observe(body)
})
