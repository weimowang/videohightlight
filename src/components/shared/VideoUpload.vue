<template>
  <div class="p-4 border-b border-gray-200">
    <!-- Element Plus 上傳組件，支援拖曳上傳 -->
    <el-upload
      class="upload-demo"
      drag
      action="#"
      :auto-upload="false"
      :show-file-list="false"
      :on-change="handleFileChange"
      accept="video/*"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">拖曳影片到此處或 <em>點擊上傳</em></div>
      <template #tip>
        <div class="el-upload__tip">支援影片檔案 (mp4, mov, webm 等)</div>
      </template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { UploadFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useHighlightStore } from '@/stores/highlightStore'
import type { UploadFile } from 'element-plus'

// 獲取 Pinia store 實例
const highlightStore = useHighlightStore()

/**
 * 處理檔案選擇或拖曳上傳後的變更事件
 * @param uploadFile - Element Plus 的上傳檔案物件
 */
const handleFileChange = (uploadFile: UploadFile) => {
  if (uploadFile.raw) {
    // 確保有原始檔案物件
    // 檢查檔案類型是否為影片
    if (!uploadFile.raw.type.startsWith('video/')) {
      ElMessage.error('請上傳影片檔案！') // 顯示錯誤訊息
      return false // 阻止上傳
    }
    // 呼叫 Pinia store 中的 action 處理影片檔案
    highlightStore.processVideo(uploadFile.raw)
    ElMessage.success('影片上傳成功，正在處理中...') // 顯示成功訊息
  }
  return true // 允許上傳
}
</script>

<style scoped>
/* 針對 Element Plus 拖曳上傳區域的樣式調整 */
.upload-demo .el-upload-dragger {
  padding: 20px;
}
</style>
