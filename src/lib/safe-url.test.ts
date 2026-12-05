import { describe, expect, it } from 'vitest'
import { extractHttpUrls } from './safe-url'

describe('extractHttpUrls', () => {
  it.each([';', '；'])('separates source links joined by %s', (separator) => {
    expect(extractHttpUrls('https://example.com/source?a=one;two' + separator + 'https://example.org/official'))
      .toEqual(['https://example.com/source?a=one;two', 'https://example.org/official'])
  })
})
