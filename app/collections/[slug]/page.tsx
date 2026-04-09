import { notFound } from "next/navigation";
import { getCollectionBySlug } from "@/lib/data";
import { CollectionPageClient } from "./collection-page-client";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection" };
  return {
    title: `${collection.name} | BRAND`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const resolvedSearchParams = await searchParams;

  return (
    <CollectionPageClient
      collection={collection}
      searchParams={resolvedSearchParams}
    />
  );
}
