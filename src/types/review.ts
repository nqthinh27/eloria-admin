import type { EntityStatus, SearchReq } from '@/types/common'

/**
 * Đánh giá sản phẩm phía quản trị — theo hợp đồng `PLAN-danh-gia-khuyen-mai.md` mục 3.3
 * (đo trên API thật 2026-12-13). Chi tiết: `docs/backend/danh-gia.md`.
 *
 * `status`: `1` đang hiện ở storefront, `0` đã ẩn. Không có chức năng xoá.
 */
export type Review = {
    id: string
    orderId: string
    orderCode: string
    branchId: string
    branchName: string
    productId: string
    productName: string
    productSlug: string
    productImage: string | null
    /** 1–5. */
    rating: number
    /** Lời bình không bắt buộc. */
    content: string | null
    /** `false` ⇒ storefront che tên (`Nguyễn T***`) và không hiện ảnh đại diện. */
    showFullName: boolean
    /** Đường dẫn tương đối `/review/<file>` (ảnh hoặc video), tối đa 5. */
    media: string[]
    status: EntityStatus
    /** Vì sao HỆ THỐNG tự ẩn; `null` = đang hiện hoặc SUPER_ADMIN tự ẩn. */
    hiddenReason: ReviewHiddenReason | null
    createdDate: string
    customerId: string
    customerName: string
    customerAvatar: string | null
    /** Backend trả `null` cho ADMIN — chỉ SUPER_ADMIN thấy. */
    customerPhone: string | null
    customerEmail: string | null
}

/** `CUSTOMER_RETURNED` = khách đã trả lại toàn bộ sản phẩm này của đơn. */
export type ReviewHiddenReason = 'CUSTOMER_RETURNED'

/** Body của `POST /review/search` — mọi field đều tuỳ chọn. */
export type ReviewSearchReq = SearchReq & {
    rating?: number
    branchId?: string
    productId?: string
    /** ISO-8601 UTC. */
    fromDate?: string
    toDate?: string
}

/** Body của `POST /review/update-status`. */
export type ReviewUpdateStatusReq = {
    id: string
    status: EntityStatus
}
