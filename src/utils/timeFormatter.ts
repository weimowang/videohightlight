/**
 * 格式化秒數為 MM:SS 格式
 * @param seconds - 總秒數
 * @returns 格式化後的字串 (MM:SS)
 */
export function formatTimeToMMSS(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

/**
 * 格式化秒數為 MM:SS.ms 格式 (精確到小數點後兩位)
 * @param seconds - 總秒數
 * @returns 格式化後的字串 (MM:SS.ms)
 */
export function formatTimeToMMSS_ms(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  // 將秒數格式化為兩位整數，小數點後兩位
  const formattedSeconds = remainingSeconds.toFixed(2).padStart(5, '0');
  return `${minutes.toString().padStart(2, '0')}:${formattedSeconds}`;
}
