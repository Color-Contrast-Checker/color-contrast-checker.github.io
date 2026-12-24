import { normalize, toHSV, fromHSV } from './color.js'

const dialog = document.querySelector('#picker')
const find = selector => dialog.querySelector(selector)
const spectrum = find('.spectrum')
const hexField = find('.hex')
const system = find('[type=color]')
const hue = find('.hue')
const saturation = find('.saturation')
const brightness = find('.brightness')

export function openPicker(name, initial, update, commit) {
  let [h,s,v] = toHSV(initial)
  find('h2').textContent = name
  function draw(editing = false) {
    const hex = fromHSV(h,s,v)
    if (!editing) {
      hexField.value = hex
      hexField.removeAttribute('aria-invalid')
    }
    system.value = hex
    hue.value = h
    saturation.value = s*100
    brightness.value = v*100
    dialog.style.setProperty('--chosen',hex)
    dialog.style.setProperty('--tone',fromHSV(h,1,1))
    spectrum.style.setProperty('--x',s*100+'%')
    spectrum.style.setProperty('--y',(1-v)*100+'%')
    update(hex)
  }
  function move(event) {
    if (!spectrum.hasPointerCapture(event.pointerId)) return
    const box = spectrum.getBoundingClientRect()
    s = Math.min(1,Math.max(0,(event.clientX-box.left)/box.width))
    v = 1-Math.min(1,Math.max(0,(event.clientY-box.top)/box.height))
    draw()
  }
  spectrum.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return
    spectrum.setPointerCapture(event.pointerId)
    move(event)
  }
  spectrum.onpointermove = move
  hue.oninput = () => { h = hue.valueAsNumber; draw() }
  saturation.oninput = () => { s = saturation.valueAsNumber/100; draw() }
  brightness.oninput = () => { v = brightness.valueAsNumber/100; draw() }
  system.oninput = () => {
    [h,s,v] = toHSV(system.value,h)
    draw()
  }
  hexField.onfocus = () => hexField.select()
  hexField.oninput = () => {
    const hex = normalize(hexField.value)
    hexField.setAttribute('aria-invalid',String(!hex))
    if (!hex) return
    ;[h,s,v] = toHSV(hex,h)
    draw(true)
  }
  hexField.onblur = () => draw()
  hexField.onkeydown = event => {
    if (event.key === 'Enter' && normalize(hexField.value)) dialog.close()
  }
  dialog.onclose = () => commit()
  draw()
  dialog.showModal()
}

find('.close').onclick = find('.done').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target !== dialog) return
  const box = dialog.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close()
}
