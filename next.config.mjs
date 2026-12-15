const isExport = process.env.NEXT_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: isExport ? 'export' : undefined,
  trailingSlash: false,
  images: {
    unoptimized: isExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  ...(isExport
    ? {}
    : {
        async redirects() {
          return [
            { source: '/index.html', destination: '/', statusCode: 301 },
            { source: '/gioi-thieu.html', destination: '/gioi-thieu', statusCode: 301 },
            { source: '/mon-noi-bat.html', destination: '/mon-noi-bat', statusCode: 301 },
            { source: '/menu.html', destination: '/menu', statusCode: 301 },
            { source: '/khong-gian.html', destination: '/khong-gian', statusCode: 301 },
            { source: '/dat-ban.html', destination: '/dat-ban', statusCode: 301 },
            { source: '/dia-chi.html', destination: '/dia-chi', statusCode: 301 },
            { source: '/cam-nang.html', destination: '/blog', statusCode: 301 },
            { source: '/cam-nang', destination: '/blog', statusCode: 301 },
            { source: '/blog/index.html', destination: '/blog', statusCode: 301 },
            { source: '/blog/:slug.html', destination: '/blog/:slug', statusCode: 301 },
          ];
        },
      }),
};

export default nextConfig;
