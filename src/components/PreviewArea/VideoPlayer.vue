<template>
  <!-- 影片播放器容器，設定最大高度為 80vh 並佔滿寬度 -->
  <div class="relative w-full h-[50vh]">
    <!-- 綁定 video 元素到 Vue ref -->
    <video
      ref="videoPlayer"
      :src="highlightStore.videoUrl || ''"
      class="w-full h-full object-contain"
      @timeupdate="handleTimeUpdate"
      @play="highlightStore.playVideo()"
      @pause="highlightStore.pauseVideo()"
    ></video>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useHighlightStore } from '@/stores/highlightStore'

// 獲取 Pinia store 實例
const highlightStore = useHighlightStore()
// 創建一個 ref 來引用 video DOM 元素
const videoPlayer = ref<HTMLVideoElement | null>(null)

/**
 * 處理影片播放時間更新事件
 * 將當前播放時間同步到 Pinia store
 */
const handleTimeUpdate = () => {
  if (videoPlayer.value) {
    highlightStore.seekTo(videoPlayer.value.currentTime)
  }
}

// 監聽 Pinia store 中的 isPlaying 狀態，控制影片播放/暫停
watch(
  () => highlightStore.isPlaying,
  (newVal) => {
    if (videoPlayer.value) {
      if (newVal) {
        videoPlayer.value.play()
      } else {
        videoPlayer.value.pause()
      }
    }
  },
)

// 監聽 Pinia store 中的 playbackTime 狀態，控制影片跳轉
watch(
  () => highlightStore.playbackTime,
  (newVal) => {
    // 避免頻繁的 currentTime 設置導致的抖動，只在差異較大時才跳轉
    if (videoPlayer.value && Math.abs(videoPlayer.value.currentTime - newVal) > 0.1) {
      videoPlayer.value.currentTime = newVal
    }
  },
)

// 組件掛載時的生命週期鉤子
onMounted(() => {
  // 如果影片已載入且有 URL，則嘗試載入影片
  if (videoPlayer.value && highlightStore.videoUrl) {
    videoPlayer.value.load()
  }
})

// 組件卸載時的生命週期鉤子
onUnmounted(() => {
  // 釋放由 URL.createObjectURL 創建的 URL，避免記憶體洩漏
  if (highlightStore.videoUrl) {
    URL.revokeObjectURL(highlightStore.videoUrl)
  }
})
</script>

<style scoped>
/* 此處無需特定樣式，主要由 Tailwind CSS 處理 */
</style>
