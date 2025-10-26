<template>
  <!-- 影片控制項容器，置中顯示，有背景色和上邊框 -->
  <div class="flex items-center justify-center p-4 bg-gray-100 rounded-md border-gray-200 mt-2">
    <!-- 倒轉按鈕，點擊呼叫 store 的 rewind action，影片未載入時禁用 -->
    <el-button @click="highlightStore.rewind(5)" :disabled="!highlightStore.videoUrl">
      <el-icon><DArrowLeft /></el-icon>
    </el-button>
    <!-- 播放/暫停按鈕，點擊切換播放狀態，影片未載入時禁用 -->
    <el-button @click="togglePlayPause" :disabled="!highlightStore.videoUrl">
      <!-- 根據 isPlaying 狀態顯示不同的圖標 -->
      <el-icon v-if="highlightStore.isPlaying"><VideoPause /></el-icon>
      <el-icon v-else><VideoPlay /></el-icon>
    </el-button>
    <!-- 快轉按鈕，點擊呼叫 store 的 fastForward action，影片未載入時禁用 -->
    <el-button @click="highlightStore.fastForward(5)" :disabled="!highlightStore.videoUrl">
      <el-icon><DArrowRight /></el-icon>
    </el-button>
    <!-- 顯示當前播放時間 -->
    <span class="ml-4 text-sm ml-auto">
      {{ formatTime(highlightStore.playbackTime) }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { DArrowLeft, DArrowRight, VideoPlay, VideoPause } from '@element-plus/icons-vue'
import { useHighlightStore } from '@/stores/highlightStore'

// 獲取 Pinia store 實例
const highlightStore = useHighlightStore()

/**
 * 切換影片的播放/暫停狀態
 */
const togglePlayPause = () => {
  if (highlightStore.isPlaying) {
    highlightStore.pauseVideo()
  } else {
    highlightStore.playVideo()
  }
}

/**
 * 格式化時間（秒數）為 MM:SS 格式
 * @param seconds - 影片的秒數
 * @returns 格式化後的字串 (MM:SS)
 */
const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}
</script>

<style scoped>
/* 此處無需特定樣式 */
</style>
