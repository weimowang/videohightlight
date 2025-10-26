# 任務拆解 (Task)

此文件將開發過程分解為可執行的任務清單。

## Phase 1: 專案初始化與基礎設定

- [x] 建立 `.spec` 目錄
- [x] 建立 `requirement.md`
- [x] 建立 `design.md`
- [x] 建立 `task.md`
- [x] **任務 1.1**: 建立 `src/services/mockApi.ts` 並定義模擬資料的 JSON 結構與內容。
- [x] **任務 1.2**: 建立 `src/stores/highlightStore.ts`，並定義好 `state`, `getters`, `actions` 的基本結構，包含 `isPlaying`, `fastForward`, `rewind`, `playVideo`, `pauseVideo`。
- [x] **任務 1.3**: 在 `public` 資料夾中放入一個用於測試的範例影片 (e.g., `sample.MOV`)。
- [x] **任務 1.4**: 建立 `src/types/transcript.d.ts` 來定義逐字稿相關的 TypeScript 型別。

## Phase 2: 核心 UI 元件與資料流

- [x] **任務 2.1**: 開發 `components/shared/VideoUpload.vue` 元件。
    - [x] **任務 2.1.1**: 使用 Element Plus 的 `el-upload` 實現影片選擇按鈕，並放置在頁面頂部。
    - [x] **任務 2.1.2**: 配置 `el-upload` 僅接受影片檔案，並在檔案上傳後觸發 Pinia 中的 `processVideo` action。
- [x] **任務 2.2**: 在 `App.vue` 中實現基本的雙欄佈局，並整合 `VideoUpload.vue`。
- [x] **任務 2.3**: 開發 `EditingArea.vue`，使其能夠讀取 Pinia store 中的 `transcript` 資料並渲染出基本的逐字稿列表（此階段不需互動）。
- [x] **任務 2.4**: 開發 `PreviewArea.vue`。
    - [x] **任務 2.4.1**: 在 `PreviewArea.vue` 中放置 `VideoPlayer.vue` 元件。
    - [x] **任務 2.4.2**: 開發 `VideoPlayer.vue` 元件，包含一個 `<video>` 元素，其 `src` 綁定到 Pinia store 中的 `videoUrl`。
    - [x] **任務 2.4.3**: 為 `<video>` 元素應用 CSS 樣式，確保等比例顯示且高度不超過 `80vh` (`object-fit: contain; max-height: 80vh; width: 100%;`)。
    - [x] **任務 2.4.4**: 在 `PreviewArea.vue` 中放置 `VideoControls.vue` 元件。
    - [x] **任務 2.4.5**: 開發 `VideoControls.vue` 元件，包含快轉、倒轉、播放/暫停按鈕，並顯示當前秒數。

## Phase 3: 編輯區互動功能

- [x] **任務 3.1**: 在 `TranscriptSentence.vue` 中實現句子的勾選/取消勾選功能，並同步更新 Pinia 的 `selectedSentenceIds` 狀態。
- [x] **任務 3.2**: 讓 `TranscriptSentence.vue` 中的時間戳可以點擊，點擊後呼叫 Pinia action `seekTo`。
- [ ] **任務 3.3**: 在 `VideoPlayer.vue` 中監聽 `seekTo` 的變化，並更新 `<video>` 的 `currentTime`。
- [x] **任務 3.4**: 修改 `EditingArea.vue` 中的時間戳顯示格式，將時間戳移至文字前面，並格式化為 `MM:SS.ms`，同時建立時間格式化工具函數。

## Phase 4: 預覽區核心播放功能

- [x] **任務 4.1**: 在 `VideoPlayer.vue` 中，實現基於 `highlightClips` getter 的高光片段連續播放邏輯。
- [x] **任務 4.2**: 在 `<video>` 的 `timeupdate` 事件中，持續更新 Pinia 的 `playbackTime` 狀態。
- [x] **任務 4.3**: 開發 `HighlightTimeline.vue` 元件。
    - [x] **任務 4.3.1**: 根據 Pinia store 中的 `transcript` 資料，視覺化地渲染所有句子的時間區塊。每個區塊的寬度應與句子的持續時間成正比。
    - [x] **任務 4.3.2**: 當 Pinia store 中的 `selectedSentenceIds` 包含某句子的 ID 時，該句子對應的時間區塊應以高亮顏色顯示。
    - [x] **任務 4.3.3**: 讓每個句子時間區塊可點擊，點擊後呼叫 Pinia 的 `seekTo` action，將影片跳轉到該句子的起始時間。
    - [x] **任務 4.3.4**: 根據 Pinia store 中的 `playbackTime`，在時間軸上視覺化標示出當前播放位置，以一個移動的游標表示。
- [ ] **任務 4.4**: 開發 `TranscriptOverlay.vue` 元件，根據 Pinia 的 `currentSentence` getter 在影片上顯示對應的字幕。

## Phase 5: 雙向同步與優化

- [x] **任務 5.1**: 實現編輯區的播放高亮功能：根據 Pinia 的 `playbackTime` 來判斷當前正在播放的句子，並顯示黃色邊框。
- [ ] **任務 5.2**: 實現編輯區的自動滾動功能，確保高亮的句子始終在可視範圍內。
- [ ] **任務 5.3**: 測試並優化高光片段切換時的流暢度。

## Phase 6: 響應式設計與收尾

- [ ] **任務 6.1**: 使用 Tailwind CSS 實現 RWD，在小螢幕上將雙欄佈局改為單欄堆疊佈局。
- [ ] **任務 6.2**: 進行全面的功能測試，修復 Bug。
- [ ] **任務 6.3**: 撰寫 `DOCUMENTATION.md`，說明專案的技術選型和架構。
- [ ] **任務 6.4**: 將專案部署到公開的 URL (如 Vercel, Netlify)。
- [ ] **任務 6.5**: 建立 GitHub Repo 並上傳所有程式碼。
