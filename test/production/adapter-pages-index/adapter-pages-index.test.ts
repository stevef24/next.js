import { nextTestSetup } from 'e2e-utils'
import type { NextAdapter } from 'next'

// This test reads adapter outputs from the local filesystem.
// @force-gate !deploy
describe('adapter-pages-index', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('emits distinct RSC fallbacks for the root and routes under /index', async () => {
    const { outputs }: Parameters<NextAdapter['onBuildComplete']>[0] =
      await next.readJSON('build-complete.json')

    const fallbacks = outputs.staticFiles
      .filter((output) => output.filePath.endsWith('rsc-fallback.json'))
      .map((output) => output.pathname)
      .filter((pathname) => /^\/index[/.]/.test(pathname))

    expect(fallbacks.sort()).toEqual([
      '/index.rsc',
      '/index/index.rsc',
      '/index/index/prerendered.rsc',
    ])
  })
})
