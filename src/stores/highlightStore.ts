import { defineStore } from 'pinia';
import { fetchMockData } from '@/services/mockApi';
import type { TranscriptData, Sentence } from '@/types/transcript';

/**
 * 定義 Pinia store 的狀態介面
 */
interface HighlightState {
  videoFile: File | null; // 上傳的影片檔案物件
  videoUrl: string | null; // 影片的本地 URL，用於播放
  transcript: TranscriptData | null; // 從 Mock API 獲取的逐字稿資料
  selectedSentenceIds: Set<string>; // 儲存所有被選中句子的 ID 集合
  playbackTime: number; // 影片當前的播放時間 (秒)
  isPlaying: boolean; // 影片是否正在播放
}

/**
 * 定義高光影片編輯工具的 Pinia store
 */
export const useHighlightStore = defineStore('highlight', {
  /**
   * 狀態 (State)：儲存應用程式的響應式資料
   */
  state: (): HighlightState => ({
    videoFile: null,
    videoUrl: null,
    transcript: null,
    selectedSentenceIds: new Set(),
    playbackTime: 0,
    isPlaying: false,
  }),

  /**
   * 計算屬性 (Getters)：從 state 派生出新的資料
   */
  getters: {
    /**
     * 獲取所有被選中句子的時間範圍，並按時間排序
     * @returns {Array<{ startTime: number, endTime: number }>} 排序過的高光片段時間範圍陣列
     */
    highlightClips: (state) => {
      if (!state.transcript) return [];

      const allSentences = state.transcript.sections.flatMap(section => section.sentences);
      const selectedClips = allSentences
        .filter(sentence => state.selectedSentenceIds.has(sentence.id))
        .map(sentence => ({ startTime: sentence.startTime, endTime: sentence.endTime }));

      // 按開始時間排序
      return selectedClips.sort((a, b) => a.startTime - b.startTime);
    },

    /**
     * 根據當前播放時間獲取正在播放的句子
     * @returns {Sentence | null} 當前正在播放的句子物件，如果沒有則為 null
     */
    currentSentence: (state): Sentence | null => {
      if (!state.transcript) return null;

      const allSentences = state.transcript.sections.flatMap(section => section.sentences);
      // 找到當前播放時間點所在的句子
      return allSentences.find(
        sentence => state.playbackTime >= sentence.startTime && state.playbackTime < sentence.endTime
      ) || null;
    },
  },

  /**
   * 動作 (Actions)：執行非同步操作或修改 state
   */
  actions: {
    /**
     * 處理影片上傳，獲取逐字稿並更新 store 狀態
     * @param file - 上傳的影片檔案
     */
    async processVideo(file: File) {
      this.videoFile = file;
      // 創建一個本地 URL，用於 <video> 標籤播放
      this.videoUrl = URL.createObjectURL(file);
      // 模擬 AI 處理，獲取逐字稿資料
      this.transcript = await fetchMockData();
      
      // 可選：預選 AI 建議的高光句子
      this.transcript.sections.forEach(section => {
        section.sentences.forEach(sentence => {
          if (sentence.isSuggested) {
            this.selectedSentenceIds.add(sentence.id);
          }
        });
      });
    },

    /**
     * 切換句子的選中狀態 (加入或移除高光)
     * @param sentenceId - 句子的唯一 ID
     */
    toggleSentence(sentenceId: string) {
      if (this.selectedSentenceIds.has(sentenceId)) {
        this.selectedSentenceIds.delete(sentenceId);
      } else {
        this.selectedSentenceIds.add(sentenceId);
      }
    },

    /**
     * 設定影片的當前播放時間
     * @param time - 要跳轉到的時間點 (秒)
     */
    seekTo(time: number) {
      this.playbackTime = time;
    },

    /**
     * 設定影片為播放狀態
     */
    playVideo() {
      this.isPlaying = true;
    },

    /**
     * 設定影片為暫停狀態
     */
    pauseVideo() {
      this.isPlaying = false;
    },

    /**
     * 快轉影片指定秒數
     * @param seconds - 快轉的秒數
     */
    fastForward(seconds: number) {
      this.playbackTime += seconds;
    },

    /**
     * 倒轉影片指定秒數
     * @param seconds - 倒轉的秒數
     */
    rewind(seconds: number) {
      this.playbackTime -= seconds;
      if (this.playbackTime < 0) this.playbackTime = 0; // 確保時間不為負
    },
  },
});
