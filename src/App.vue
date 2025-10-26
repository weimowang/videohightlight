<script setup lang="ts">
// 引入共用元件：影片上傳
import VideoUpload from '@/components/shared/VideoUpload.vue'
// 引入編輯區元件
import EditingArea from '@/components/EditingArea/EditingArea.vue'
// 引入預覽區元件
import PreviewArea from '@/components/PreviewArea/PreviewArea.vue'
</script>

<template>
  <!-- 主應用程式容器，設定最小高度為螢幕高度，並採用 Flex 垂直佈局 -->
  <div class="min-h-screen flex flex-col">
    <!-- 主要內容區塊，採用 Flex 水平佈局，佔據剩餘空間 -->
    <div class="flex flex-1">
      <!-- 左側編輯區，佔據一半寬度，有右邊框分隔 -->
      <div class="w-1/2 p-4 border-r border-gray-200 bg-gray-100">
        <EditingArea />
      </div>

      <!-- 右側預覽區，佔據一半寬度 -->
      <div class="w-1/2 p-4 bg-gray-500">
        <PreviewArea />
      </div>
    </div>
    <!-- 影片上傳區塊 -->
    <VideoUpload />
  </div>
</template>

<style scoped>
/* 此處可添加 App.vue 特有的樣式，但大部分佈局和樣式由 Tailwind CSS 處理 */
</style>
