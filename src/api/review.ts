import { apiClient, search } from '@/lib/api-client'
import type { BaseListRes, SearchPagination } from '@/types/common'
import type { Review, ReviewSearchReq, ReviewUpdateStatusReq } from '@/types/review'

/**
 * Service Đánh giá sản phẩm (màn "Bình luận").
 *
 * Phân quyền: đọc là `[ADMIN]` (backend giới hạn về chi nhánh của ADMIN), ẩn/hiện là
 * `[SUPER_ADMIN]`. Sort chỉ nhận `createdDate` và `rating`.
 */
export const reviewApi = {
    /** `[ADMIN] POST /review/search`. */
    search(body: ReviewSearchReq, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListRes<Review>>('/review/search', body, pagination, { signal })
    },

    /** `[ADMIN] GET /review/{id}`. */
    getById(id: string, signal?: AbortSignal) {
        return apiClient.get<Review>(`/review/${encodeURIComponent(id)}`, { signal })
    },

    /** `[SUPER_ADMIN] POST /review/update-status` — `1` hiện, `0` ẩn. */
    updateStatus(payload: ReviewUpdateStatusReq) {
        return apiClient.post<unknown>('/review/update-status', payload)
    },
}
