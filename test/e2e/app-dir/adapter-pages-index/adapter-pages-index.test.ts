import path from 'path'
import { FileRef, nextTestSetup } from 'e2e-utils'

// Dev doesn't prerender
// @force-gate !dev
describe('adapter Pages index RSC fallbacks', () => {
  const { next } = nextTestSetup({
    // Reuse the routes, but not the fixture config that sets adapterPath.
    files: {
      app: new FileRef(path.join(__dirname, 'app')),
      pages: new FileRef(path.join(__dirname, 'pages')),
    },
  })

  it('serves the RSC fallback files at their distinct pathnames', async () => {
    for (const pathname of [
      '/index.rsc',
      '/index/index.rsc',
      '/index/index/prerendered.rsc',
    ]) {
      const response = await next.fetch(pathname, { redirect: 'manual' })
      expect({ pathname, status: response.status }).toEqual({
        pathname,
        status: 200,
      })
      expect(await response.json()).toEqual({})
    }
  })
})
