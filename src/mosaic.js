// Gap-exact photo mosaic. Every tile keeps its image's own aspect ratio, so nothing is cropped
// and no empty space is left. Candidate layouts are "slicing" trees over the images in their
// original order (a row of columns of rows ...). Each candidate is scored for the given width
// and the best one is placed.

const treeCache = new Map()

// All ways to cut n items into 2 or more consecutive groups.
function compositions(n) {
  const result = []
  const walk = (left, parts) => {
    if (left === 0) {
      if (parts.length > 1) result.push(parts)
      return
    }
    for (let k = 1; k <= left; k++) walk(left - k, [...parts, k])
  }
  walk(n, [])
  return result
}

// Tree shapes for n leaves, root split in direction `dir` ('row' | 'col'). Leaves hold indices.
function shapes(lo, hi, dir) {
  const key = `${lo}:${hi}:${dir}`
  if (treeCache.has(key)) return treeCache.get(key)
  let out
  if (hi - lo === 1) {
    out = [{ leaf: lo }]
  } else {
    out = []
    const other = dir === 'row' ? 'col' : 'row'
    for (const parts of compositions(hi - lo)) {
      let combos = [[]]
      let start = lo
      for (const size of parts) {
        const options = shapes(start, start + size, other)
        combos = combos.flatMap((c) => options.map((o) => [...c, o]))
        start += size
      }
      for (const children of combos) out.push({ dir, children })
    }
  }
  treeCache.set(key, out)
  return out
}

// Each node's height is affine in its width: h = a * w + b (b comes from the gaps).
function measure(node, ratios, gap) {
  if ('leaf' in node) return { a: 1 / ratios[node.leaf], b: 0 }
  const kids = node.children.map((c) => measure(c, ratios, gap))
  const gaps = gap * (kids.length - 1)
  if (node.dir === 'row') {
    const s = kids.reduce((t, k) => t + 1 / k.a, 0)
    const bs = kids.reduce((t, k) => t + k.b / k.a, 0)
    return { a: 1 / s, b: (bs - gaps) / s, kids }
  }
  return { a: kids.reduce((t, k) => t + k.a, 0), b: kids.reduce((t, k) => t + k.b, 0) + gaps, kids }
}

function place(node, m, x, y, w, gap, tiles) {
  const h = m.a * w + m.b
  if ('leaf' in node) {
    tiles[node.leaf] = { x, y, w, h }
    return
  }
  node.children.forEach((child, i) => {
    const k = m.kids[i]
    if (node.dir === 'row') {
      const cw = (h - k.b) / k.a
      place(child, k, x, y, cw, gap, tiles)
      x += cw + gap
    } else {
      const ch = k.a * w + k.b
      place(child, k, x, y, w, gap, tiles)
      y += ch + gap
    }
  })
}

function depth(node) {
  return 'leaf' in node ? 0 : 1 + Math.max(...node.children.map(depth))
}

/**
 * @param {number[]} ratios width / height of each image, in display order
 * @param {number} width available width in px
 * @param {{ gap?: number, compact?: boolean }} options
 * @returns {{ width: number, height: number, tiles: {x:number,y:number,w:number,h:number}[] }}
 */
export function layoutMosaic(ratios, width, { gap = 10, compact = false } = {}) {
  const n = ratios.length
  const narrow = width < 420
  // Preferred overall height grows with the number of photos; phones get a bit more height.
  const shape = n <= 2 ? 0.75 : n === 3 ? 0.75 : 1.05
  const target = width * shape * (narrow ? 1.15 : 1) * (compact ? 0.55 : 1)
  const maxHeight = compact ? 260 : narrow ? 560 : 540
  // Smallest comfortable tile side: below this, photos get hard to read.
  const minSide = Math.max(compact ? 60 : 100, width * 0.26)

  // Small sets may be reordered when that packs better (e.g. a tall photo beside two wide ones).
  // Larger sets keep their order to keep the search cheap.
  const orders = n <= 4 ? permutations(n) : [[...Array(n).keys()]]

  let best = null
  for (const order of orders) {
    const r = order.map((i) => ratios[i])
    const orderCost = 0.04 * inversions(order)
    for (const dir of n === 1 ? ['row'] : ['row', 'col']) {
      for (const tree of shapes(0, n, dir)) {
        const m = measure(tree, r, gap)
        let w = width
        if (m.a * w + m.b > maxHeight) w = (maxHeight - m.b) / m.a
        if (w <= 0) continue
        const height = m.a * w + m.b
        const placed = []
        place(tree, m, 0, 0, w, gap, placed)
        const tiles = []
        order.forEach((orig, pos) => { tiles[orig] = placed[pos] })

        let cost = Math.log(height / target) ** 2 + orderCost
        cost += 4 * Math.log(width / w) ** 2 // prefer layouts that fill the width
        let maxArea = 0
        for (const t of tiles) {
          const side = Math.min(t.w, t.h)
          if (side < minSide) cost += 12 * Math.log(minSide / side) ** 2
          maxArea = Math.max(maxArea, t.w * t.h)
        }
        // The first photo leads: nudge it to be the largest tile.
        cost += 0.2 * (1 - (tiles[0].w * tiles[0].h) / maxArea)
        cost += 0.015 * depth(tree) // simpler arrangements win ties
        if (!best || cost < best.cost) best = { cost, width: w, height, tiles }
      }
    }
  }
  return best
}

function permutations(n) {
  if (n === 1) return [[0]]
  return permutations(n - 1).flatMap((p) =>
    Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]))
}

function inversions(order) {
  let count = 0
  for (let i = 0; i < order.length; i++) for (let j = i + 1; j < order.length; j++) if (order[i] > order[j]) count++
  return count
}
