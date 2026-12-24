import sharp from 'sharp'
import {readFile,writeFile} from 'node:fs/promises'

const svg = await readFile('public/favicon.svg','utf8')
const raster = size => sharp(Buffer.from(svg),{density:1440}).resize(size).png().toBuffer()
const sizes = [16,32,48]
const images = await Promise.all(sizes.map(raster))
const header = Buffer.alloc(6 + 16 * images.length)
header[2] = 1
header[4] = images.length
let offset = header.length
images.forEach((bytes,i) => {
  const start = 6+i*16
  header[start] = header[start+1] = sizes[i]
  header[start+4] = 1
  header[start+6] = 32
  header.writeUInt32LE(bytes.length,start+8)
  header.writeUInt32LE(offset,start+12)
  offset += bytes.length
})
await writeFile('public/favicon.ico',Buffer.concat([header,...images]))
for (const [index,size] of sizes.entries()) {
  if (size < 48) await writeFile(`public/favicon-${size}x${size}.png`,images[index])
}
for (const size of [192,512]) await writeFile(`public/icon-${size}.png`,await raster(size))
for (const [size,inner,name] of [[180,156,'apple-touch-icon'],[512,400,'icon-maskable-512']]) {
  await sharp({create:{width:size,height:size,channels:3,background:'white'}})
    .composite([{input:await raster(inner)}]).png().toFile(`public/${name}.png`)
}

const mark = svg.slice(svg.indexOf('<circle'),svg.indexOf('</svg>'))
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f8f9fc"/>
  <g transform="translate(72 66) scale(1.55)">${mark}</g>
  <g font-family="Arial, sans-serif" font-weight="bold" fill="#171824">
    <text x="142" y="108" font-size="39" letter-spacing="-1">Color Contrast Checker</text>
    <g font-size="97" letter-spacing="-5">
      <text x="70" y="287">Color Contrast</text>
      <text x="70" y="390">Checker</text>
    </g>
    <text x="77" y="536" font-size="36" fill="#4935d4" letter-spacing="-1">WCAG 2.2 · AA &amp; AAA</text>
    <g transform="translate(765 65)">
      <rect width="368" height="500" rx="46" fill="#e7e3ff"/>
      <path d="M0 250V46Q0 0 46 0H322Q368 0 368 46V250Z" fill="#4935d4"/>
      <g font-size="167" text-anchor="middle" letter-spacing="-9">
        <text x="178" y="171" fill="#e7e3ff">Aa</text>
        <text x="178" y="437" fill="#4935d4">Aa</text>
      </g>
      <rect x="95" y="214" width="178" height="72" rx="36" fill="#171824"/>
      <text x="184" y="264" fill="white" font-size="40" text-anchor="middle">6.13:1</text>
    </g>
  </g>
</svg>`
await sharp(Buffer.from(card)).png().toFile('public/og-image.png')

