import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { brandApi, categoryApi, productApi, skuApi } from '@/api/product'
import { skuOptionOf } from '@/hooks/use-sku-options'
import type { PagedSearchLoader } from '@/hooks/use-paged-search'
import { EntityStatus } from '@/types/common'
import { EPromotionTarget } from '@/types/promotion'
import { SearchSelect, type SearchSelectOption } from '@/components/search-select'

type SelectableTarget = Exclude<EPromotionTarget, 'ALL'>

type PromotionTargetSelectProps = {
    target: SelectableTarget
    /** `targetId` hiện tại — id sản phẩm / danh mục / thương hiệu / mã SKU tuỳ `target`. */
    value: string | undefined
    onChange: (value: string) => void
    disabled?: boolean
}

/** Nhãn thống nhất cho sản phẩm / danh mục / thương hiệu: tên + mã mờ bên phải. */
function namedOption(item: { id: string; name: string; code: string }): SearchSelectOption {
    return { value: item.id, label: item.name, hint: item.code }
}

/**
 * Bộ chọn "Đối tượng áp dụng" của form khuyến mại — **đổi nguồn dữ liệu theo `target`**.
 *
 * Backend lưu `targetId` là chuỗi thô và không có API tra cứu chung, nên mỗi phạm vi gọi đúng
 * endpoint search của nó (`/product` · `/category` · `/brand` · `/sku`), đều tra phía server 10 mục
 * mỗi lượt (CONVENTIONS mục 5.7). Chỉ lấy bản ghi `ACTIVE` để không chọn phải thứ đã ngừng dùng.
 *
 * ⚠️ Khi **sửa** khuyến mại, `value` là id nhưng danh sách server chưa nạp ⇒ nút sẽ hiện trống.
 * Component tự `getById` một lần để lấy nhãn của mục đang chọn (không chặn việc chọn lại).
 *
 * Gọi component này với `key={target}` để đổi phạm vi là bỏ nhãn đã nhớ của phạm vi cũ.
 */
export function PromotionTargetSelect({
    target,
    value,
    onChange,
    disabled,
}: PromotionTargetSelectProps) {
    const { t } = useTranslation('promotion')

    const loadPage = useCallback<PagedSearchLoader<SearchSelectOption>>(
        async ({ keyword, page, size, signal }) => {
            const filter = { keyword: keyword || undefined, status: EntityStatus.ACTIVE }
            switch (target) {
                case EPromotionTarget.PRODUCT: {
                    const res = await productApi.search(filter, { page, size }, signal)
                    return { items: res.data.map(namedOption), total: res.total }
                }
                case EPromotionTarget.CATEGORY: {
                    const res = await categoryApi.search(filter, { page, size }, signal)
                    return { items: res.data.map(namedOption), total: res.total }
                }
                case EPromotionTarget.BRAND: {
                    const res = await brandApi.search(filter, { page, size }, signal)
                    return { items: res.data.map(namedOption), total: res.total }
                }
                case EPromotionTarget.SKU: {
                    /* Sort theo `id` — `skuCode` là field DTO-only ⇒ sort trả 500 (xem use-sku-options). */
                    const res = await skuApi.search(
                        filter,
                        { page, size, sort: ['id,ASC'] },
                        signal,
                    )
                    return { items: res.data.map(skuOptionOf), total: res.total }
                }
            }
        },
        [target],
    )

    /* Nhãn của mục đang chọn khi mở form sửa — chưa có trong trang kết quả nào của server. */
    const [current, setCurrent] = useState<SearchSelectOption | null>(null)
    useEffect(() => {
        if (!value) {
            setCurrent(null)
            return
        }
        let cancelled = false
        const resolve = async (): Promise<SearchSelectOption> => {
            switch (target) {
                case EPromotionTarget.PRODUCT:
                    return namedOption(await productApi.getById(value))
                case EPromotionTarget.CATEGORY:
                    return namedOption(await categoryApi.getById(value))
                case EPromotionTarget.SKU:
                    return skuOptionOf(await skuApi.getById(value))
                case EPromotionTarget.BRAND:
                    return namedOption(await brandApi.getById(value))
            }
        }
        resolve()
            .then((option) => !cancelled && setCurrent(option))
            /* Không tra được (đối tượng đã xoá…) ⇒ hiện id thô để người dùng vẫn thấy mình đang giữ gì. */
            .catch(() => !cancelled && setCurrent({ value, label: value }))
        return () => {
            cancelled = true
        }
    }, [target, value])

    return (
        <SearchSelect
            options={current ? [current] : []}
            loadPage={loadPage}
            value={value || undefined}
            onChange={onChange}
            disabled={disabled}
            placeholder={t(`promotion.form.targetPlaceholder.${target}`)}
            searchPlaceholder={t(`promotion.form.targetSearch.${target}`)}
            emptyLabel={t(`promotion.form.targetEmpty.${target}`)}
        />
    )
}
