
import { fileURLToPath } from 'node:url'

const nextConfig = {
  output: 'export',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  basePath: process.env.NODE_ENV === 'production' ? '/Array' : '',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
