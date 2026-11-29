import { notFound, permanentRedirect } from "next/navigation";
import { ALL_FAQ_PAGES } from "@/data/faq";

// Keep existing bookmarks working; all FAQ content lives on the main page.
export function generateStaticParams() {
  return ALL_FAQ_PAGES.map(({ slug }) => ({ slug }));
}

export default async function FaqSectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!ALL_FAQ_PAGES.some(page => page.slug === slug)) notFound();
  permanentRedirect(`/faq#section-${slug}`);
}
