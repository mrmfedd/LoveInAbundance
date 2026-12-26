// The heart and the family holding hands, redrawn from the Love In Abundance logo.
const C = { pink: '#ff3d9a', violet: '#a24bff', sky: '#35c6f4', green: '#2fbf71', sun: '#ffc928', orange: '#ff8a1f', red: '#f0304a' }
const G = 590
const people = [
  { x: 62, h: 170, c: ['sun', 'red', 'violet', 'pink', 'sky', 'green'], hair: 'puffs' },
  { x: 160, h: 330, c: ['orange', 'green', 'violet', 'sky', 'pink', 'sun'], hair: 'crop' },
  { x: 268, h: 238, c: ['violet', 'sky', 'orange', 'red', 'green', 'sun'], hair: 'crop' },
  { x: 368, h: 262, c: ['pink', 'violet', 'sun', 'green', 'orange', 'sky'], hair: 'bun', skirt: 1 },
  { x: 474, h: 322, c: ['green', 'pink', 'sky', 'orange', 'violet', 'sun'], hair: 'long', skirt: 1 },
  { x: 594, h: 376, c: ['sky', 'violet', 'orange', 'green', 'red', 'sun'], hair: 'crop' },
]
const line = (a, b, c, w) => `<path d="M${a} L${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
const pt = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`

export function family() {
  const P = people.map(p => {
    const top = G - p.h, r = 9 + p.h * 0.052, sh = top + r * 2 + p.h * 0.05
    return { ...p, top, r, sh, sw: p.h * 0.088, hip: G - p.h * 0.45, w: p.h * 0.066, k: p.c.map(n => C[n]) }
  })
  const hands = P.slice(1).map((b, i) => { const a = P[i]; return [(a.x + b.x) / 2, Math.max(a.sh + 18, (a.hip + b.hip) / 2 + 4)] })
  const arm = (p, side, [hx, hy], up) => {
    const sx = p.x + side * p.sw, sy = p.sh + p.w * 0.5
    const ex = (sx + hx) / 2 + side * 3, ey = (sy + hy) / 2 + (up ? 12 : 10)
    return line(pt(sx, sy), pt(ex, ey), p.k[side < 0 ? 2 : 3], p.w) + line(pt(ex, ey), pt(hx, hy), p.k[side < 0 ? 4 : 1], p.w * 0.88)
  }
  const draw = (p, i) => {
    const L = i ? hands[i - 1] : [p.x - 34, p.sh - 34], R = i < P.length - 1 ? hands[i] : [p.x + 62, p.sh - 58]
    const { x, k, w, sw, sh, hip, r, top } = p, knee = (hip + G) / 2, id = 'b' + i
    const leg = s => line(pt(x + s * sw * .48, hip), pt(x + s * sw * .62, knee), k[s < 0 ? 5 : 0], w * 1.25) +
      line(pt(x + s * sw * .62, knee), pt(x + s * sw * .7, G - w * .6), k[s < 0 ? 1 : 4], w * 1.12)
    const hem = p.skirt ? sw * 1.7 : sw * .95, low = p.skirt ? hip + p.h * .13 : hip + w * .7
    const body = `M${pt(x - sw * 1.15, sh)} Q${pt(x, sh - w * .7)} ${pt(x + sw * 1.15, sh)} L${pt(x + sw * .85, hip - p.h * .07)} L${pt(x + hem, low)} Q${pt(x, low + w * .5)} ${pt(x - hem, low)} L${pt(x - sw * .85, hip - p.h * .07)} Z`
    const mid = (sh + hip) / 2
    const hair = {
      puffs: `<circle cx="${x - r}" cy="${top + r * .45}" r="${r * .55}" fill="${k[2]}"/><circle cx="${x + r}" cy="${top + r * .45}" r="${r * .55}" fill="${k[2]}"/>`,
      bun: `<circle cx="${x}" cy="${top - r * .3}" r="${r * .6}" fill="${k[2]}"/>`,
      long: `<path d="M${pt(x - r * 1.15, top + r)} a${r * 1.15} ${r * 1.15} 0 0 1 ${r * 2.3} 0 L${pt(x + r * 1.35, sh + r * .9)} H${x - r * 1.35} Z" fill="${k[5]}"/>`,
      crop: '',
    }[p.hair]
    return `<g fill="none"><ellipse cx="${x + 8}" cy="${G + 2}" rx="${sw * 1.9}" ry="6" fill="#000" opacity=".22"/>${leg(-1)}${leg(1)}${arm(p, -1, L, !i)}${arm(p, 1, R, i === P.length - 1)}
<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><path d="${body}" fill="${k[1]}"/><path d="M${x - 80} ${sh - 20} H${x - sw * .1} L${x + sw * .3} ${mid} H${x - 80}Z" fill="${k[3]}"/><path d="M${x + sw * .1} ${mid} H${x + 80} V${low + 20} H${x - sw * .2}Z" fill="${k[2]}"/><path d="M${x - 80} ${hip - w} H${x + sw * .02} V${low + 20} H${x - 80}Z" fill="${k[5]}"/></g>
${hair}<path d="M${x} ${top + r} V${sh}" stroke="${k[0]}" stroke-width="${w * .9}"/><circle cx="${x}" cy="${top + r}" r="${r}" fill="${k[0]}"/>
<path d="M${x} ${top} a${r} ${r} 0 0 1 0 ${r * 2} a${r * 1.5} ${r * 1.5} 0 0 0 0 ${-r * 2}Z" fill="#000" opacity=".16"/></g>`
  }
  const heart = 'M340 560 C250 440 118 330 118 190 C118 88 186 34 250 34 C300 34 330 66 340 104 C350 66 380 34 430 34 C494 34 562 88 562 190 C562 330 430 440 340 560Z'
  return `<svg class="family" viewBox="0 0 680 604" role="img" aria-label="Six people of different heights in patchwork colours, holding hands in front of a large red heart"><path d="${heart}" fill="#19b5b0"/><g transform="translate(340 270) scale(.9) translate(-340 -270)"><path d="${heart}" fill="#e3182f"/><path d="M340 560 C430 440 562 330 562 190 C562 110 520 60 470 42 C520 130 500 330 340 560Z" fill="#a90d2b"/><path d="M160 190 C160 118 206 74 250 72" stroke="#ff7d86" stroke-width="16" stroke-linecap="round" fill="none"/></g>${P.map(draw).join('')}</svg>`
}

export const mark = `<svg viewBox="0 0 48 44" width="40" height="37" aria-hidden="true"><path d="M24 42C14 32 3 25 3 14 3 6 9 2 14 2c5 0 9 4 10 8 1-4 5-8 10-8 5 0 11 4 11 12 0 11-11 18-21 28Z" fill="#19b5b0"/><path d="M24 36C16 28 8 23 8 14c0-5 3-8 7-8 4 0 8 4 9 9 1-5 5-9 9-9 4 0 7 3 7 8 0 9-8 14-16 22Z" fill="#e3182f"/><g stroke-width="3" stroke-linecap="round" fill="none"><path d="M12 25l6-5 6 5" stroke="#ffc928"/><path d="M24 25l6-5 6 5" stroke="#35c6f4"/></g></svg>`
