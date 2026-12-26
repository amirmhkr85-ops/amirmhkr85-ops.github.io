const menu = document.querySelector('button')
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open))
  document.querySelector('nav').classList.toggle('open', open)
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => { if(event.target !== menu) toggle(false) })
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggle(false)
    menu.focus()
  }
})
