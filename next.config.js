/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Never advertise the framework in a response header.
  poweredByHeader: false,

  async redirects() {
    return [
      // Next/Vercel also serves the homepage at /index. Consolidate that alias
      // with a permanent redirect instead of leaving another indexable copy.
      { source: '/index', destination: '/', permanent: true },
      { source: '/testimonials', destination: '/what-to-expect', statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    ] }, {
      source: '/images/hero/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    }, {
      source: '/images/photos/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    }, {
      source: '/images/equipment/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    }];
  },
  images: {
    qualities: [75, 90],
    // `domains` is deprecated in Next 14; remotePatterns is the supported form.
    // Scoped to the one host this site actually loads imagery from, so it can
    // never act as an open image proxy. Declared now so the Pexels stills can
    // be moved onto next/image (automatic WebP + intrinsic width/height)
    // without another config change.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/**' },
    ],
  },
};

module.exports = nextConfig;
