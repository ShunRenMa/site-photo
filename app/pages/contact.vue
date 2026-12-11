<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// 上方大圖
import bannerImg from '~/assets/images/contact/portrait.webp'
// 簡介旁四張拼貼，換圖改這幾行路徑即可
import collageMain from '~/assets/images/contact/DSC02581.webp'
import collageSub from '~/assets/images/contact/IMG_0094.webp'
import collageMini from '~/assets/images/contact/IMG_5563.webp'
import collageCorner from '~/assets/images/contact/DSC08670.webp'
import { pageTransition } from '~/utils/pageTransition'

definePageMeta({ pageTransition, navDark: true })

const pageUrl = 'https://photography.alupaka.tw/contact/'
const description = '聯絡台北旅遊與街頭攝影師 Paka。Get in touch with Paka, a Taipei-based travel & street photographer.'

useSeoMeta({
  description,
  ogTitle: 'Paka | Contact',
  ogDescription: description,
  ogUrl: pageUrl,
})

useHead({
  title: 'Contact',
  link: [{ rel: 'canonical', href: pageUrl }],
})

const about = {
  role: 'Photographer — Travel / Street / Portrait',
  name: 'PAKA',
  nameSub: 'Shun Ren Ma',
  bio: [
    '1995 年 7 月 3 日出生於高雄，現居台北，同時也是一名網頁工程師。',
    '2022 年開始對記錄下漂亮的瞬間很感興趣，於是買了相機。',
    'Born on July 3, 1995 in Kaohsiung, he now lives in Taipei and also works as a web engineer.',
    'In 2022, he became fascinated with capturing beautiful moments and bought a camera.',
  ],
  backHome: 'BACK HOME',
}

// main 中間、sub 左下、mini 右上、corner 右下；speed 為相對捲動距離的視差比例，越前層越快
const collage = [
  { src: collageMain, cls: 'main', speed: 0.15 },
  { src: collageSub, cls: 'sub', speed: 0.21 },
  { src: collageMini, cls: 'mini', speed: 0.27 },
  { src: collageCorner, cls: 'corner', speed: 0.24 },
]

const collageEl = ref<HTMLElement>()
let mm: gsap.MatchMedia | undefined
let offLenis: (() => void) | undefined

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  offLenis = useNuxtApp().$lenis?.on('scroll', ScrollTrigger.update)
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const el = collageEl.value!
    // 置中時歸零，捲動全程位移 = 捲動距離 × speed
    const half = () => (innerHeight + el.offsetHeight) / 2
    el.querySelectorAll('img').forEach((img, i) => {
      const { speed } = collage[i]!
      gsap.fromTo(img, { y: () => half() * speed }, {
        y: () => -half() * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    })
  })
})

onBeforeUnmount(() => {
  mm?.revert()
  offLenis?.()
})
</script>

<template>
  <div class="contact">
    <div class="banner">
      <img :src="bannerImg" alt="Paka 的自拍照">
    </div>

    <section class="about">
      <div class="text">
        <p class="role">{{ about.role }}</p>
        <h1 v-reveal class="name mask"><span>{{ about.name }}</span></h1>
        <p class="sub">{{ about.nameSub }}</p>
        <p class="bio">
          <template v-for="(line, i) in about.bio" :key="i"><br v-if="i">{{ line }}</template>
        </p>
        <div class="icons">
          <a class="icon" :href="site.instagram" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="site.instagramIcon" /></svg>
          </a>
          <a class="icon" :href="`mailto:${site.email}`" aria-label="Mail">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="site.mailIcon" /></svg>
          </a>
        </div>
      </div>

      <div ref="collageEl" class="collage">
        <img v-for="item in collage" :key="item.cls" :class="item.cls" :src="item.src" alt="" loading="lazy">
      </div>
    </section>

    <NuxtLink class="link top" to="/">{{ about.backHome }}</NuxtLink>

    <footer class="foot">
      <ul>
        <li v-for="item in site.nav" :key="item.name">
          <NuxtLink v-if="item.url.startsWith('/')" class="link" :to="item.url">{{ item.name }}</NuxtLink>
          <a v-else class="link" :href="item.url" target="_blank" rel="noopener">{{ item.name }}</a>
        </li>
      </ul>
      <p>{{ site.copyRight }}</p>
    </footer>
  </div>
</template>

<style scoped>
.contact {
  min-height: 100vh;
  overflow-x: clip;
  background: #e3e9e9;
  color: #696c6f;
}

.mask {
  display: block;
  overflow: hidden;
}

.mask > span {
  display: block;
  transform: translateY(105%);
  transition: transform 1.2s cubic-bezier(0.19, 1, 0.22, 1);
}

.mask.on > span {
  transform: none;
}

.banner {
  width: 92%;
  margin: 0 auto;
  padding-top: 120px;
}

.banner img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  animation: banner-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both;
}

@keyframes banner-in {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: none; }
}

.about {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 76%;
  margin: 160px auto 0;
}

.text {
  width: 45%;
  font-size: 15px;
  line-height: 1.9;
}

.text p {
  margin: 0 0 1.4em;
}

.name {
  margin: 0;
  font-size: clamp(32px, 3.2vw, 46px);
  font-weight: 600;
  line-height: 1.2;
  color: #050505;
}

.text .sub {
  margin: 8px 0 0;
  font-size: 20px;
  color: #050505;
}

.text .role {
  margin-bottom: 12px;
  letter-spacing: 0.1em;
}

.text .bio {
  margin: 1.4em 0;
}

.icons {
  display: flex;
  gap: 20px;
}

.icon {
  display: block;
  color: #050505;
  transition: opacity 0.4s ease;
}

.icon:hover {
  opacity: 0.6;
}

.icon svg {
  display: block;
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.collage {
  position: relative;
  width: 34%;
  aspect-ratio: 1;
}

.collage img {
  position: absolute;
  aspect-ratio: 1;
  object-fit: cover;
}

.collage .main {
  top: 16%;
  left: 10%;
  width: 85%;
}

.collage .sub {
  top: 47%;
  left: -8%;
  width: 45%;
}

.collage .mini {
  top: 0;
  left: 71%;
  width: 29%;
}

.collage .corner {
  top: 72%;
  left: 68%;
  width: 32%;
}

.top {
  display: block;
  width: fit-content;
  margin: 160px auto 0;
  font-size: 18px;
}

.foot {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 92%;
  margin: 120px auto 0;
  padding: 24px 0;
  border-top: 1px solid #05050522;
  font-size: 13px;
}

.foot ul {
  display: flex;
  gap: 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.foot p {
  margin: 0;
}

.link {
  position: relative;
  color: #050505;
  text-decoration: none;
}

.link::after {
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

.link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

@media (max-width: 767px) {
  .banner {
    padding-top: 80px;
  }

  .banner img {
    aspect-ratio: 4 / 5;
  }

  .about {
    flex-direction: column;
    width: 92%;
    margin-top: 80px;
  }

  .text {
    width: 100%;
    font-size: 14px;
  }

  .collage {
    width: 80%;
    margin-top: 40px;
  }

  .top {
    margin-top: 80px;
  }

  .foot {
    flex-direction: column;
    align-items: center;
    gap: 16px;
    margin-top: 80px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mask > span {
    transform: none;
    transition: none;
  }

  .link::after,
  .icon { transition: none; }

  .banner img { animation: none; }
}
</style>
