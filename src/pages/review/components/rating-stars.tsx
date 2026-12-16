import { useTranslation } from 'react-i18next'
import { Star } from 'lucide-react'

import { cn } from '@/lib/utils'

/** Năm ngôi sao, tô `value` ngôi đầu. */
export function RatingStars({ value, className }: { value: number; className?: string }) {
    const { t } = useTranslation('review')
    const label = t('review.ratingLabel', { rating: value })

    return (
        <span
            role="img"
            aria-label={label}
            title={label}
            className={cn('inline-flex items-center gap-0.5', className)}>
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    aria-hidden
                    className={cn(
                        'size-3.5',
                        star <= value ? 'fill-warning text-warning' : 'text-muted-foreground/40',
                    )}
                />
            ))}
        </span>
    )
}
