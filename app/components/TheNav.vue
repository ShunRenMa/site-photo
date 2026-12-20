<script setup lang="ts">
const pages = site.nav.filter((item) => item.url.startsWith('/'))

const socials = [
  {
    name: 'Instagram',
    url: site.instagram,
    path: site.instagramIcon,
  },
]

const copyRight = '© 2026 ShunRen Ma.'

const route = useRoute()
const open = ref(false)
const hidden = ref(false)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

watch(open, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
})

// 往下滑收起漢堡鈕，往上滑或回到頂端再出現
let lastY = 0
let ticking = false
const navEl = ref<HTMLElement>()
let navOffset = 0

function updateBurger() {
  const y = window.scrollY
  const max = navEl.value?.offsetHeight ?? 0
  const next = y <= 0 ? 0 : Math.min(Math.max(navOffset + y - lastY, 0), max)
  if (next !== navOffset) {
    navOffset = next
    navEl.value?.style.setProperty('--nav-offset', `${next}`)
  }
  if (open.value) hidden.value = false
  else if (y > lastY && y > 80) hidden.value = true
  else if (y < lastY) hidden.value = false
  lastY = y
  ticking = false
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateBurger)
}

onMounted(() => {
  lastY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.style.overflow = ''
})

const props = defineProps<{ isIntroDone: boolean, dark?: boolean }>()

const menuEl = ref<HTMLElement>()
const burgerEl = ref<HTMLElement>()
const wipeStyle = ref<Record<string, string>>()
// 每次開場換 key，讓刷入動畫重跑
const wipeKey = ref(0)

watch(
  () => props.isIntroDone,
  (done) => {
    if (!done) return
    const target = [menuEl.value, burgerEl.value].find(
      (el) => el && el.getClientRects().length > 0,
    )
    if (!target) return
    const { top, left, width, height } = target.getBoundingClientRect()
    wipeKey.value++
    wipeStyle.value = {
      top: `${top}px`,
      left: `${left}px`,
      width: `${width}px`,
      height: `${height}px`,
    }
  },
)
</script>

<template>
  <div class="nav_root" :class="{ 'is-dark': dark }">
    <nav
      ref="navEl"
      class="nav"
      :class="{ 'is-playing': isIntroDone }"
    >
      <div ref="menuEl" class="nav_menu">
        <ul class="nav_pages">
          <li v-for="page in pages" :key="page.name">
            <NuxtLink
              v-if="page.url.startsWith('/')"
              :to="page.url"
              class="nav_link"
              >{{ page.name }}</NuxtLink
            >
            <a v-else :href="page.url" class="nav_link">{{ page.name }}</a>
          </li>
        </ul>

        <ul class="nav_socials">
          <li v-for="social in socials" :key="social.name">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener"
              :aria-label="social.name"
              class="nav_icon"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path :d="social.path" />
              </svg>
            </a>
          </li>
        </ul>
      </div>

      <div
        class="panel_backdrop"
        :class="{ 'is-open': open }"
        @click="open = false"
      />

      <div
        id="nav-panel"
        class="panel"
        :class="{ 'is-open': open }"
        :aria-hidden="!open"
      >
        <ul class="panel_list">
          <li v-for="page in pages" :key="page.name">
            <NuxtLink
              v-if="page.url.startsWith('/')"
              :to="page.url"
              class="panel_link"
              :tabindex="open ? 0 : -1"
              >{{ page.name }}</NuxtLink
            >
            <a
              v-else
              :href="page.url"
              class="panel_link"
              :tabindex="open ? 0 : -1"
              >{{ page.name }}</a
            >
          </li>

          <li class="panel_socials">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener"
              :aria-label="social.name"
              class="panel_icon"
              :tabindex="open ? 0 : -1"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path :d="social.path" />
              </svg>
            </a>
          </li>
        </ul>

        <p class="panel_copy">{{ copyRight }}</p>
      </div>
    </nav>

    <button
      ref="burgerEl"
      type="button"
      class="nav_burger"
      :class="{ 'is-playing': isIntroDone, 'is-open': open, 'is-hidden': hidden && !open }"
      :aria-expanded="open"
      aria-controls="nav-panel"
      :aria-label="open ? 'Close menu' : 'Open menu'"
      @click="open = !open"
    >
      <span /><span /><span />
    </button>

    <div v-if="wipeStyle" :key="wipeKey" class="nav_wipe" :style="wipeStyle" aria-hidden="true" />
  </div>
</template>

<style scoped>
.nav_root {
  --gutter: 4vw;
  --nav-wipe-color: #fff;
  --nav-wipe-duration: 0.8s;
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2147483647;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  box-sizing: border-box;
  width: 100%;
  padding: 8px var(--gutter);
  line-height: 1.3;
  flex-direction: row-reverse;
  color: #fff;
  pointer-events: none;
}

/* 桌機：置中 + 漸層底，依捲動 px 收合 */
@media (min-width: 769px) {
  .nav {
    justify-content: center;
    padding-block: 12px 16px;
    background: linear-gradient(rgb(0 0 0 / 30%), transparent);
    transform: translateY(calc(var(--nav-offset, 0) * -1px));
  }
}

.nav_root.is-dark .nav {
  color: #050505;
  background: none;
}

.nav a {
  color: inherit;
  text-decoration: none;
  pointer-events: auto;
}

.nav_wipe {
  display: none;
  position: fixed;
  z-index: 2147483647;
  background: var(--nav-wipe-color);
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .nav:not(.is-playing) .nav_menu,
  .nav_burger:not(.is-playing) {
    visibility: hidden;
  }

  .nav.is-playing .nav_menu,
  .nav_burger.is-playing {
    animation: nav-content-in var(--nav-wipe-duration) var(--nav-delay, 0s) both;
  }

  .nav_wipe {
    display: block;
    animation: nav-wipe var(--nav-wipe-duration) var(--nav-delay, 0s)
      cubic-bezier(0.76, 0, 0.24, 1) both;
  }
}

/* 方塊刷滿的瞬間（50%）才讓內容出現 */
@keyframes nav-content-in {
  0%,
  49.9% {
    visibility: hidden;
  }

  50%,
  100% {
    visibility: visible;
  }
}

@keyframes nav-wipe {
  0% {
    clip-path: inset(0 100% 0 0);
  }

  50% {
    clip-path: inset(0);
  }

  100% {
    clip-path: inset(0 0 0 100%);
  }
}

.nav_menu {
  display: flex;
  align-items: center;
  gap: 50px;
}

.nav_pages,
.nav_socials {
  display: flex;
  align-items: center;
  gap: 50px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 桌機：CONTACT 置中，HOME 靠左、社群靠右 */
@media (min-width: 769px) {
  .nav_menu {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
  }

  .nav_pages {
    display: contents;
  }

  .nav_pages li:first-child {
    justify-self: end;
  }

  .nav_socials {
    justify-self: start;
  }
}

.nav_link {
  position: relative;
  font-size: 14px;
}

/* 把 hover 熱區上下各撐 25% */
.nav_link::before {
  content: '';
  position: absolute;
  left: 0;
  top: -25%;
  width: 100%;
  height: 150%;
}

.nav_link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.6s ease;
}

.nav_link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav_icon {
  display: block;
  opacity: 0.85;
  transition: opacity 0.4s ease;
}

.nav_icon:hover {
  opacity: 1;
}

.nav_icon svg {
  display: block;
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.nav_burger {
  --burger: clamp(36px, 12vw, 44px);
  --bar-gap: calc(var(--burger) * 0.14);

  display: none;
  position: fixed;
  top: 0.5rem;
  right: var(--gutter);
  z-index: 2147483647;
  width: var(--burger);
  height: var(--burger);
  padding: 0;
  border: 0;
  background: none;
  mix-blend-mode: difference;
  cursor: pointer;
  pointer-events: auto;
  transition:
    transform 0.4s ease,
    opacity 0.4s ease;
}

.nav_burger.is-hidden {
  transform: translateY(calc(var(--burger) * -1.6));
  opacity: 0;
  pointer-events: none;
}

.nav_burger span {
  position: absolute;
  left: 25%;
  width: 60%;
  height: 1.5px;
  margin-top: -0.75px;
  background: #fff;
  transition:
    transform 0.4s ease,
    opacity 0.3s ease;
}

.nav_burger span:nth-child(1) {
  top: calc(50% - var(--bar-gap));
}

.nav_burger span:nth-child(2) {
  top: 50%;
}

.nav_burger span:nth-child(3) {
  top: calc(50% + var(--bar-gap));
}

.nav_burger.is-open span:nth-child(1) {
  transform: translateY(var(--bar-gap)) rotate(45deg);
}

.nav_burger.is-open span:nth-child(2) {
  opacity: 0;
}

.nav_burger.is-open span:nth-child(3) {
  transform: translateY(calc(var(--bar-gap) * -1)) rotate(-45deg);
}

.panel_backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  display: none;
  background: rgb(26 26 26 / 60%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity 0.6s ease,
    visibility 0.6s;
}

.panel_backdrop.is-open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.panel {
  --panel-pad: 8vw;
  position: fixed;
  inset: 0 0 0 auto;
  z-index: 1;
  box-sizing: border-box;
  width: 80%;
  display: none;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 28vh 0 0 var(--panel-pad);
  background: #f7f8f7;
  color: #767676;
  visibility: hidden;
  pointer-events: none;
  transform: translateX(100%);
  transition:
    transform 0.6s cubic-bezier(0.76, 0, 0.24, 1),
    visibility 0.6s;
}

.panel.is-open {
  visibility: visible;
  pointer-events: auto;
  transform: none;
}

.panel_list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12vw;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
}

.panel_socials {
  display: flex;
  gap: 2rem;
}

.panel_copy {
  position: absolute;
  left: var(--panel-pad);
  bottom: var(--panel-pad);
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
}

.panel_link {
  display: block;
  font-size: clamp(2rem, 12vw, 3.5rem);
  line-height: 1.1;
}

.panel_icon svg {
  display: block;
  width: 26px;
  height: 26px;
  fill: currentColor;
}

@media (max-width: 768px) {
  .nav {
    align-items: center;
    padding-block: 0.5rem;
    mix-blend-mode: unset;
  }

  .panel_link {
    font-size: 1.75rem;
  }

  .nav_menu {
    display: none;
  }

  .nav_burger {
    display: block;
  }

  .panel_backdrop {
    display: block;
  }

  .panel {
    display: flex;
  }
}
</style>
