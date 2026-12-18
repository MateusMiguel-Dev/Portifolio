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

document.querySelectorAll('.gallery').forEach(gallery=>{
  const strip=gallery.querySelector('.strip'), items=strip.children
  const controls=gallery.querySelector('.controls'), [prev,next]=controls.querySelectorAll('button')
  controls.hidden=false
  function update(){
    const step=items[1].offsetLeft-items[0].offsetLeft
    const first=Math.round(strip.scrollLeft/step)
    const count=Math.round((strip.clientWidth-items[0].offsetWidth)/step)+1
    const label=(first+1)+(count>1?'–'+Math.min(first+count,items.length):'')+' / '+items.length
    if(controls.firstElementChild.textContent!==label) controls.firstElementChild.textContent=label
    prev.setAttribute('aria-disabled',strip.scrollLeft<2)
    next.setAttribute('aria-disabled',strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2)
  }
  ;[prev,next].forEach((button,i)=>button.onclick=()=>{
    if(button.getAttribute('aria-disabled')==='true')return
    strip.scrollBy({left:(i?1:-1)*(items[1].offsetLeft-items[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  })
  strip.addEventListener('scroll',update,{passive:true})
  new ResizeObserver(update).observe(strip)
  update()
})