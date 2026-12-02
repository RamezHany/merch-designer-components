import { scrollToId } from '../lib/scroll.js'

export function go(e, id) {
  e.preventDefault()
  scrollToId(id)
}
