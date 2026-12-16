// 人気のレビュー（フッターなどで使う並び順）
// GA4 で記事を見た人数（直近 4 週間）をもとに、記事の id（ファイル名から .mdx を除いたもの）を上位から順に並べる。
// 存在しない id は無視され、足りない分は新着で補われる。最終更新: 2026-12-16（11/18〜12/15 の集計）
export const popularReviewIds: string[] = [
  "royal-brackla-12",
  "suntory-old",
  "glenfiddich-15",
  "monkey-shoulder",
  "the-deacon-black",
];
