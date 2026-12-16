import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* ─── Imagens ─── */
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },

  /* ─── Redirecionamentos ─── */
  async redirects() {
    return [
      /* Case antigo da Prever, substituído pela versão nova */
      {
        source: '/trabalhos/planosfunerarios-mobile',
        destination: '/trabalhos/planos-funerarios',
        permanent: true,
      },
    ]
  },

  /* ─── Cabeçalhos de segurança ─── */
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options',        value: 'DENY'    },
          { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
        ],
      },
      /* Protótipos embutidos nos cases: só o próprio site pode exibi-los em iframe */
      {
        source: '/prototypes/:path*',
        headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }],
      },
    ]
  },
}

export default nextConfig
