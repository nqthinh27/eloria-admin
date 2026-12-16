import type { ColumnDef } from '@tanstack/react-table'
import type { TFunction } from 'i18next'
import { Eye, EyeOff, ImageIcon, MoreHorizontal } from 'lucide-react'

import { formatDateTime, formatNumber } from '@/lib/format'
import { resolveImageSrc } from '@/lib/image-spec'
import { EntityStatus } from '@/types/common'
import type { Review } from '@/types/review'
import { StatusBadge } from '@/components/status-badge'
import { ClickableImage } from '@/components/image/clickable-image'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { RatingStars } from './rating-stars'

type ReviewColumnsOptions = {
    t: TFunction<['review', 'common']>
    /** `[SUPER_ADMIN]` — role khác chỉ có nút "Chi tiết". */
    canModerate: boolean
    onDetail: (review: Review) => void
    onHide: (review: Review) => void
    onShow: (review: Review) => void
}

/**
 * Cột bảng Bình luận. Đánh giá không có mã riêng ⇒ cột định danh là **mã đơn**, cột "tên" là
 * **sản phẩm** (CONVENTIONS mục 5.6). Backend chỉ sắp được theo `createdDate` và `rating`.
 */
export function reviewColumns({
    t,
    canModerate,
    onDetail,
    onHide,
    onShow,
}: ReviewColumnsOptions): ColumnDef<Review, unknown>[] {
    return [
        {
            id: 'orderCode',
            header: t('review.list.column.order'),
            size: 190,
            enableHiding: false,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.order') },
            cell: ({ row }) => (
                <span className="text-primary font-mono text-xs">{row.original.orderCode}</span>
            ),
        },
        {
            id: 'product',
            header: t('review.list.column.product'),
            size: 260,
            enableHiding: false,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.product') },
            cell: ({ row }) => {
                const { productName, productImage } = row.original
                return (
                    <div className="flex min-w-0 items-center gap-2">
                        {productImage ? (
                            <div className="shrink-0">
                                <ClickableImage
                                    src={resolveImageSrc(productImage)}
                                    alt={productName}
                                    className="size-10 rounded-md object-cover"
                                />
                            </div>
                        ) : (
                            <span className="bg-muted text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-md">
                                <ImageIcon className="size-4" aria-hidden />
                            </span>
                        )}
                        <span className="truncate font-medium" title={productName}>
                            {productName}
                        </span>
                    </div>
                )
            },
        },
        {
            id: 'createdDate',
            header: t('review.list.column.createdDate'),
            size: 170,
            meta: { columnLabel: t('review.list.column.createdDate'), sortField: 'createdDate' },
            cell: ({ row }) => (
                <span className="text-muted-foreground text-xs whitespace-nowrap">
                    {formatDateTime(row.original.createdDate)}
                </span>
            ),
        },
        {
            id: 'customer',
            header: t('review.list.column.customer'),
            size: 180,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.customer') },
            cell: ({ row }) => (
                <div className="min-w-0">
                    <p className="truncate">{row.original.customerName}</p>
                    {!row.original.showFullName && (
                        <p className="text-muted-foreground text-xs">{t('review.anonymousHint')}</p>
                    )}
                </div>
            ),
        },
        {
            id: 'rating',
            header: t('review.list.column.rating'),
            size: 120,
            meta: {
                columnLabel: t('review.list.column.rating'),
                sortField: 'rating',
                align: 'center',
            },
            cell: ({ row }) => <RatingStars value={row.original.rating} />,
        },
        {
            id: 'content',
            header: t('review.list.column.content'),
            size: 280,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.content') },
            cell: ({ row }) =>
                row.original.content ? (
                    // `TableCell` mặc định `whitespace-nowrap` ⇒ phải mở lại để cắt được 2 dòng.
                    <span className="line-clamp-2 max-w-72 text-sm break-words whitespace-normal">
                        {row.original.content}
                    </span>
                ) : (
                    <span className="text-muted-foreground text-sm">{t('review.noContent')}</span>
                ),
        },
        {
            id: 'media',
            header: t('review.list.column.media'),
            size: 100,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.media'), align: 'right' },
            cell: ({ row }) => (
                <span className="tabular-nums">{formatNumber(row.original.media.length)}</span>
            ),
        },
        {
            id: 'branch',
            header: t('review.list.column.branch'),
            size: 170,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.branch') },
            cell: ({ row }) => row.original.branchName || '—',
        },
        {
            id: 'status',
            header: t('review.list.column.status'),
            size: 160,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.status'), align: 'center' },
            cell: ({ row }) => (
                <div className="space-y-1">
                    <StatusBadge
                        tone={row.original.status === EntityStatus.ACTIVE ? 'success' : 'muted'}>
                        {t(`review.status.${row.original.status}`)}
                    </StatusBadge>
                    {row.original.hiddenReason && (
                        <p className="text-muted-foreground text-xs">
                            {t(`review.hiddenReason.${row.original.hiddenReason}`)}
                        </p>
                    )}
                </div>
            ),
        },
        {
            id: 'actions',
            header: t('review.list.column.actions'),
            size: 88,
            enableHiding: false,
            enableSorting: false,
            meta: { columnLabel: t('review.list.column.actions'), align: 'center' },
            cell: ({ row }) => {
                const review = row.original
                const hidden = review.status === EntityStatus.INACTIVE

                return (
                    <div className="flex items-center justify-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 shrink-0"
                            title={t('common:action.detail')}
                            aria-label={t('common:action.detail')}
                            onClick={() => onDetail(review)}>
                            <Eye className="size-4" />
                        </Button>

                        {canModerate && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 shrink-0"
                                        aria-label={t('review.list.column.actions')}>
                                        <MoreHorizontal className="size-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem
                                        onSelect={() => (hidden ? onShow(review) : onHide(review))}>
                                        {hidden ? (
                                            <Eye className="size-4" />
                                        ) : (
                                            <EyeOff className="size-4" />
                                        )}
                                        {hidden ? t('review.action.show') : t('review.action.hide')}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                )
            },
        },
    ]
}
