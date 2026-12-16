import { UPLOAD_TIMEOUT_MS, apiClient, search, type ApiRequestOptions } from '@/lib/api-client'
import type {
    BaseListRes,
    BaseListResStatus,
    EntityStatus,
    SearchPagination,
} from '@/types/common'
import type {
    Brand,
    BrandPayload,
    Category,
    CategoryImageSlot,
    CategoryPayload,
    CategorySearchReq,
    Color,
    ColorImageMapReq,
    CreateProductReq,
    GenerateSkuReq,
    Product,
    ProductColorImage,
    ProductSearchReq,
    Size,
    Sku,
    SkuSearchReq,
    UpdateProductReq,
} from '@/types/product'

/**
 * Service domain sản phẩm — **API thật** (backend bổ sung từ 2026-08-08, khảo sát lại 2026-08-09).
 * Không còn nhánh mock: `src/mocks/product.ts` chỉ phục vụ Phase 6 và đã hết vai trò.
 *
 * Phân quyền: **đọc `[STAFF]`, ghi `[SUPER_ADMIN]`** cho toàn bộ nhóm này (khác staff/customer
 * là `[ADMIN]`) — ADMIN gọi API ghi cũng nhận 403, đã kiểm chứng bằng tài khoản thật.
 */
export const productApi = {
    /** `[STAFF] POST /product/search` — ⚠️ `categories` trong kết quả luôn rỗng, xem `types/product.ts`. */
    search(body: ProductSearchReq, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListResStatus<Product>>('/product/search', body, pagination, { signal })
    },

    /** `[STAFF] GET /product/{id}` — bản duy nhất có `categories` được populate. */
    getById(id: string, signal?: AbortSignal) {
        return apiClient.get<Product>(`/product/${id}`, { signal })
    },

    /** `[SUPER_ADMIN] POST /product`. */
    create(payload: CreateProductReq) {
        return apiClient.post<Product>('/product', payload)
    },

    /** `[SUPER_ADMIN] PUT /product/{id}` — không đổi được `code`. */
    update(id: string, payload: UpdateProductReq) {
        return apiClient.put<Product>(`/product/${id}`, payload)
    },

    /**
     * `[SUPER_ADMIN] POST /product/{id}/generate-sku` — sinh ma trận màu × size.
     * Idempotent: ô đã có SKU thì bỏ qua, trả về **toàn bộ** SKU hiện có của sản phẩm.
     */
    generateSku(id: string, payload: GenerateSkuReq) {
        return apiClient.post<Sku[]>(`/product/${id}/generate-sku`, payload)
    },

    /**
     * `[SUPER_ADMIN] POST /product/{id}/images` — multipart **theo slot** (backend 2026-09-25,
     * BREAKING so với bản "thay toàn bộ"): mỗi field `image1..image10` khớp `image_link1..10`.
     * Chỉ gửi slot muốn thêm/thay — slot ghi đè thì backend tự xoá ảnh cũ, slot không gửi giữ nguyên.
     * Cần ≥ 1 slot, không thì 400. Gộp nhiều slot vào **một** request (rate limit 100/60s).
     * Một lô tới ~160MB (2026-10-29) ⇒ timeout riêng `UPLOAD_TIMEOUT_MS` (mặc định 30s không đủ khi mạng
     * upload chậm).
     */
    uploadImages(id: string, slots: { slot: number; file: File }[]) {
        const form = new FormData()
        slots.forEach(({ slot, file }) => form.append(`image${slot}`, file))
        return apiClient.post<Product>(`/product/${id}/images`, form, { timeout: UPLOAD_TIMEOUT_MS })
    },

    /** `[SUPER_ADMIN] DELETE /product/{id}/images/{slot}` — slot 1–10; slot trống ⇒ 404 `error.image.notAvailable`. */
    deleteImage(id: string, slot: number) {
        return apiClient.delete<null>(`/product/${id}/images/${slot}`)
    },

    /**
     * `[STAFF] GET /product/{id}/color-images` — mọi màu có SKU chưa xoá của sản phẩm kèm slot ảnh đại diện
     * (`slot` 1–10 hoặc `null`). Không phân trang nên đủ màu, khác bảng SKU.
     */
    getColorImages(id: string, signal?: AbortSignal) {
        return apiClient.get<ProductColorImage[]>(`/product/${id}/color-images`, { signal })
    },

    /**
     * `[SUPER_ADMIN] PUT /product/{id}/color-images` — **thay toàn bộ** map mã màu → slot, trả cùng danh sách
     * như GET. Mã màu không có SKU hoặc slot trống / ngoài 1–10 ⇒ 400 `error.product.colorImageInvalid`.
     */
    updateColorImages(id: string, payload: ColorImageMapReq) {
        return apiClient.put<ProductColorImage[]>(`/product/${id}/color-images`, payload)
    },

    /**
     * `[SUPER_ADMIN] DELETE /product/{id}` — xoá mềm (backend set `status = -1`, SKU con xoá mềm theo).
     * Sản phẩm biến khỏi `/product/search` và storefront; đơn hàng cũ vẫn đọc được tên/giá.
     */
    remove(id: string) {
        return apiClient.delete<null>(`/product/${id}`)
    },
}

export const skuApi = {
    /** `[STAFF] POST /sku/search` — lọc theo `productId` để lấy bảng SKU của 1 sản phẩm. */
    search(body: SkuSearchReq, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListResStatus<Sku>>('/sku/search', body, pagination, { signal })
    },

    /** `[STAFF] GET /sku/{id}`. */
    getById(id: string) {
        return apiClient.get<Sku>(`/sku/${id}`)
    },

    /** `[STAFF] GET /sku/by-ean/{ean}` — quét barcode. */
    getByEan(ean: string) {
        return apiClient.get<Sku>(`/sku/by-ean/${ean}`)
    },

    /**
     * `[STAFF] GET /sku/{id}/barcode` — ảnh mã vạch **EAN-13 dạng PNG** để hiển thị/in tem.
     * Trả `Blob`; caller tự tạo object URL và **phải** `URL.revokeObjectURL` khi đóng để không rò bộ nhớ.
     */
    getBarcode(id: string, signal?: AbortSignal) {
        return apiClient.getBlob(`/sku/${id}/barcode`, { signal })
    },

    /** `[SUPER_ADMIN] DELETE /sku/{id}` — xoá mềm (backend set `status = -1`). */
    remove(id: string) {
        return apiClient.delete<null>(`/sku/${id}`)
    },

    /** `[SUPER_ADMIN] POST /sku/update-status` — chỉ nhận 0/1, xem ghi chú `Sku` trong types. */
    updateStatus(id: string, status: EntityStatus) {
        return apiClient.post<null>('/sku/update-status', { id, status })
    },
}

export const categoryApi = {
    /** `[STAFF] POST /category/search`. */
    search(body: CategorySearchReq, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListResStatus<Category>>('/category/search', body, pagination, { signal })
    },

    /** `[STAFF] GET /category/{id}`. */
    getById(id: string) {
        return apiClient.get<Category>(`/category/${id}`)
    },

    /**
     * `[SUPER_ADMIN] POST /category`. `options.skipErrorToast` cho màn tự xử lý lỗi 409 khi bật danh
     * mục mặc định (xem `CategoryListPage`).
     */
    create(payload: CategoryPayload, options?: ApiRequestOptions) {
        return apiClient.post<Category>('/category', payload, options)
    },

    /**
     * `[SUPER_ADMIN] PUT /category/{id}` — ⚠️ `parentId` theo ngữ nghĩa **full-update** (bỏ field ⇒ danh mục
     * gốc), các field nội dung thì bỏ field = giữ nguyên, `""` = xoá. Chi tiết ở `CategoryPayload`.
     */
    update(id: string, payload: CategoryPayload, options?: ApiRequestOptions) {
        return apiClient.put<Category>(`/category/${id}`, payload, options)
    },

    /** `[SUPER_ADMIN] POST /category/update-status`. */
    updateStatus(id: string, status: EntityStatus) {
        return apiClient.post<null>('/category/update-status', { id, status })
    },

    /**
     * `[SUPER_ADMIN] POST /category/{id}/images` (BE31) — multipart theo slot: `image1` · `image2` ·
     * `cover1..cover5`. Chỉ gửi slot muốn thay (≥ 1); trần 15 MB/file (2026-10-29). Trả `Category` đầy đủ.
     * Form danh mục gửi **mỗi slot một request** ⇒ một request ≤ 15MB; kể cả gộp đủ 7 slot cũng chỉ
     * ~105MB, dưới trần 160MB/request.
     */
    uploadImages(id: string, slots: Partial<Record<CategoryImageSlot, File>>) {
        const form = new FormData()
        Object.entries(slots).forEach(([slot, file]) => file && form.append(slot, file))
        return apiClient.post<Category>(`/category/${id}/images`, form, { timeout: UPLOAD_TIMEOUT_MS })
    },

    /** `[SUPER_ADMIN] DELETE /category/{id}/images/{slot}` — slot trống ⇒ `error.image.notAvailable`. */
    deleteImage(id: string, slot: CategoryImageSlot) {
        return apiClient.delete<Category>(`/category/${id}/images/${slot}`)
    },

    /** `[SUPER_ADMIN] DELETE /category/{id}` — xoá mềm, chặn nếu còn danh mục con hoặc sản phẩm gán vào. */
    remove(id: string) {
        return apiClient.delete<null>(`/category/${id}`)
    },
}

/**
 * Thương hiệu — đọc `[STAFF]` (dropdown ở form Sản phẩm), ghi `[SUPER_ADMIN]` (màn Thương hiệu, Phase 19).
 * Chưa có màn CRUD riêng cho color/size — ngoài phạm vi (mockup không vẽ, menu không có mục).
 */
export const brandApi = {
    /** `[STAFF] POST /brand/search`. */
    search(body: { keyword?: string; status?: EntityStatus }, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListResStatus<Brand>>('/brand/search', body, pagination, { signal })
    },

    /** `[STAFF] GET /brand/{id}`. */
    getById(id: string) {
        return apiClient.get<Brand>(`/brand/${id}`)
    },

    /** `[SUPER_ADMIN] POST /brand` — backend chuẩn hoá `code` (bỏ khoảng trắng, IN HOA); trùng ⇒ `error.brand.codeExisted`. */
    create(payload: BrandPayload) {
        return apiClient.post<Brand>('/brand', payload)
    },

    /** `[SUPER_ADMIN] PUT /brand/{id}` — **nhận cả `code`** (khác Sản phẩm). */
    update(id: string, payload: BrandPayload) {
        return apiClient.put<Brand>(`/brand/${id}`, payload)
    },

    /** `[SUPER_ADMIN] POST /brand/update-status` — bật/tắt (0/1); response `data: null`. */
    updateStatus(id: string, status: EntityStatus) {
        return apiClient.post<null>('/brand/update-status', { id, status })
    },

    /** `[SUPER_ADMIN] POST /brand/{id}/logo` (BE31) — multipart field `logo`; thay logo cũ thì backend xoá file cũ. */
    uploadLogo(id: string, file: File) {
        const form = new FormData()
        form.append('logo', file)
        return apiClient.post<Brand>(`/brand/${id}/logo`, form)
    },

    /** `[SUPER_ADMIN] DELETE /brand/{id}/logo` — chưa có logo ⇒ `error.image.notAvailable`. */
    deleteLogo(id: string) {
        return apiClient.delete<Brand>(`/brand/${id}/logo`)
    },

    /** `[SUPER_ADMIN] DELETE /brand/{id}` — xoá mềm; còn sản phẩm tham chiếu ⇒ `error.brand.hasProducts`. */
    remove(id: string) {
        return apiClient.delete<null>(`/brand/${id}`)
    },
}

export const colorApi = {
    /** `[STAFF] POST /color/search` — `BaseListRes` (không có `activeTotal`). */
    search(body: { keyword?: string; status?: EntityStatus }, pagination?: SearchPagination, signal?: AbortSignal) {
        return search<BaseListRes<Color>>('/color/search', body, pagination, { signal })
    },
}

export const sizeApi = {
    /** `[STAFF] POST /size/search` — `sizeGroup` lọc theo nhóm size (`Áo`, `Quần`…). */
    search(
        body: { keyword?: string; status?: EntityStatus; sizeGroup?: string },
        pagination?: SearchPagination,
        signal?: AbortSignal,
    ) {
        return search<BaseListRes<Size>>('/size/search', body, pagination, { signal })
    },
}
