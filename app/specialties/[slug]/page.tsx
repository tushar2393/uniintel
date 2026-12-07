import { notFound } from "next/navigation";

import { SpecialtyPage } from "@/components/site/specialty-page";
import { pageMetadata } from "@/lib/seo";
import { getSpecialty, specialties } from "@/lib/specialties";

export const dynamicParams = false;

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/specialties/[slug]">) {
  const { slug } = await params;
  const specialty = getSpecialty(slug);
  if (!specialty) notFound();
  return pageMetadata({
    title: specialty.metaTitle,
    description: specialty.metaDescription,
    path: `/specialties/${slug}`,
  });
}

export default async function Page({
  params,
}: PageProps<"/specialties/[slug]">) {
  const { slug } = await params;
  const specialty = getSpecialty(slug);
  if (!specialty) notFound();
  return <SpecialtyPage specialty={specialty} />;
}
