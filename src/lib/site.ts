import type { Metadata } from 'next';

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : 'https://sunsetchillcoffee.vercel.app')
).replace(/\/+$/, '');

export const SITE_NAME = 'Sunset Chill Café';
export const SITE_TAGLINE = 'Quán cà phê chill Đà Lạt';
export const BUSINESS_ID = `${SITE_URL}/#cafe`;
export const SITE_LOGO_URL = `${SITE_URL}/images/logo-512.png`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-bg.webp`;

export const PHONE_DISPLAY = '0394 728 499';
export const PHONE_E164 = '+84394728499';
export const EMAIL = 'hello@sunsetchill.cafe';
export const STREET_ADDRESS = '123 Đường Hoàng Diệu, Phường 5';
export const LOCALITY = 'Đà Lạt';
export const REGION = 'Lâm Đồng';

export const HOME_TITLE = 'Quán Cà Phê Chill Đà Lạt | Sunset Chill Café';
export const HOME_DESCRIPTION =
  'Sunset Chill Café tại 123 Hoàng Diệu, Đà Lạt: cà phê Arabica Cầu Đất rang mộc, bạc sỉu, cafe kem muối, cold brew cam. Mở cửa 7h–22h, đặt bàn miễn phí.';

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = 'Không gian Sunset Chill Café Đà Lạt',
  type = 'website',
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: 'vi_VN',
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [{ url: image, width: 1200, height: 675, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function parseViDate(value: string): string | undefined {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return undefined;
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const cafeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  alternateName: 'Sunset Chill',
  description:
    'Quán cà phê rang mộc tại 123 Hoàng Diệu, Đà Lạt: Arabica Cầu Đất, bạc sỉu, cafe kem muối, cold brew cam và không gian gỗ ấm ngắm hoàng hôn.',
  url: SITE_URL,
  telephone: PHONE_E164,
  email: EMAIL,
  image: DEFAULT_OG_IMAGE,
  logo: {
    '@type': 'ImageObject',
    url: SITE_LOGO_URL,
    width: 512,
    height: 512,
  },
  priceRange: '15.000đ - 45.000đ',
  servesCuisine: ['Cà phê', 'Trà', 'Bánh ngọt'],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61595926154194',
    'https://linktr.ee/SunsetChillCoffee',
    'https://sunsetchillcafe.livejournal.com/401.html',
    'https://x.com/SunsetChillzz/status/2117985913443934616?a=AP5yvbaHOtxrs9phC7M&s=20',
    'https://www.threads.com/share/MGmr6WSQH',
    'https://mastodon.social/@HuyNguyen123/117547034524861856',
    'https://pin.it/7JDfZyyLK',
    'https://qr.ae/pF6pY8',
    'https://www.behance.net/nguynminhhuy5',
    'https://sunsetchillcoffee.blogspot.com/2026/11/bat-tron-khoanh-khac-hoang-hon-tai_01299051472.html',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: STREET_ADDRESS,
    addressLocality: LOCALITY,
    addressRegion: REGION,
    addressCountry: 'VN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 11.9404,
    longitude: 108.4583,
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=123+Ho%C3%A0ng+Di%E1%BB%87u,+Ph%C6%B0%E1%BB%9Dng+5,+%C4%90%C3%A0+L%E1%BA%A1t,+L%C3%A2m+%C4%90%E1%BB%93ng',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '07:00',
      closes: '23:00',
    },
  ],
  menu: absoluteUrl('/menu'),
};
