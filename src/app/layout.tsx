import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import MobileQuickActions from '@/components/MobileQuickActions';
import BackToTop from '@/components/BackToTop';
import { CartBookingProvider } from '@/context/CartBookingContext';
import {
  DEFAULT_OG_IMAGE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

const CartDrawer = dynamic(() => import('@/components/CartDrawer'));
const PreorderModal = dynamic(() => import('@/components/PreorderModal'));

const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-SBS9KBZ3FB';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    'cà phê rang mộc là gì',
    'arabica cầu đất',
    'cách pha cold brew cam',
    'bạc sỉu là gì',
    'quán cà phê chill đà lạt',
    'quán cà phê gần đây',
    'quán cà phê yên tĩnh',
    'cafe muối',
    'cafe chồn',
    'cafe pha máy',
    'cafe đà lạt',
    'cafe hoàng diệu',
    'cafe muối đà lạt',
    'cafe nguyên chất',
    'cafe view đẹp',
    'cafe kem muối',
    'cafe đen đá',
    'cacao nóng',
    'tiramisu ly',
    'trà dâu tằm',
    'matcha latte đà lạt',
    'sunset chill',
    'cafe sân vườn',
    'cafe chụp hình đẹp',
    'cafe thư giãn',
    'cafe mộc mạc',
    'cafe cầu đất',
    'cafe ngắm hoàng hôn',
    'cafe đọc sách',
    'cafe sáng',
    'cafe sáng đà lạt',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'googlebd48b11684e0e217',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/images/logo-512.png',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 675,
        alt: 'Không gian quán cà phê Sunset Chill tại Đà Lạt',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <meta name="theme-color" content="#2c1a0e" />
        <meta name="geo.region" content="VN-35" />
        <meta name="geo.placename" content="Đà Lạt" />
        <link rel="publisher" href={SITE_URL} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Preload Hero LCP image (Media-query targeted for mobile speed) */}
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg-mobile.webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg.webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
        {/* Non-render-blocking optimized Google Fonts loaded during browser idle */}
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){function loadFonts(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Source+Sans+3:wght@400;600&display=optional';document.head.appendChild(l);}if('requestIdleCallback' in window){requestIdleCallback(loadFonts,{timeout:3000});}else{window.addEventListener('load',loadFonts,{once:true});}})();",
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Source+Sans+3:wght@400;600&display=optional"
          />
        </noscript>
      </head>
      <body>
        <CartBookingProvider>
          <Header />
          {children}
          <Footer />
          <CartDrawer />
          <PreorderModal />
          <Toast />
          <MobileQuickActions />
          <BackToTop />
        </CartBookingProvider>
        <GoogleAnalytics gaId={gaId} />
      </body>
    </html>
  );
}
