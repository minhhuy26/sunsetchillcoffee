import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Đặt Bàn Online Miễn Phí Tại Đà Lạt',
  description:
    'Đặt bàn trước miễn phí tại Sunset Chill Café 123 Hoàng Diệu, Đà Lạt: giữ bàn cửa sổ ngắm hoàng hôn, bàn nhóm bạn hoặc góc làm việc yên tĩnh.',
  path: '/dat-ban',
  imageAlt: 'Đặt bàn tại Sunset Chill Café Đà Lạt',
});

const breadcrumbSchema = breadcrumbJsonLd([
  { name: 'Trang chủ', path: '/' },
  { name: 'Đặt bàn', path: '/dat-ban' },
]);

export default function DatBanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
