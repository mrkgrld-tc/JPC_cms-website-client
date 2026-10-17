import qs from 'qs'

export function useStrapiApi() {
    const config = useRuntimeConfig()
    const baseUrl = `${config.public.apiBase}/api`

    function buildUrl(path: string, params?: Record<string, unknown>) {
        const query = params ? qs.stringify(params, { encodeValuesOnly: true }) : ''
         console.log(query ? `${baseUrl}/${path}?${query}` : `${baseUrl}/${path}`)
        return query ? `${baseUrl}/${path}?${query}` : `${baseUrl}/${path}`
    }

    async function find<T>(resource: string, params?: Record<string, unknown>) {
        return await useFetch<T>(buildUrl(resource, params))
    }

    async function findOne<T>(resource: string, id: number | string, params?: Record<string, unknown>) {
        return await useFetch<T>(buildUrl(`${resource}/${id}`, params))
    }

    async function findOneBySlug<T>(resource: string, slug: string, params?: Record<string, unknown>) {
        return await useFetch<T>(buildUrl(resource, {
            ...params,
            filters: { ...(params?.filters as object ?? {}), slug: { $eq: slug } },
            pagination: { limit: 1 },
        }))
    }

    async function findSingle<T>(resource: string, params?: Record<string, unknown>) {
        return await useFetch<T>(buildUrl(resource, params))
    }

    async function fetchList<T>(resource: string, params?: Record<string, unknown>) {
        return await $fetch<T>(buildUrl(resource, params))
    }

    return { find, findOne, findOneBySlug, findSingle, fetchList }
}