import { notFound } from "next/navigation";

import { ArticlePage } from "@/components/site/article-page";
import { builtArticles, getArticle } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return builtArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/resources/${slug}`,
    noindex: article.draft,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
