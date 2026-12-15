import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts';
import {
  absoluteUrl,
  breadcrumbJsonLd,
  BUSINESS_ID,
  DEFAULT_OG_IMAGE,
  pageMetadata,
  parseViDate,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const publishedIso = parseViDate(post.date);
  const baseMeta = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    image: post.image || DEFAULT_OG_IMAGE,
    imageAlt: post.heading,
    type: 'article',
  });

  return {
    ...baseMeta,
    openGraph: {
      ...baseMeta.openGraph,
      type: 'article',
      ...(publishedIso ? { publishedTime: `${publishedIso}T08:00:00+07:00` } : {}),
      authors: [post.author || SITE_NAME],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const url = absoluteUrl(`/blog/${slug}`);
  const publishedIso = parseViDate(post.date) || '2026-10-01';
  const datePublished = `${publishedIso}T08:00:00+07:00`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.heading,
    description: post.description,
    image: [post.image || DEFAULT_OG_IMAGE],
    datePublished,
    dateModified: '2026-12-15T08:00:00+07:00',
    inLanguage: 'vi-VN',
    author: {
      '@type': 'Organization',
      '@id': BUSINESS_ID,
      name: post.author || SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': BUSINESS_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: SITE_LOGO_URL,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Cẩm nang', path: '/blog' },
    { name: post.heading, path: `/blog/${slug}` },
  ]);

  return (
    <main id="noi-dung">
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <div dangerouslySetInnerHTML={{ __html: post.content }} />

      {/* Related posts section */}
      <section
        className="section-card section-muted"
        style={{ maxWidth: '860px', margin: '40px auto', padding: '36px 32px' }}
      >
        <p className="eyebrow" style={{ textAlign: 'center' }}>
          Xem Thêm Cẩm Nang
        </p>
        <h2
          className="section-title"
          style={{ textAlign: 'center', marginBottom: '24px', fontSize: '26px' }}
        >
          Bài Viết Liên Quan
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {relatedPosts.map((r) => (
            <article
              key={r.slug}
              style={{
                background: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid #ebd9c8',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <img
                src={r.image}
                alt={r.heading}
                title={r.heading}
                width={480}
                height={270}
                style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                loading="lazy"
                decoding="async"
              />
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--mau-cam)',
                    fontWeight: 700,
                    marginBottom: '6px',
                  }}
                >
                  {r.badge}
                </span>
                <h3 style={{ fontSize: '15px', lineHeight: 1.4, marginBottom: '8px' }}>
                  <Link href={`/blog/${r.slug}`} title={r.heading} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {r.heading}
                  </Link>
                </h3>
                <p style={{ fontSize: '13px', color: '#6e5848', lineHeight: 1.5, marginTop: 'auto' }}>
                  {r.description.slice(0, 90)}...
                </p>
                <Link
                  href={`/blog/${r.slug}`}
                  title={`Đọc tiếp: ${r.heading}`}
                  style={{
                    display: 'inline-block',
                    marginTop: '12px',
                    fontSize: '13px',
                    color: 'var(--mau-vang)',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Đọc tiếp →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
