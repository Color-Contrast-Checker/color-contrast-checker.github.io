import { contrast, normalize, ramp } from './color.js'

const $ = selector => document.querySelector(selector)
const panels = [...document.querySelectorAll('.panel')]
const defaults = panels.map(panel => panel.querySelector('[type=text]').value)
const url = new URL(location.href)
let colors = ['fg','bg'].map((key,i) => normalize(url.searchParams.get(key) || '') || defaults[i])
let ramps = colors.map(ramp)
let timer

async function copy(value, message) {
  try {
    await navigator.clipboard.writeText(value)
    $('#toast').textContent = message
    clearTimeout(timer)
    timer = setTimeout(() => $('#toast').textContent = '', 2000)
  } catch {
    prompt('Copy this value', value)
  }
}

function render(active) {
  const [fg,bg] = colors
  const score = contrast(fg,bg)
  panels.forEach((panel,i) => {
    const hex = colors[i]
    panel.style.backgroundColor = hex
    panel.style.color = contrast(hex,'#FFFFFF') >= 4.5 ? 'white' : contrast(hex,'#111119') >= 4.5 ? '#111119' : 'black'
    const field = panel.querySelector('[type=text]')
    if (field !== active) {
      field.value = hex
      field.removeAttribute('aria-invalid')
      panel.querySelector('small').hidden = true
    }
    panel.querySelector('[type=color]').value = hex
    const range = panel.querySelector('[type=range]')
    if(range !== active) range.value = ramps[i].light
    range.style.setProperty('--mid',ramps[i].at(50))
    range.style.setProperty('--color',hex)
  })
  $('.number strong').textContent = score.toFixed(2)
  $('.meter i').style.left = (score-1)*5+'%'
  document.querySelectorAll('[data-min]').forEach(item => {
    const pass = score >= Number(item.dataset.min)
    item.classList.toggle('fail',!pass)
    item.querySelector('em').textContent = pass ? 'Pass' : 'Fail'
  })
  Object.assign($('.sample').style,{backgroundColor:bg,color:fg})
  $('#fix').hidden = score >= 4.5
  if(active) {
    url.searchParams.set('fg',fg.slice(1))
    url.searchParams.set('bg',bg.slice(1))
  }
}

function replace(pair, hash = location.hash) {
  colors = pair
  ramps = pair.map(ramp)
  render(true)
  syncUrl(hash)
}

function syncUrl(hash = location.hash) {
  if(colors.every((hex,i)=>hex===defaults[i])) {
    url.searchParams.delete('fg')
    url.searchParams.delete('bg')
  }
  url.hash = hash
  history.replaceState(null,'',url)
}

panels.forEach((panel,i) => {
  const field = panel.querySelector('[type=text]')
  const picker = panel.querySelector('[type=color]')
  const range = panel.querySelector('[type=range]')
  panel.querySelector('button').onclick = () => copy(colors[i],'HEX copied')
  field.onfocus = () => field.select()
  field.oninput = () => {
    const hex = normalize(field.value)
    field.setAttribute('aria-invalid',String(!hex))
    panel.querySelector('small').hidden = !!hex
    if(hex) {
      colors[i] = hex
      ramps[i] = ramp(hex)
      render(field)
    }
  }
  field.onblur = () => { render(); syncUrl() }
  field.onkeydown = e => { if(e.key==='Enter' && normalize(field.value)) field.blur() }
  picker.oninput = () => {
    colors[i] = picker.value.toUpperCase()
    ramps[i] = ramp(colors[i])
    render(picker)
  }
  range.oninput = () => {
    colors[i] = ramps[i].at(Number(range.value))
    render(range)
  }
  range.onchange = picker.onchange = () => syncUrl()
})

$('#swap').onclick = () => {
  colors.reverse()
  ramps.reverse()
  render(true)
  syncUrl()
}
$('#reset').onclick = () => replace([...defaults])
$('#random').onclick = () => replace(colors.map(() =>
  '#' + Math.floor(Math.random()*16777216).toString(16).padStart(6,'0').toUpperCase()
))
$('#fix').onclick = () => {
  const {light,at} = ramps[0]
  for(let step=1;step<=1000;step++) {
    for(const l of [light-step/10,light+step/10]) {
      const next = at(Math.max(0,Math.min(100,l)))
      if(contrast(next,colors[1])>=4.5) return replace([next,colors[1]])
    }
  }
}
$('#share').onclick = () => {
  const link = new URL(location.origin+location.pathname)
  link.searchParams.set('fg',colors[0].slice(1))
  link.searchParams.set('bg',colors[1].slice(1))
  copy(link.href,'Link copied')
}
$('#edit').onclick = () => {
  $('#example').focus()
  window.getSelection()?.selectAllChildren($('#example'))
}
$('#theme').setAttribute('aria-pressed',String(document.documentElement.classList.contains('dark')))
$('#theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark')
  $('#theme').setAttribute('aria-pressed',String(dark))
  try { localStorage.contrastKitTheme = dark ? 'dark' : 'light' } catch {}
}
document.querySelectorAll('[data-example]').forEach(button => {
  button.onclick = () => {
    replace([button.dataset.fg,button.dataset.bg], '')
    $('#Foreground').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
})
render()
