// 這一卷書的基本資料：書名、存檔名稱、封面經文、五卷
export const BOOK = {
  id: 'psalms', // 和目錄 books.js、網址用同一個代號
  name: '詩篇',
  chapterCount: 150,
  saveKey: 'psalms-journey',
  cover: { text: '耶和華啊，早晨你必聽我的聲音', ref: '詩篇 5:3' }, // 信望愛站 FHL和合本
  closing: '詩篇一百五十篇，到這裡走完了',
};
// 詩篇從古時候就分成五卷
export const SECTIONS = [['卷一', 1, 41], ['卷二', 42, 72], ['卷三', 73, 89], ['卷四', 90, 106], ['卷五', 107, 150]].map(([name, first, last]) => ({ name, first, last }));
