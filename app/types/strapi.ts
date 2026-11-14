export interface StrapiList<T> {
    data: T[]
    meta: {
        pagination: {
            start?: number
            limit?: number
            page?: number
            pageSize?: number
            total: number
        }
    }
}
