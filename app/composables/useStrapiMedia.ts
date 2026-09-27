export function useStrapiMedia() {
    const config = useRuntimeConfig()
    const origin = new URL(config.public.apiBase).origin

    function mediaUrl(path: string | null | undefined): string | null {
        if (!path) return null
        return `${origin}${path}`
    }

    return { mediaUrl }
}