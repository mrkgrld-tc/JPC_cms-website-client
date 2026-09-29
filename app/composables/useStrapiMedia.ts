export function useStrapiMedia() {
  const config = useRuntimeConfig()
  const origin = new URL(config.public.apiBase).origin

  function mediaUrl(path: string | null | undefined): string | null {
    if (!path) return null
    // Cloudinary (and any other remote provider) returns absolute URLs
    if (/^https?:\/\//i.test(path)) return path
    // Old local uploads still return relative paths
    return `${origin}${path}`
  }

  return { mediaUrl }
}