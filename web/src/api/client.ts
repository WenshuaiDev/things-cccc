import { createDefaultTransport, createHealthServiceClient } from '@gen/health/v1'

const transport = createDefaultTransport({
  baseUrl: window.location.origin,
  async request(input, init) {
    const response = await fetch(input, {
      ...init,
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response
  },
})

export const healthClient = createHealthServiceClient(transport)
