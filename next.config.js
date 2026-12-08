
import { fileURLToPath } from 'node:url'

const nextConfig = {
  output: 'export',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  basePath: '/array',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
