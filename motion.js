const toggle = document.querySelector('.toggle')
if(toggle){
  toggle.hidden = false
  document.documentElement.classList.add('enhanced')
  function menu(open){
    toggle.setAttribute('aria-expanded',String(open))
    toggle.textContent = open ? 'Close −' : 'Menu +'
  }
  toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true')
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true'){
      menu(false)
      toggle.focus()
    }
  })
}
const scene = document.querySelector('.scene')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
if(scene){
  const slides = [scene.querySelector('picture'),...document.querySelectorAll('#main .grid-3 picture')]
  let index = 0
  scene.querySelectorAll('button').forEach((button,i)=>{
    button.onclick = () => {
      index = (index + (i ? 1 : -1) + slides.length) % slides.length
      const next = slides[index].cloneNode(true)
      next.querySelector('img').loading = 'eager'
      next.querySelector('source').sizes = '(min-width: 801px) 58vw, 100vw'
      scene.querySelector('picture').replaceWith(next)
      scene.querySelector('span').textContent = String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')
      if(!reduce.matches) next.animate([{opacity:.4,transform:'translateZ(-65px)'},{opacity:1}],{duration:450})
    }
  })
}
if(!reduce.matches && matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.scene,.grid-3 figure').forEach(el=>{
    el.onpointermove = e=>{
      const r = el.getBoundingClientRect()
      el.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*12+'deg')
      el.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*10+'deg')
    }
    el.onpointerleave = ()=>{el.style.removeProperty('--x');el.style.removeProperty('--y')}
  })
}
