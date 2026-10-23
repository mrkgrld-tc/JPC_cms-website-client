import type { NewsItem } from '~/types/news'
import type { StrapiList } from '~/types/strapi'

// Fields the news cards need
const NEWS_LIST_FIELDS = ['title', 'slug', 'subtitle', 'category', 'published_date']
const NEWEST_FIRST = ['published_date:desc', 'createdAt:desc']
const OLDEST_FIRST = ['published_date:asc', 'createdAt:asc']

export function useNews() {
    const { fetchList } = useStrapiApi()

    function newsPath(n: NewsItem) {
        return `/news/${n.slug}`
    }

    // Stories ticked "is_featured" in Strapi, newest first
    function fetchFeatured(limit = 3) {
        return fetchList<StrapiList<NewsItem>>('news-and-updates', {
            filters: { is_featured: { $eq: true } },
            sort: NEWEST_FIRST,
            fields: NEWS_LIST_FIELDS,
            populate: ['image'],
            pagination: { start: 0, limit },
        })
    }

    // Newest (or oldest) stories, optionally filtered and skipping the given stories (e.g. the featured ones)
    function fetchLatest({ excludeIds = [], filters = {}, start = 0, limit = 9, sort = NEWEST_FIRST }: {
        excludeIds?: string[]
        filters?: Record<string, unknown>
        start?: number
        limit?: number
        sort?: string[]
    } = {}) {
        return fetchList<StrapiList<NewsItem>>('news-and-updates', {
            filters: excludeIds.length ? { ...filters, documentId: { $notIn: excludeIds } } : filters,
            sort,
            fields: NEWS_LIST_FIELDS,
            populate: ['image'],
            pagination: { start, limit },
        })
    }

    // Distinct years present in published_date, newest first (for the archive dropdown)
    function fetchYears() {
        return fetchList<StrapiList<Pick<NewsItem, 'published_date'>>>('news-and-updates', {
            fields: ['published_date'],
            pagination: { limit: 500 },
        })
    }

    return { newsPath, fetchFeatured, fetchLatest, fetchYears, NEWEST_FIRST, OLDEST_FIRST }
}
