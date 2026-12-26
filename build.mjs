import { readFileSync as read, writeFileSync as write, mkdirSync, rmSync, cpSync } from 'node:fs'
import { family, mark } from './art.mjs'

const LAUNCHED = false // set to true at launch so search engines can list the site
const SITE = 'https://www.liahouston.org'
const NAV = { home: 'Home', programs: 'Programs', about: 'About', stories: 'Stories', 'get-involved': 'Get involved' }
const url = p => (p === 'home' ? '/' : '/' + p)
const css = read('site.css', 'utf8')
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap">'

const load = name => {
  const src = read(`pages/${name}.html`, 'utf8')
  const meta = k => src.match(new RegExp(`<!-- ${k}: (.*) -->`))[1]
  return { name, title: meta('title'), desc: meta('desc'), html: src.replace(/<!--.*?-->\n/g, '').replace('{{family}}', family) }
}
const header = cur => `<a class="skip" href="#main">Skip to content</a>
<header><div class="in"><a class="brand" href="/">${mark}<span>Love In Abundance<small>A HAND UP, NOT OUT</small></span></a><nav aria-label="Main">${Object.entries(NAV).map(([p, t]) => `<a href="${url(p)}"${p === cur ? ' aria-current="page"' : ''}${p === 'get-involved' ? ' class="nav-cta"' : ''}>${t}</a>`).join('')}</nav></div></header>`
const footer = `<footer><div class="in footer-grid"><div class="footer-brand"><img src="/images/logo.png" width="266" height="266" alt="Love In Abundance, Inc. logo: A Hand Up, Not Out!"><div><strong>Love In Abundance, Inc.</strong><p>Houston, Texas</p><p>A hand up, not out.</p></div></div><div><h3>Explore</h3><a href="/programs">Our programs</a><a href="/about">About us</a><a href="/stories">Student stories</a><a href="/get-involved">Get involved</a></div><div><h3>Connect with us</h3><a href="tel:+12813009071">(281) 300-9071</a><a href="https://www.facebook.com/LoveInAbundance">Facebook</a><a href="https://x.com/LIATeengirls">@LIATeengirls</a></div></div><div class="in footer-bottom"><p>A 501(c)(3) nonprofit • EIN 04-3628657</p><p>Love In Abundance, Inc.</p></div></footer>`


const pages = [...Object.keys(NAV), '404'].map(load)

if (process.argv.includes('--preview')) {
  // One self-contained file with every page in it, for sharing a private preview.
  const img = s => s.replace(/src="\/images\/([^"]+)"/g, (_, f) => `src="data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,${read('public/images/' + f, 'base64')}"`)
  const links = s => s.replace(/href="\/([a-z-]*)(?:#([a-z]+))?"/g, (_, p, a) => `href="#${a || p || 'home'}"`)
  const body = header('home') + '<main id="main">' + pages.filter(p => p.name !== '404').map(p => `<div class="page" id="${p.name}"${p.name === 'home' ? '' : ' hidden'}>${p.html}</div>`).join('\n') + '</main>' + footer
  write('preview.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Love In Abundance website</title>
<meta name="claude:search" content="Preview of a nonprofit website for a Houston youth organization, with home, programs, about, stories and get involved pages. Professional plum, ivory and gold design with original program photography.">
<meta name="viewport" content="width=device-width,initial-scale=1">${FONTS}<style>${css}</style></head><body>${links(img(body))}
<script>{const show=()=>{const t=document.getElementById(location.hash.slice(1))||document.getElementById('home');if(t.id==='main')return;const p=t.closest('.page');document.querySelectorAll('.page').forEach(x=>x.hidden=x!==p);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+p.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));t===p?scrollTo(0,0):t.scrollIntoView()};addEventListener('hashchange',show);show()}</script></body></html>`)
} else {
  rmSync('dist', { recursive: true, force: true })
  mkdirSync('dist')
  cpSync('public', 'dist', { recursive: true })
  write('dist/site.css', css)
  write('dist/favicon.svg', mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))
  for (const p of pages) write(`dist/${p.name === 'home' ? 'index' : p.name}.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${p.title}</title><meta name="description" content="${p.desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">${LAUNCHED && p.name !== '404' ? `<link rel="canonical" href="${SITE}${url(p.name)}">` : '<meta name="robots" content="noindex">'}
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:image" content="${SITE}/images/logo.png">
<link rel="icon" href="/favicon.svg"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>${FONTS}<link rel="stylesheet" href="/site.css"></head>
<body>${header(p.name)}<main id="main">${p.html}</main>${footer}</body></html>`)
  write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(NAV).map(p => `<url><loc>${SITE}${url(p)}</loc></url>`).join('')}</urlset>`)
}

