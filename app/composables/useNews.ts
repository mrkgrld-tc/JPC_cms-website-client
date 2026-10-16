import type { NewsItem } from '~/types/news'

export function useNews() {
    function newsPath(n: NewsItem) {
        return `/news/${n.slug}`
    }

    return { newsPath }
}
