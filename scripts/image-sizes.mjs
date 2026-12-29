// Writes src/image-sizes.json ({ "file.jpg": [width, height] }) for everything in public/images,
// so galleries can lay out photos by their real aspect ratio before the images load.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('../public/images/', import.meta.url))
const out = fileURLToPath(new URL('../src/image-sizes.json', import.meta.url))

function pngSize(buf) {
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
}

function jpegSize(buf) {
  let i = 2
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue }
    const marker = buf[i + 1]
    // SOF0..SOF15 carry the frame size; C4 (DHT), C8 (JPG), CC (DAC) are not frames.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue }
    i += 2 + buf.readUInt16BE(i + 2)
  }
  return null
}

const sizes = {}
for (const file of readdirSync(dir).sort()) {
  if (file.startsWith('.')) continue
  const buf = readFileSync(join(dir, file))
  let size = null
  if (buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG') size = pngSize(buf)
  else if (buf[0] === 0xff && buf[1] === 0xd8) size = jpegSize(buf)
  if (size) sizes[file] = size
  else console.warn(`image-sizes: skipped ${file} (unsupported format)`)
}

const lines = Object.entries(sizes).map(([f, [w, h]]) => `  ${JSON.stringify(f)}: [${w}, ${h}]`)
writeFileSync(out, `{\n${lines.join(',\n')}\n}\n`)
console.log(`image-sizes: ${Object.keys(sizes).length} images`)
