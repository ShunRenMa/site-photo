// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	hooks: {
		// 圖片、影片不 prefetch，捲到再由 <img>/<video> 載入
		'build:manifest'(manifest) {
			for (const chunk of Object.values(manifest)) {
				if (chunk.resourceType === 'image' || chunk.resourceType === 'video') chunk.prefetch = false
			}
		},
	},
	css: ['~/assets/css/main.css', '~/assets/css/reveal.css'],
	app: {
		head: {
			htmlAttrs: { lang: 'zh-Hant' },
			titleTemplate: 'Paka | %s',
			meta: [
				{
					property: 'og:site_name',
					content: 'Paka (Shun Ren Ma) / Photographer',
				},
				{ property: 'og:type', content: 'website' },
				{ property: 'og:locale', content: 'zh_TW' },
				{ property: 'og:image', content: 'https://photography.alupaka.tw/og.jpg' },
				{ property: 'og:image:width', content: '1200' },
				{ property: 'og:image:height', content: '630' },
				{ name: 'twitter:card', content: 'summary_large_image' },
				{
					name: 'design-note',
					content:
						'以下為刻意的設計：首頁開場動畫與期間的捲動鎖定；預先載入下一支影片，讓換片不中斷；桌機相簿整章一起載入，避免捲動時出現空白；固定捲動區使用 GSAP ScrollTrigger。Intentional design choices: the home intro animation and its scroll lock; preloading the next hero video for seamless switching; loading each desktop photobook chapter at once to avoid blank frames; pinned scroll sections built with GSAP ScrollTrigger.',
				},
			],
			link: [
				{ rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32' },
				{
					rel: 'icon',
					type: 'image/png',
					href: '/favicon-32.png',
					sizes: '32x32',
				},
				{
					rel: 'apple-touch-icon',
					href: '/apple-touch-icon.png',
					sizes: '180x180',
				},
			],
		},
	},
})
