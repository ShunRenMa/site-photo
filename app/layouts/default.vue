<script setup lang="ts">
const route = useRoute()
// 首頁開場播完前 nav 先藏起來，其他頁直接顯示
const isIntroDone = useState('introDone', () => false)
</script>

<template>
  <div :style="route.path === '/' ? { '--nav-delay': '0.4s' } : undefined">
    <TheNav :is-intro-done="isIntroDone || route.path !== '/'" :dark="route.meta.navDark === true" />
    <slot />
  </div>
</template>
