const URL_PATTERN = /https?:\/\/[^\s<>"')]+/i

/** Returns the first http(s) URL found in a piece of text, or null. */
export function extractUrl(text: string): string | null {
  const match = text.match(URL_PATTERN)
  return match ? match[0].replace(/[.,;:!?]+$/, '') : null
}

/** "https://github.com/TeeraBest" -> "github.com/TeeraBest" */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '')
}
