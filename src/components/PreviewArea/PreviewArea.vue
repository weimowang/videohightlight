<template>
  <!-- 預覽區容器，垂直佈局並佔滿高度 -->
  <div class="flex flex-col h-full">
    <!-- 影片播放器組件 -->
    <VideoPlayer />
    <!-- 影片控制項組件 -->
    <VideoControls />
    <!-- 高光時間軸組件 -->
    <HighlightTimeline />
  </div>
</template>

<script setup lang="ts">
import VideoPlayer from './VideoPlayer.vue'
import VideoControls from './VideoControls.vue'
import HighlightTimeline from './HighlightTimeline.vue' // 引入 HighlightTimeline
</script>

<style scoped>
/* 此處無需特定樣式 */
</style>