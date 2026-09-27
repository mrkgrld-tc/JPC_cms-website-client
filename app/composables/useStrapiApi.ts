export function useStrapiApi() {
    const config = useRuntimeConfig()
    const baseUrl = `${config.public.apiBase}/api`

    async function find<T>(resource: string, params?: Record<string, unknown>) {
        return await useFetch<T>(`${baseUrl}/${resource}`, { query: params })
    }

    async function findOne<T>(resource: string, id: number | string, params?: Record<string, unknown>) {
        return await useFetch<T>(`${baseUrl}/${resource}/${id}`, { query: params })
    }

    async function findSingle<T>(resource: string, params?: Record<string, unknown>) {
        return await useFetch<T>(`${baseUrl}/${resource}`, { query: params })
    }

    return { find, findOne, findSingle }
}