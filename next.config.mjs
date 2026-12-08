
import { fileURLToPath } from 'node:url'

const nextConfig = {
  output: 'export',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  basePath: '/Array',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
