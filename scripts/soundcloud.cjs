// Run with Node and rsvg-convert. Use the same 226px card as SoundCloud-21.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const advent = path.resolve(__dirname, '../dist/sweaty-effe/advent')
const root = path.resolve(__dirname, '../../exports/techno-advent')
const output = path.join(root, 'SoundCloud')
const css = fs.readFileSync(path.join(advent, 'advent.css'), 'utf8')
global.window = {}
require(path.join(advent, 'sets.js'))
const sets = Object.entries(window.ADVENT_CONFIG.sets).filter(([, set]) => set.image)
const selected = process.argv.slice(2).map(n => n.padStart(2, '0'))
const card = 226
const selector = '.door > .door-artwork-frame > .door-artwork'

function layout(file) {
  // Only the card selectors apply here. Ignore the modal thumbnail crops.
  const rules = {}
  for (const [, selectors, body] of css.replace(/\/\*[^]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const names = selectors.split(',').map(s => s.trim())
    if (names.includes(selector) || names.includes(selector + '[src$="' + file + '"]')) {
      for (const [, key, value] of body.matchAll(/([\w-]+):\s*([^;]+)/g)) rules[key] = value.trim()
    }
  }
  if (rules['object-fit'] === 'cover') return {x: 0, y: 0, size: card}
  const width = rules.width?.match(/^min\(([.\d]+)cqw, calc\(\(100cqh - ([.\d]+)px\) \* ([.\d]+)\)\)$/)
  const offset = rules.transform?.match(/^translate\(-([.\d]+)%, -([.\d]+)%\)$/)
  if (!width || !offset || rules.left !== '50%' || rules.top !== 'calc(50% - 2px)') {
    throw Error('Verifica il layout CSS di ' + file)
  }
  const size = Math.min(card * width[1] / 100, (card - width[2]) * width[3])
  return {x: card/2 - size * offset[1]/100, y: card/2 - 2 - size * offset[2]/100, size}
}

function svg(pixels, view, content) {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${pixels}" height="${pixels}" viewBox="0 0 ${view} ${view}">${content}</svg>`
  return execFileSync('rsvg-convert', ['--unlimited'], {input: xml, maxBuffer: 32*1024*1024})
}

function image(png, x, y, size) {
  return `<image x="${x}" y="${y}" width="${size}" height="${size}" xlink:href="data:image/png;base64,${png.toString('base64')}"/>`
}

function save(file, data) {
  if (fs.existsSync(file)) {
    const old = fs.readFileSync(file)
    if (old.equals(data)) return
    const history = path.join(root, 'SoundCloud-archivio')
    fs.mkdirSync(history, {recursive:true})
    fs.writeFileSync(path.join(history, Date.now() + '-' + path.basename(file)), old, {flag:'wx'})
  }
  fs.writeFileSync(file, data)
}

const days = sets.map(([date]) => date.slice(-2))
for (const day of selected) if (!days.includes(day)) throw Error('Artwork assente per ' + day)
fs.mkdirSync(output, {recursive:true})
let grid = '<rect width="100%" height="100%" fill="#222"/>'
const tile = 240
const cols = Math.ceil(Math.sqrt(sets.length))
for (const [i, [, set]] of sets.entries()) {
  const day = days[i]
  const target = path.join(output, 'SoundCloud-' + day + '.png')
  if (!selected.length || selected.includes(day)) {
    const source = fs.readFileSync(path.join(advent, set.image))
    if (source.toString('ascii', 1, 4) !== 'PNG' || source.readUInt32BE(16) !== source.readUInt32BE(20)) {
      throw Error('Verifica formato e proporzioni di ' + set.image)
    }
    const {x,y,size} = layout(path.basename(set.image))
    const art = '<rect width="100%" height="100%" fill="black"/>' + image(source,x,y,size)
    save(target, svg(2000, card, art))
    console.log(path.basename(target), set.image)
  }
  if (!fs.existsSync(target)) continue
  const x = i % cols * tile + 4, y = Math.floor(i / cols) * tile + 4
  grid += image(fs.readFileSync(target), x, y, tile-8)
  grid += `<text x="${x+12}" y="${y+24}" font-family="monospace" font-size="15" fill="white">${day}</text>`
}
save(path.join(root, 'SoundCloud-anteprima.png'), svg(tile*cols, tile*cols, grid))
