export function normalize(value) {
  const hex = value.trim().replace(/^#/, '').toUpperCase()
  if (!/^([A-F0-9]{3}|[A-F0-9]{6})$/.test(hex)) return null
  return '#' + (hex.length === 3 ? hex.replace(/./g, '$&$&') : hex)
}

const rgb = hex => hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255)

export function toHSV(hex, previousHue = 0) {
  const [r,g,b] = rgb(hex)
  const v = Math.max(r,g,b)
  const d = v - Math.min(r,g,b)
  if (!d) return [previousHue, 0, v]
  const sector = v === r ? (g-b)/d : v === g ? 2+(b-r)/d : 4+(r-g)/d
  return [(sector*60+360)%360, d/v, v]
}

export function fromHSV(h,s,v) {
  const channels = [5,3,1].map(n => {
    const k = (n+h/60)%6
    const value = v*(1-s*Math.max(0,Math.min(k,4-k,1)))
    return Math.round(value*255).toString(16).padStart(2,'0')
  })
  return '#' + channels.join('').toUpperCase()
}

function luminance(hex) {
  const [r,g,b] = rgb(hex).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
  return .2126*r + .7152*g + .0722*b
}

export function contrast(a,b) {
  const x = luminance(a), y = luminance(b)
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}

// Keep the hue and saturation even when dragging through black or white.
export function ramp(hex) {
  const channels = rgb(hex)
  const high = Math.max(...channels), low = Math.min(...channels)
  const light = (high+low)/2
  const span = 1-Math.abs(2*light-1)
  const slopes = channels.map(c => span ? (c-light)/span : 0)
  return {
    light: light*100,
    at(percent) {
      const l = percent/100
      return '#' + slopes.map(s => Math.round(255*(l+s*(1-Math.abs(2*l-1))))
        .toString(16).padStart(2,'0')).join('').toUpperCase()
    }
  }
}
