export function isValidUrl(text: string): boolean {
  try {
    const urlPattern = /https?:\/\/[^\s]+/g
    return urlPattern.test(text)
  } catch {
    return false
  }
}

export function extractUrls(text: string): string[] {
  const urlPattern = /https?:\/\/[^\s]+/g
  const urls = text.match(urlPattern) || []
  
  return urls.map(url => {
    try {
      new URL(url)
      return url
    } catch {
      return null
    }
  }).filter(Boolean) as string[]
}

export function containsUrl(text: string): boolean {
  return extractUrls(text).length > 0
}
