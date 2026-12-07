export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  /** Draft articles are only built when SHOW_DRAFTS=1 and are never listed or in the sitemap. */
  draft: boolean;
};

export const articles: Article[] = [];

export const publishedArticles = articles.filter((a) => !a.draft);
