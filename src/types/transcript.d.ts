/**
 * 定義單一句子的資料結構
 */
export interface Sentence {
  id: string; // 句子唯一識別符
  text: string; // 句子內容
  startTime: number; // 句子開始時間 (秒)
  endTime: number; // 句子結束時間 (秒)
  isSuggested: boolean; // 是否為 AI 建議的高光句子
}

/**
 * 定義逐字稿中一個段落的資料結構
 */
export interface Section {
  title: string; // 段落標題
  sentences: Sentence[]; // 段落包含的句子列表
}

/**
 * 定義完整逐字稿資料的結構
 */
export interface TranscriptData {
  fullTranscript: string; // 完整的影片逐字稿文本
  sections: Section[]; // 逐字稿分段後的列表
}