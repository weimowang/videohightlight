import type { TranscriptData } from '@/types/transcript';

// Mock API 延遲時間，模擬網路請求和 AI 處理時間
const MOCK_API_DELAY = 1500; // 1.5 秒

/**
 * 模擬從後端獲取逐字稿資料的 API 呼叫。
 * 此函數會返回一個 Promise，在延遲一段時間後解析為預定義的逐字稿資料。
 * @returns Promise<TranscriptData> - 包含完整逐字稿、分段逐字稿、段落標題和建議高光句子的資料。
 */
export function fetchMockData(): Promise<TranscriptData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        fullTranscript: "Hello everyone, and welcome to this video highlight assignment demo. In this demo, you will see how a user can upload a video, get a mock AI transcript, and then select highlight sentences to create a new edited clip. This tool supports various video formats and provides a highly interactive editing experience. We've focused on responsiveness and user-friendliness.",
        sections: [
          {
            title: "介紹",
            sentences: [
              {
                id: "s1",
                text: "Hello everyone, and welcome to this video highlight assignment demo.",
                startTime: 0.1,
                endTime: 4.5,
                isSuggested: false,
              },
              {
                id: "s2",
                text: "In this demo, you will see how a user can upload a video, get a mock AI transcript, and then select highlight sentences to create a new edited clip.",
                startTime: 4.6,
                endTime: 15.0,
                isSuggested: false,
              },
            ],
          },
          {
            title: "功能展示",
            sentences: [
              {
                id: "s3",
                text: "This tool supports various video formats and provides a highly interactive editing experience.",
                startTime: 15.1,
                endTime: 22.0,
                isSuggested: true,
              },
              {
                id: "s4",
                text: "We've focused on responsiveness and user-friendliness.",
                startTime: 22.1,
                endTime: 25.0,
                isSuggested: false,
              },
            ],
          },
        ],
      });
    }, MOCK_API_DELAY);
  });
}