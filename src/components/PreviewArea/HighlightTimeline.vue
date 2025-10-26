<template>
  <div class="w-full bg-gray-200 p-2 flex items-center overflow-x-auto relative rounded-md mt-2">
    <!-- 整個影片的總長度條，作為背景 -->
    <div
      v-if="highlightStore.transcript && totalVideoDuration > 0"
      class="absolute top-0 left-0 h-full bg-gray-300 opacity-50"
      :style="{ width: '100%' }"
    ></div>

    <!-- 逐字稿句子時間區塊 -->
    <template v-if="highlightStore.transcript">
      <div
        v-for="sentence in allSentences"
        :key="sentence.id"
        :style="{
          width: `${((sentence.endTime - sentence.startTime) / totalVideoDuration) * 100}%`,
          minWidth: '5px', // 確保即使很短的句子也能看到
        }"
        :class="[
          'h-4 mx-0.5 rounded-sm cursor-pointer relative overflow-hidden',
          highlightStore.selectedSentenceIds.has(sentence.id) ? 'bg-blue-500' : 'bg-gray-400',
          highlightStore.currentSentence?.id === sentence.id ? 'border-2 border-yellow-400' : '',
        ]"
        @click="highlightStore.seekTo(sentence.startTime)"
        :title="`${sentence.text} (${sentence.startTime.toFixed(1)}s - ${sentence.endTime.toFixed(1)}s)`"
      >
        <!-- 顯示當前播放位置的指示器 -->
        <div
          v-if="highlightStore.currentSentence?.id === sentence.id"
          class="absolute top-0 left-0 h-full bg-yellow-400 opacity-50"
          :style="{
            width: `${((highlightStore.playbackTime - sentence.startTime) / (sentence.endTime - sentence.startTime)) * 100}%`,
          }"
        ></div>
      </div>
    </template>

    <!-- 播放時間游標 -->
    <div
      v-if="highlightStore.videoUrl && totalVideoDuration > 0"
      class="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
      :style="{ left: `${(highlightStore.playbackTime / totalVideoDuration) * 100}%` }"
    ></div>

    <!-- 如果沒有逐字稿，顯示提示 -->
    <div v-else class="text-gray-600 text-sm w-full text-center">
      等待影片逐字稿載入...
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHighlightStore } from '@/stores/highlightStore'
import type { Sentence } from '@/types/transcript'

const highlightStore = useHighlightStore()

// 計算所有句子的扁平化列表
const allSentences = computed<Sentence[]>(() => {
  if (!highlightStore.transcript) return []
  return highlightStore.transcript.sections.flatMap((section) => section.sentences)
})

// 計算影片的總時長 (假設為最後一個句子的結束時間)
const totalVideoDuration = computed<number>(() => {
  if (!allSentences.value.length) return 0
  return Math.max(...allSentences.value.map((s) => s.endTime))
})
</script>

<style scoped>
/* 樣式主要由 Tailwind CSS 處理 */
</style>