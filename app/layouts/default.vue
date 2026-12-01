<script setup lang="ts">
const route = useRoute()
// 開場只在第一次進首頁時播；從其他頁進站就直接略過
const isIntroDone = useState('introDone', () => route.path !== '/')
</script>

<template>
  <div :style="route.path === '/' ? { '--nav-delay': '0.4s' } : undefined">
    <TheNav :is-intro-done="isIntroDone" :dark="route.meta.navDark === true" />
    <slot />
  </div>
</template>
