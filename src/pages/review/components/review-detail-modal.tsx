import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

import { formatDateTime } from '@/lib/format'
import { resolveImageSrc } from '@/lib/image-spec'
import { EntityStatus } from '@/types/common'
import type { Review } from '@/types/review'
import { StatusBadge } from '@/components/status-badge'
import { ClickableImage } from '@/components/image/clickable-image'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { RatingStars } from './rating-stars'

/**
 * Modal **chi tiết đánh giá**. Chỉ đọc: đánh giá của khách không sửa/không xoá, nên dùng `Dialog`
 * thuần thay vì `DetailModal` (component đó dựng quanh form sửa).
 */
export function ReviewDetailModal({
    open,
    onOpenChange,
    review,
    loading,
    canModerate,
    onHide,
    onShow,
}: {
    open: boolean
    onOpenChange: (open: boolean) => void
    review: Review | null
    loading: boolean
    /** `[SUPER_ADMIN]` — role khác không thấy nút ẩn/hiện. */
    canModerate: boolean
    onHide: (review: Review) => void
    onShow: (review: Review) => void
}) {
    const { t } = useTranslation(['review', 'common'])

    const media = review?.media.map(resolveImageSrc) ?? []
    const hidden = review?.status === EntityStatus.INACTIVE

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex flex-wrap items-center gap-2">
                        {t('review.detail.title')}
                        {review && (
                            <StatusBadge tone={hidden ? 'muted' : 'success'}>
                                {t(`review.status.${review.status}`)}
                            </StatusBadge>
                        )}
                        {review?.hiddenReason && (
                            <span className="text-muted-foreground text-sm font-normal">
                                {t(`review.hiddenReason.${review.hiddenReason}`)}
                            </span>
                        )}
                    </DialogTitle>
                    <DialogDescription>
                        {review ? formatDateTime(review.createdDate) : '…'}
                    </DialogDescription>
                </DialogHeader>

                {loading || !review ? (
                    <div className="space-y-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Skeleton key={i} className="h-6 w-full" />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 rounded-lg border p-3">
                            {review.productImage && (
                                <div className="shrink-0">
                                    <ClickableImage
                                        src={resolveImageSrc(review.productImage)}
                                        alt={review.productName}
                                        className="size-14 rounded-md object-cover"
                                    />
                                </div>
                            )}
                            <div className="min-w-0 space-y-1">
                                <p className="font-medium break-words">{review.productName}</p>
                                <RatingStars value={review.rating} />
                            </div>
                        </div>

                        <Section title={t('review.detail.content')}>
                            {review.content ? (
                                <p className="text-sm break-words whitespace-pre-wrap">
                                    {review.content}
                                </p>
                            ) : (
                                <p className="text-muted-foreground text-sm">
                                    {t('review.noContent')}
                                </p>
                            )}
                        </Section>

                        <Section title={t('review.detail.media', { total: media.length })}>
                            {media.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {media.map((src, index) => (
                                        <ClickableImage
                                            key={src}
                                            src={src}
                                            images={media}
                                            alt={t('review.detail.mediaAlt', { index: index + 1 })}
                                            title={review.productName}
                                            className="size-24 rounded-md border object-cover"
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-sm">
                                    {t('review.detail.noMedia')}
                                </p>
                            )}
                        </Section>

                        <Section title={t('review.detail.order')}>
                            <dl className="space-y-1.5 text-sm">
                                <Row label={t('review.detail.orderCode')}>
                                    <Link
                                        to={`/orders?open=${encodeURIComponent(review.orderId)}`}
                                        className="text-primary font-mono text-xs underline-offset-4 hover:underline">
                                        {review.orderCode}
                                    </Link>
                                </Row>
                                <Row label={t('review.detail.branch')}>
                                    {review.branchName || '—'}
                                </Row>
                            </dl>
                        </Section>

                        <Section title={t('review.detail.customer')}>
                            <div className="flex items-start gap-3">
                                {review.customerAvatar ? (
                                    <div className="shrink-0">
                                        <ClickableImage
                                            src={resolveImageSrc(review.customerAvatar)}
                                            alt={review.customerName}
                                            className="size-12 rounded-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <span
                                        aria-hidden
                                        className="bg-muted text-muted-foreground flex size-12 shrink-0 items-center justify-center rounded-full font-medium">
                                        {review.customerName.trim().charAt(0).toUpperCase()}
                                    </span>
                                )}
                                <dl className="min-w-0 flex-1 space-y-1.5 text-sm">
                                    <Row label={t('review.detail.fullName')}>
                                        {review.customerName}
                                    </Row>
                                    <Row label={t('review.detail.displayName')}>
                                        {review.showFullName
                                            ? t('review.detail.showFullName')
                                            : t('review.detail.anonymous')}
                                    </Row>
                                    {/* `null` = người xem không được biết (ADMIN) ⇒ ẩn hẳn dòng. */}
                                    {review.customerPhone && (
                                        <Row label={t('review.detail.phone')}>
                                            {review.customerPhone}
                                        </Row>
                                    )}
                                    {review.customerEmail && (
                                        <Row label={t('review.detail.email')}>
                                            {review.customerEmail}
                                        </Row>
                                    )}
                                </dl>
                            </div>
                        </Section>
                    </div>
                )}

                <DialogFooter>
                    {canModerate && review && !loading && (
                        <Button
                            variant="outline"
                            onClick={() => (hidden ? onShow(review) : onHide(review))}>
                            {hidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                            {hidden ? t('review.action.show') : t('review.action.hide')}
                        </Button>
                    )}
                    <Button onClick={() => onOpenChange(false)}>{t('common:action.close')}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-2">
            <h3 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {title}
            </h3>
            {children}
        </section>
    )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="flex items-start justify-between gap-3">
            <dt className="text-muted-foreground shrink-0">{label}</dt>
            <dd className="min-w-0 text-right break-words">{children}</dd>
        </div>
    )
}
