import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_FAQ_PAGES, getFaqSectionBySlug } from "@/data/faq";
import { FaqSectionPageView } from "@/components/faq/faq-section-page-view";

interface FaqSectionRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_FAQ_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: FaqSectionRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const pageEntry = ALL_FAQ_PAGES.find((p) => p.slug === slug);
  const section = getFaqSectionBySlug(slug);

  if (!pageEntry) {
    return {
      title: "FAQ Section Not Found | Birat Expo 2026",
    };
  }

  return {
    title: `${pageEntry.title.en} | Birat Expo 2026 FAQ`,
    description: section ? section.subtitle.en : pageEntry.description.en,
    openGraph: {
      title: `${pageEntry.title.en} — Birat Expo 2026 FAQ`,
      description: section ? section.subtitle.en : pageEntry.description.en,
      url: `https://biratexpo.cim.org.np/faq/${slug}`,
    },
  };
}

export default async function FaqSectionPage({ params }: FaqSectionRouteProps) {
  const { slug } = await params;
  const exists = ALL_FAQ_PAGES.some((p) => p.slug === slug);
  if (!exists) {
    notFound();
  }
  return <FaqSectionPageView slug={slug} />;
}
