export function observeVisibility(el: Element, onChange: (visible: boolean) => void) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => onChange(entry.isIntersecting))
  })
  observer.observe(el)
  return () => observer.disconnect()
}

// 距離畫面 2 個畫面高時，把區塊內的 lazy 圖提前載入
export function preloadWhenNear(el: Element) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    el.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = 'eager' })
    observer.disconnect()
  }, { rootMargin: '200% 0px' })
  observer.observe(el)
  return () => observer.disconnect()
}
