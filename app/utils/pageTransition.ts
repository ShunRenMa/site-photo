import gsap from 'gsap'
import type { TransitionProps } from 'vue'

const isReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// 色塊從右滑入蓋住畫面，換頁後往左滑出
let panel: HTMLElement | undefined
function getPanel() {
	if (!panel) {
		panel = document.createElement('div')
		panel.className = 'page-swipe'
		document.body.append(panel)
		gsap.set(panel, { xPercent: 100 })
	}
	return panel
}

export const pageTransition: TransitionProps = {
	mode: 'out-in',
	css: false,
	onLeave(_el, done) {
		if (isReduced()) return done()
		gsap.fromTo(getPanel(), { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: 'power3.out', onComplete: done })
	},
	onEnter(_el, done) {
		scrollTo(0, 0)
		if (isReduced()) return done()
		gsap.to(getPanel(), { xPercent: -100, duration: 1.1, ease: 'power3.inOut', delay: 0.1, onComplete: done })
	},
}
