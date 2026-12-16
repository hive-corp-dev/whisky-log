// サイト内リンクは末尾スラッシュありで統一する（canonical・sitemap と同じ形。なしの URL は vercel.json の trailingSlash で転送）
export const getReviewPostLink = (id: string, category: string): string => {
  return `/review/${category}/${id}/`;
};

export const getReviewCategoryLink = (category: string): string => {
  return `/review/${category}/`;
};

export const getReviewTagLink = (tag: string): string => {
  return `/review/type/${tag}/`;
};
