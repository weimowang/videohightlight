# 設計規格 (Design)

## 1. 技術棧
- **框架**: Vue 3 (Composition API)，充分利用其響應式和組合式特性。
- **建構工具**: Vite，提供極速的開發伺服器和優化的建構流程。
- **狀態管理**: Pinia，Vue 官方推薦的狀態管理庫，輕量、直觀且與 Vue DevTools 整合良好。
- **UI 元件庫**: Element Plus，用於快速建構如上傳、按鈕、佈局等基礎 UI 元件。
- **樣式**: Tailwind CSS，用於實現主要的 RWD 佈局和客製化樣式，特別適合快速開發和原型設計。
- **語言**: TypeScript。

## 2. 系統架構
本專案為純前端應用，所有功能均在瀏覽器端實現。

### 2.1. 目錄結構
```
src/
├── assets/           # 靜態資源 (CSS, 圖片)
├── components/       # 可複用的 Vue 元件
│   ├── EditingArea/  # 編輯區相關元件
│   ├── PreviewArea/  # 預覽區相關元件
│   └── shared/       # 跨區共用元件
├── services/         # 服務層 (如 Mock API)
├── stores/           # Pinia 狀態管理
├── types/            # TypeScript 型別定義
├── App.vue           # 根元件
└── main.ts           # 應用程式進入點
```

### 2.2. 元件設計
- **`App.vue`**: 應用程式根元件，負責渲染雙欄式主佈局。
- **`components/shared/VideoUpload.vue`**: 影片上傳元件，使用 Element Plus 的 `el-upload`，位於頁面頂部，上傳後觸發 Pinia action。
- **`components/EditingArea/EditingArea.vue`**: 編輯區主容器，負責從 Pinia store 獲取逐字稿資料並渲染段落列表。
- **`components/EditingArea/TranscriptSection.vue`**: 渲染單一段落，包含標題和句子列表。
- **`components/EditingArea/TranscriptSentence.vue`**: 渲染單一句子，處理勾選、時間戳點擊、以及根據播放狀態高亮顯示的邏輯。
- **`components/PreviewArea/PreviewArea.vue`**: 預覽區主容器。
- **`components/PreviewArea/VideoPlayer.vue`**: 核心影片播放器，使用 HTML5 `<video>` 標籤。位於頁面中間，需等比例顯示且高度不超過 `80vh`。它將實現**非連續片段的無縫播放**邏輯。
- **`components/PreviewArea/VideoControls.vue`**: 影片播放控制元件，位於影片顯示下方。包含快轉、倒轉、播放/暫停按鈕，並顯示當前秒數。
- **`components/PreviewArea/HighlightTimeline.vue`**: 視覺化時間軸，位於 `VideoControls.vue` 下方。它將：
    - 視覺化呈現所有逐字稿句子的時間區塊，每個區塊的長度與句子持續時間成正比。
    - 當左側編輯區的句子被選中時，時間軸上對應的區塊會以註記顏色高亮顯示。
    - 每個句子區塊都是可點擊的，點擊後影片會跳轉到該句子的起始時間。
    - 播放時，當前播放的句子區塊會被特別標示。
- **`components/PreviewArea/TranscriptOverlay.vue`**: 字幕疊加層，絕對定位於影片播放器之上，顯示當前句子的文字。

### 2.3. 狀態管理 (Pinia)
- 建立 `src/stores/highlightStore.ts` 來集中管理應用狀態。
- **State**: 
    - `videoFile: File | null`: 上傳的影片檔案物件。
    - `videoUrl: string | null`: 上傳影片的本地 URL。
    - `transcript: TranscriptData | null`: 從 Mock API 獲取的逐字稿資料。
    - `selectedSentenceIds: Set<string>`: 一個集合 (Set)，存放所有被選中句子的 ID。
    - `playbackTime: number`: 影片當前的播放時間，由 `<video>` 元素的 `timeupdate` 事件驅動。
    - `isPlaying: boolean`: 影片是否正在播放。
- **Getters**:
    - `highlightClips: { startTime: number, endTime: number }[]`: 一個計算屬性，根據 `selectedSentenceIds` 回傳一個排序好的、代表高光片段的時間範圍陣列。
    - `currentSentence: Sentence | null`: 根據 `playbackTime` 計算出當前正在播放的句子。
- **Actions**:
    - `processVideo(file: File)`: 接收上傳的檔案，生成本地 URL，呼叫 Mock API，並將結果存入 state。
    - `toggleSentence(sentenceId: string)`: 切換句子的選中狀態。
    - `seekTo(time: number)`: 設定影片的播放時間。
    - `playVideo()`: 設定 `isPlaying` 為 true。
    - `pauseVideo()`: 設定 `isPlaying` 為 false。
    - `fastForward(seconds: number)`: 快轉指定秒數。
    - `rewind(seconds: number)`: 倒轉指定秒數。

### 2.4. 核心功能實現思路

#### 2.4.1. Mock API
- 在 `src/services/mockApi.ts` 中建立一個非同步函式 `fetchMockData()`。
- 此函式回傳一個 `Promise`，在 1-2 秒延遲後，解析 (resolve) 一個預先定義好的 JSON 物件，模擬網路請求和 AI 處理時間。
- JSON 結構將包含 `title` 和 `sentences` 陣列，每個 sentence 物件包含 `id`, `text`, `startTime`, `endTime`, `isSuggested`。

#### 2.4.2. 影片上傳與顯示
- `VideoUpload.vue` 將使用 `el-upload` 元件，配置為單檔案上傳，並限制檔案類型為影片。
- 上傳成功後，將檔案物件傳遞給 Pinia 的 `processVideo` action。
- `VideoPlayer.vue` 中的 `<video>` 元素將綁定 `videoUrl`，並使用 CSS 確保 `object-fit: contain; max-height: 80vh; width: 100%;` 以實現等比例顯示且高度限制。

#### 2.4.3. 高光影片播放
- 這是專案的技術核心和難點。
- **方案**: 不使用多個 video 標籤或複雜的 Media Source Extensions API。採用單一 `<video>` 元素，通過程式化控制實現。
- **邏輯**:
    1. `VideoPlayer.vue` 監聽 Pinia getter `highlightClips` 的變化。
    2. 當使用者點擊播放時，播放器找到第一個 clip，將 `<video>` 的 `currentTime` 設為 `clip.startTime` 並開始播放。
    3. 在 `<video>` 的 `timeupdate` 事件中，持續更新 Pinia 的 `playbackTime` state。
    4. 同時在 `timeupdate` 中檢查 `playbackTime` 是否大於等於當前 clip 的 `endTime`。
    5. 如果是，則立即尋找下一個 clip。如果存在，則無縫地將 `currentTime` 設為下一個 clip 的 `startTime`。如果不存在，則暫停播放。

#### 2.4.4. 影片控制項
- `VideoControls.vue` 將包含 Element Plus 的按鈕元件。
- 播放/暫停按鈕將切換 Pinia 的 `isPlaying` 狀態。
- 快轉/倒轉按鈕將呼叫 Pinia 的 `fastForward` / `rewind` action。
- 當前秒數將顯示 Pinia 的 `playbackTime`。

### 2.5. 響應式設計 (RWD)
- 使用 Tailwind CSS 的響應式斷點 (如 `md:`, `lg:`)。
- 在小於 `md` 的螢幕寬度上，將左右雙欄佈局變為上下堆疊的單欄佈局，優先顯示預覽區。
