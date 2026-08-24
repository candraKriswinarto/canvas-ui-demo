export function createRectCache(element: Element) {
  let cache: DOMRect | null = null
  let anim = 0

  function refresh() {
    cache = element.getBoundingClientRect()
  }

  return {
    get current() {
      if (!cache) refresh()
      return cache!
    },
    destroy() {
      cache = null
      cancelAnimationFrame(anim)
    },
  }
}