import { SITE_NAME, SITE_NAME_JA, SITE_URL, X_PROFILE_URL } from "@/data/siteData";

interface ArticleLdInput {
  /** 記事の正規 URL（canonical と同じ、末尾スラッシュあり） */
  url: string;
  title: string;
  description: string;
  /** アイキャッチ画像の絶対 URL */
  image?: string;
  publishedAt: Date;
  updatedAt?: Date;
  /** 記事が扱う銘柄の正式名（レビューは 1 本、飲み比べは比較した本数ぶん） */
  about?: string[];
}

// 運営者。個人名は出さない方針なので、著者も発行元もサイト（Organization）にする
const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: SITE_NAME_JA,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-touch-icon.png`, width: 180, height: 180 },
  sameAs: [X_PROFILE_URL],
};

/**
 * 記事ページ用の構造化データ（Article）。公開日・更新日・運営者を検索エンジンや AI に伝える。
 * 評価（Review / AggregateRating）は入れない。検索結果に星を出さない方針のため（2026-10-26 に削除済み）。
 */
export const buildArticleLd = ({ url, title, description, image, publishedAt, updatedAt, about = [] }: ArticleLdInput) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  headline: title,
  description,
  ...(image ? { image: [image] } : {}),
  datePublished: publishedAt.toISOString(),
  dateModified: (updatedAt ?? publishedAt).toISOString(),
  inLanguage: "ja",
  author: organization,
  publisher: organization,
  ...(about.length > 0 ? { about: about.map((name) => ({ "@type": "Thing", name })) } : {}),
});
