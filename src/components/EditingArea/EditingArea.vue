<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-4">編輯區</h2>
    <!-- 判斷是否有逐字稿資料，若無則顯示提示訊息 -->
    <div v-if="highlightStore.transcript">
      <!-- 遍歷逐字稿的每個段落 -->
      <div v-for="section in highlightStore.transcript.sections" :key="section.title" class="mb-6">
        <!-- 顯示段落標題 -->
        <h3 class="text-lg font-semibold mb-2">{{ section.title }}</h3>
        <!-- 遍歷段落中的每個句子 -->
        <div
          v-for="sentence in section.sentences"
          :key="sentence.id"
          class="mb-1 p-1 rounded cursor-pointer"
          :class="{
            'bg-blue-200': highlightStore.selectedSentenceIds.has(sentence.id),
            'bg-white': !highlightStore.selectedSentenceIds.has(sentence.id),
            'border-2 border-yellow-400':
              highlightStore.playbackTime >= sentence.startTime &&
              highlightStore.playbackTime < sentence.endTime, // 使用播放時間判斷
            'hover:bg-blue-100':
              !highlightStore.selectedSentenceIds.has(sentence.id) &&
              !(
                highlightStore.playbackTime >= sentence.startTime &&
                highlightStore.playbackTime < sentence.endTime
              ),
          }"
          @click="highlightStore.toggleSentence(sentence.id)"
        >
          <!-- 顯示時間戳及句子文本 -->
          <p>
            <span
              class="font-mono text-gray-500 mr-2"
              @click.stop="highlightStore.seekTo(sentence.startTime)"
            >
              {{ formatTimeToMMSS_ms(sentence.startTime) }}
            </span>
            {{ sentence.text }}
          </p>
        </div>
      </div>
    </div>
    <div v-else class="text-gray-500">請上傳影片以開始編輯。</div>
  </div>
</template>

<script setup lang="ts">
import { useHighlightStore } from '@/stores/highlightStore'
import { formatTimeToMMSS_ms } from '@/utils/timeFormatter' // 引入時間格式化工具

// 獲取 Pinia store 實例
const highlightStore = useHighlightStore()
</script>

<style scoped>
/* 在此處添加 EditingArea 特有的樣式 */
</style>
