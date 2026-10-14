import type { Research } from '~/types/research'

export function useResearch() {
    const { mediaUrl } = useStrapiMedia()

    function coverUrl(r: Research, size = 600) {
        return mediaUrl(r.cover_image?.[0]?.url)
            ?? `https://picsum.photos/${size}/${size}?random=${r.id}`
    }

    function formatDate(date: string | null, month: 'short' | 'long' = 'short') {
        if (!date) return ''
        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month,
            day: 'numeric',
        })
    }

    function researchPath(r: Research) {
        return `/research/${r.documentId}`
    }

    return { coverUrl, formatDate, researchPath }
}