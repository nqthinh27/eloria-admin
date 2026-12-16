import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { endOfDay, startOfDay } from 'date-fns'

import { reviewApi } from '@/api/review'
import { hasRole } from '@/config/roles'
import { toastError, toastSuccess } from '@/lib/toast'
import { useAuth } from '@/hooks/use-auth'
import { useBranch } from '@/hooks/use-branch'
import { useOpenFromQuery } from '@/hooks/use-open-from-query'
import { toSearchSort, useTableState } from '@/hooks/use-table-state'
import { EntityStatus, ERole } from '@/types/common'
import type { Review } from '@/types/review'
import { PageHeader } from '@/components/page-header'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { DateInput } from '@/components/date-input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { DataTable } from '@/components/data-table/data-table'
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar'
import { DataTableControls } from '@/components/data-table/data-table-view-options'
import { reviewColumns } from './components/review-columns'
import { ReviewDetailModal } from './components/review-detail-modal'

const ALL = 'ALL'
const PAGE_SIZE = 10
/** Đánh giá mới nhất lên đầu khi người dùng chưa chọn cột sort nào. */
const DEFAULT_SORT = ['createdDate,DESC']
const RATINGS = [5, 4, 3, 2, 1]

/** `yyyy-MM-dd` (giờ máy) → mốc ISO UTC đầu/cuối ngày đó. */
function dayBoundary(value: string, boundary: typeof startOfDay): string | undefined {
    return value ? boundary(new Date(`${value}T00:00:00`)).toISOString() : undefined
}

/**
 * Màn **"Bình luận"** — quản lý đánh giá sản phẩm (`PLAN-danh-gia-khuyen-mai.md` mục 2.10–2.12, 3.3).
 *
 * SUPER_ADMIN xem toàn chuỗi và ẩn/hiện được; ADMIN chỉ xem đánh giá của chi nhánh mình (backend
 * giới hạn); STAFF bị chặn ở route. Không có chức năng xoá.
 */
export default function ReviewListPage() {
    const { t } = useTranslation(['review', 'common'])
    const { user } = useAuth()
    const { branches, refresh: refreshBranches } = useBranch()

    const isSuperAdmin = hasRole(user?.role, ERole.SUPER_ADMIN)

    const [data, setData] = useState<Review[]>([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [error, setError] = useState(false)

    const [keyword, setKeyword] = useState('')
    const [ratingFilter, setRatingFilter] = useState<string>(ALL)
    const [statusFilter, setStatusFilter] = useState<string>(ALL)
    const [branchFilter, setBranchFilter] = useState<string>(ALL)
    const [fromDay, setFromDay] = useState('')
    const [toDay, setToDay] = useState('')
    /** `yyyy-MM-dd` so sánh chuỗi được. */
    const reversedRange = Boolean(fromDay && toDay && fromDay > toDay)

    const table = useTableState()
    const { page, setPage, sorting, setSorting, columnVisibility, setColumnVisibility } = table

    const [detail, setDetail] = useState<Review | null>(null)
    const [detailOpen, setDetailOpen] = useState(false)
    const [detailLoading, setDetailLoading] = useState(false)
    const [hideTarget, setHideTarget] = useState<Review | null>(null)

    /** Chỉ nhận kết quả của lần mở **mới nhất** (bấm chuông liên tiếp khi request trước còn bay). */
    const detailRequest = useRef(0)

    const openDetail = useCallback(async (id: string) => {
        const requestId = ++detailRequest.current
        setDetail(null)
        setDetailOpen(true)
        setDetailLoading(true)
        try {
            const review = await reviewApi.getById(id)
            if (detailRequest.current !== requestId) return
            setDetail(review)
        } catch (err) {
            if (detailRequest.current !== requestId) return
            toastError(err)
            setDetailOpen(false)
        } finally {
            if (detailRequest.current === requestId) setDetailLoading(false)
        }
    }, [])

    // Deep-link từ quả chuông (`/reviews?open=<id>`).
    useOpenFromQuery('open', (id) => void openDetail(id))

    const load = useCallback(
        async (signal?: AbortSignal, quiet = false) => {
            if (quiet) setRefreshing(true)
            else setLoading(true)
            setError(false)
            try {
                /* Khoảng ngày ngược ⇒ không gọi API, ô ngày đang báo lỗi. */
                const result = reversedRange
                    ? { data: [], total: 0 }
                    : await reviewApi.search(
                          {
                              keyword: keyword.trim() || undefined,
                              rating: ratingFilter === ALL ? undefined : Number(ratingFilter),
                              status:
                                  statusFilter === ALL
                                      ? undefined
                                      : (Number(statusFilter) as EntityStatus),
                              /* Chỉ SUPER_ADMIN lọc chi nhánh — ADMIN đã bị backend giới hạn. */
                              branchId:
                                  !isSuperAdmin || branchFilter === ALL ? undefined : branchFilter,
                              fromDate: dayBoundary(fromDay, startOfDay),
                              toDate: dayBoundary(toDay, endOfDay),
                          },
                          {
                              page,
                              size: PAGE_SIZE,
                              sort: toSearchSort(sorting, DEFAULT_SORT),
                          },
                          signal,
                      )
                setData(result.data)
                setTotal(result.total)
                /* Ẩn dòng cuối của trang cuối khi đang lọc trạng thái ⇒ lùi về trang còn dữ liệu. */
                if (result.data.length === 0 && result.total > 0) {
                    setPage(Math.ceil(result.total / PAGE_SIZE))
                }
            } catch {
                if (signal?.aborted) return
                setError(true)
            } finally {
                if (!signal?.aborted) {
                    setLoading(false)
                    setRefreshing(false)
                }
            }
        },
        [
            keyword,
            ratingFilter,
            statusFilter,
            branchFilter,
            fromDay,
            toDay,
            reversedRange,
            isSuperAdmin,
            page,
            setPage,
            sorting,
        ],
    )

    useEffect(() => {
        const controller = new AbortController()
        void load(controller.signal)
        return () => controller.abort()
    }, [load])

    /* Nút Tải lại: giữ nguyên page/sort/filter, chỉ gọi lại API (CONVENTIONS mục 5.2). */
    useEffect(() => {
        if (table.reloadNonce === 0) return
        const controller = new AbortController()
        void table.runRefresh((signal) => load(signal, true), controller.signal)
        return () => controller.abort()
        // `load` cố ý không nằm trong dep: chỉ chạy khi người dùng bấm Tải lại.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.reloadNonce])

    useEffect(() => {
        if (!isSuperAdmin) return
        const controller = new AbortController()
        void refreshBranches(controller.signal)
        return () => controller.abort()
    }, [isSuperAdmin, refreshBranches])

    /** Ghi trạng thái rồi nạp lại ngầm, giữ nguyên ngữ cảnh bảng (CONVENTIONS mục 5.1). */
    const changeStatus = useCallback(
        async (review: Review, status: EntityStatus) => {
            await reviewApi.updateStatus({ id: review.id, status })
            toastSuccess(
                status === EntityStatus.ACTIVE ? 'review.toast.shown' : 'review.toast.hidden',
                { ns: 'review' },
            )
            /* Đổi tay ⇒ backend xoá lý do tự ẩn. */
            setDetail((current) =>
                current?.id === review.id ? { ...current, status, hiddenReason: null } : current,
            )
            await load(undefined, true)
        },
        [load],
    )

    /* Hiện lại không cần xác nhận; lỗi đã được api-client toast. */
    const show = useCallback(
        (review: Review) => {
            void changeStatus(review, EntityStatus.ACTIVE).catch(() => {})
        },
        [changeStatus],
    )

    const columns = useMemo(
        () =>
            reviewColumns({
                t,
                canModerate: isSuperAdmin,
                onDetail: (review) => void openDetail(review.id),
                onHide: setHideTarget,
                onShow: show,
            }),
        [t, isSuperAdmin, openDetail, show],
    )

    return (
        <>
            <PageHeader title={t('review.title')} description={t('review.subtitle')} />

            <div className="space-y-4">
                <DataTableToolbar
                    searchValue={keyword}
                    onSearchChange={(v) => table.resetTo(() => setKeyword(v))}
                    searchPlaceholder={t('review.searchPlaceholder')}
                    tableControls={
                        <DataTableControls
                            columns={columns}
                            columnVisibility={columnVisibility}
                            onColumnVisibilityChange={setColumnVisibility}
                            onRefresh={table.refresh}
                            refreshing={refreshing}
                        />
                    }
                />

                {/* Năm bộ lọc không vừa hàng search ⇒ đứng hàng riêng, tự xuống dòng ở màn hẹp. */}
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Select
                        value={ratingFilter}
                        onValueChange={(v) => table.resetTo(() => setRatingFilter(v))}>
                        <SelectTrigger aria-label={t('review.allRatings')} className="w-full sm:w-40">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>{t('review.allRatings')}</SelectItem>
                            {RATINGS.map((rating) => (
                                <SelectItem key={rating} value={String(rating)}>
                                    {t('review.ratingOption', { rating })}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={statusFilter}
                        onValueChange={(v) => table.resetTo(() => setStatusFilter(v))}>
                        <SelectTrigger aria-label={t('review.allStatuses')} className="w-full sm:w-44">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>{t('review.allStatuses')}</SelectItem>
                            {[EntityStatus.ACTIVE, EntityStatus.INACTIVE].map((status) => (
                                <SelectItem key={status} value={String(status)}>
                                    {t(`review.status.${status}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {isSuperAdmin && (
                        <Select
                            value={branchFilter}
                            onValueChange={(v) => table.resetTo(() => setBranchFilter(v))}>
                            <SelectTrigger
                                aria-label={t('review.allBranches')}
                                className="w-full sm:w-52">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={ALL}>{t('review.allBranches')}</SelectItem>
                                {branches.map((branch) => (
                                    <SelectItem key={branch.id} value={branch.id}>
                                        {branch.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}

                    <label className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground w-8 shrink-0 sm:w-auto">
                            {t('review.fromDate')}
                        </span>
                        <DateInput
                            value={fromDay}
                            onChange={(v) => table.resetTo(() => setFromDay(v))}
                            aria-invalid={reversedRange}
                            className="w-full sm:w-40"
                        />
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground w-8 shrink-0 sm:w-auto">
                            {t('review.toDate')}
                        </span>
                        <DateInput
                            value={toDay}
                            onChange={(v) => table.resetTo(() => setToDay(v))}
                            aria-invalid={reversedRange}
                            className="w-full sm:w-40"
                        />
                    </label>
                    {reversedRange && (
                        <p role="alert" className="text-destructive text-sm">
                            {t('review.reversedRange')}
                        </p>
                    )}
                </div>

                <DataTable
                    columns={columns}
                    data={data}
                    getRowId={(row) => row.id}
                    loading={loading}
                    refreshing={refreshing}
                    error={error}
                    onRetry={load}
                    sorting={sorting}
                    onSortingChange={setSorting}
                    columnVisibility={columnVisibility}
                    onColumnVisibilityChange={setColumnVisibility}
                    unitLabel={t('review.resultLabel')}
                    emptyState={t('review.empty')}
                    pagination={{ page, size: PAGE_SIZE, total, onPageChange: setPage }}
                />
            </div>

            <ReviewDetailModal
                open={detailOpen}
                onOpenChange={(open) => {
                    if (!open) detailRequest.current += 1
                    setDetailOpen(open)
                }}
                review={detail}
                loading={detailLoading}
                canModerate={isSuperAdmin}
                onHide={setHideTarget}
                onShow={show}
            />

            <ConfirmDialog
                open={hideTarget !== null}
                onOpenChange={(open) => !open && setHideTarget(null)}
                title={t('review.hideDialog.title')}
                description={t('review.hideDialog.body', {
                    customer: hideTarget?.customerName ?? '',
                    product: hideTarget?.productName ?? '',
                })}
                confirmLabel={t('review.action.hide')}
                variant="destructive"
                auditLogged
                onConfirm={async () => {
                    if (hideTarget) await changeStatus(hideTarget, EntityStatus.INACTIVE)
                }}
            />
        </>
    )
}
