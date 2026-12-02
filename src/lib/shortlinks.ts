import { clientDecks } from '../decks/client-decks'

// Short client links: /studio?for=<code> opens that client's deck, branded.
// The code is the deck id with non-letters removed (ejadah-v2 → ejadahv2, itc-hotels → itchotels).
// It only applies when no colour (c=) is given, so full share links keep working unchanged.
export const shortCode = (deckId: string) => deckId.toLowerCase().replace(/[^a-z0-9]/g, '')
const displayName = (client: string) => client.replace(/\s*\(.*\)\s*/g, '').trim()

export function expandShortLink() {
  const q = new URLSearchParams(window.location.search)
  const code = q.get('for')?.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (!code || q.get('c')) return
  const d = clientDecks.find((x) => shortCode(x.id) === code)
  if (!d) return
  const full = new URLSearchParams({ for: displayName(d.client), c: d.colour })
  const hash = window.location.hash && window.location.hash !== '#/' ? window.location.hash : `#/deck/${d.id}`
  window.history.replaceState(null, '', `${window.location.pathname}?${full.toString()}${hash}`)
}

export const shortUrl = (deckId: string) => `${window.location.origin}${window.location.pathname}?for=${shortCode(deckId)}`
