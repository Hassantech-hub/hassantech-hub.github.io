const find = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const menu = find('#menu')
function closeMenu(){ menu.setAttribute('aria-expanded','false') }
menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click',e => { if(!menu.contains(e.target)) closeMenu() })
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
find('header').onfocusout = e => { if(!find('header').contains(e.relatedTarget)) closeMenu() }

const area = find('#area')
const pins = all('.map button')
const choices = all('article button')
const selection = find('#selection')
const result = find('#result')
const next = find('#next')
const context = find('#context')
const form = find('#enquiry')
const done = find('#done')
let plan = ''
function resetResult(){
  result.textContent=''
  next.hidden=true
  context.hidden=true
  form.hidden=false
  done.hidden=true
  pins.forEach(pin=>pin.setAttribute('aria-pressed',pin.textContent===area.value))
}
choices.forEach(button=>{
  const card=button.closest('article')
  const name=card.querySelector('h3').textContent
  button.setAttribute('aria-label','Select '+name+' plan')
  button.setAttribute('aria-pressed','false')
  button.onclick=()=>{
    choices.forEach(item=>{
      item.setAttribute('aria-pressed',item===button)
      item.textContent=item===button?'Selected ✓':'Select plan'
    })
    plan=[name,...[...card.querySelectorAll('strong')].map(s=>s.textContent)].join(' · ')+'/month'
    selection.textContent=plan
    selection.hidden=false
    resetResult()
    location.hash='coverage'
    area.focus({preventScroll:true})
  }
})
area.onchange=resetResult
function checkCoverage(){
  resetResult()
  const available=['Ikeja','Lekki','Ikoyi','Yaba'].includes(area.value)
  result.textContent=available?'Demo coverage available in '+area.value+'.':
    area.value==='Ikorodu'?'Ikorodu is on the demo waiting list.':'This area is outside the demo network.'
  context.textContent=[available?'Installation enquiry':'Coverage enquiry',area.value,plan].filter(Boolean).join(' · ')
  context.hidden=false
  next.hidden=false
  next.textContent=available?'Continue to enquiry →':'Ask about future coverage →'
}
pins.forEach(pin=>pin.onclick=()=>{
  area.value=pin.textContent
  checkCoverage()
  if(innerWidth<=800) find('#check').scrollIntoView({block:'nearest'})
})
find('#check').onsubmit=e=>{e.preventDefault();checkCoverage()}
next.onclick=()=>{find('#person').focus({preventScroll:true})}
const message=find('textarea')
message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Enter a message.')
form.onsubmit=e=>{
  e.preventDefault()
  form.reset()
  form.hidden=true
  done.hidden=false
  done.focus()
}
find('#done button').onclick=()=>{
  done.hidden=true
  form.hidden=false
  find('#person').focus()
}
resetResult()
