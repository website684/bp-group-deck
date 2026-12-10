import type { SlideDef, SlideTheme } from '../lib/types'
import '../styles/product-walkthrough.css'

export function screen(path: string, caption: string) {
  return `<figure class="pw-screen"><img src="assets/${path}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`
}

export function record(heading: string, rows: [string, string][], caption: string) {
  return `<figure class="pw-record"><h3>${heading}</h3><dl>${rows.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><figcaption>${caption}</figcaption></figure>`
}

export function page(id: string, theme: SlideTheme, section: string, title: string, body: string, exhibit: string, cue: string): SlideDef {
  return { id, theme, title, notes: `<p>${cue}</p>`, html: `
    <div class="pw-layout"><header><span>${section}</span><h2>${title}</h2><p>${body}</p></header>
    ${exhibit}</div>` }
}
