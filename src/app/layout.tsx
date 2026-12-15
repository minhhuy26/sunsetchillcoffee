import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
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
  authors: [{ name: SITE_NAME }],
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
        {/* Google tag (gtag.js) - loaded on idle to eliminate TBT and CPU blocking */}
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');
function loadGtag(){
  if (window._gtagLoaded) return;
  window._gtagLoaded = true;
  var s = document.createElement('script');
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${gaId}';
  s.async = true;
  document.head.appendChild(s);
}
var events = ['scroll', 'touchstart', 'mousemove', 'click', 'keydown'];
events.forEach(function(e) { window.addEventListener(e, loadGtag, { passive: true, once: true }); });
setTimeout(loadGtag, 7000);`,
          }}
        />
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
      </body>
    </html>
  );
}
