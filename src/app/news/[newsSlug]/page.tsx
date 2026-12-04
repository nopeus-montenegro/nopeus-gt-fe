import { NewsPage } from '@/01_pages/news';
import { getNewsJsonLd } from '@/04_entities/news';
import { getKeywords } from '@/05_shared/config/seo';
import { getFullNewsFeed, getNewsPost } from '@/app/actions/news-feed';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ newsSlug: string }>;
}

export async function generateStaticParams() {
  const manifest = await getFullNewsFeed();
  return manifest.map(news => ({
    newsSlug: news.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { newsSlug } = await params;
  const news = await getNewsPost(newsSlug);

  if (!news) {
    notFound();
  };

  return {
    title: news.title,
    description: news.description,
    keywords: getKeywords([
      `${news.title.split(':')[0]} news`,
      'gran turismo 7 news',
    ]),
    alternates: {
      canonical: `/news/${newsSlug}`,
    },
    openGraph: {
      title: news.title,
      description: news.description,
      url: `/news/${newsSlug}`,
      type: 'article',
      publishedTime: new Date(news.date).toISOString(),
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BLOB_URL}${news.cover}`,
          width: 1200,
          height: 750,
          alt: news.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: news.title,
      description: news.description,
      images: [`${process.env.NEXT_PUBLIC_BLOB_URL}${news.cover}`],
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { newsSlug } = await params;
  const news = await getNewsPost(newsSlug);

  if (!news) {
    notFound();
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getNewsJsonLd(news)) }}
      />

      <NewsPage newsSlug={newsSlug} />
    </>
  );
}
