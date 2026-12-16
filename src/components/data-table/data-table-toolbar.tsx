import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'
import { SEARCH_DEBOUNCE_MS } from '@/lib/search'
import { Input } from '@/components/ui/input'

/**
 * Hàng search + filter + điều khiển bảng phía trên bảng (theo `04-don-hang`, `07-nhan-vien`):
 * ô tìm kiếm và các control filter (Select trạng thái/vai trò…) bên trái, cụm **Tải lại +
 * Hiển thị cột** cùng hàng ngang bên phải. Không hiển thị tổng số bản ghi ở đây — con số đó đã có
 * trong phần phân trang của `DataTable` (rule chốt cùng user 2026-08-09).
 *
 * ⚠️ **Đổi bố cục 2026-08-28** (user chốt): nút **tác động dữ liệu** (Thêm · Xuất · Nhập…) **không
 * còn đặt ở đây** — chúng chuyển lên `PageHeader`, cùng hàng tiêu đề màn. Hàng này chỉ còn thứ
 * *định hình cái bảng đang xem*: search, filter, tải lại, ẩn/hiện cột.
 * Slot `actions` giữ lại cho vài nút thật sự thuộc về hàng lọc (ví dụ "Xoá bộ lọc"), **không**
 * dùng cho nút ghi dữ liệu.
 */
export function DataTableToolbar({
    searchValue,
    onSearchChange,
    searchPlaceholder,
    filters,
    tableControls,
    actions,
    className,
}: {
    searchValue: string
    onSearchChange: (value: string) => void
    searchPlaceholder?: string
    filters?: ReactNode
    /** Cụm Tải lại + Hiển thị cột — truyền `<DataTableControls …/>` vào đây. */
    tableControls?: ReactNode
    /** Nút phụ thuộc về hàng lọc. **Không** đặt nút ghi dữ liệu ở đây (xem ghi chú trên). */
    actions?: ReactNode
    className?: string
}) {
    const { t } = useTranslation('common')

    /*
     * Ô nhập giữ giá trị **cục bộ** để gõ mượt; chỉ báo ra ngoài (⇒ gọi API) sau khi người dùng
     * ngừng gõ `SEARCH_DEBOUNCE_MS`, hoặc ngay khi nhấn Enter. Màn cha đổi `searchValue` từ bên
     * ngoài (vd. nút "Xoá bộ lọc") thì ô nhập đồng bộ theo.
     */
    const [draft, setDraft] = useState(searchValue)
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    const emitted = useRef(searchValue)
    const onChangeRef = useRef(onSearchChange)
    useEffect(() => {
        onChangeRef.current = onSearchChange
    })

    useEffect(() => {
        if (searchValue !== emitted.current) {
            emitted.current = searchValue
            clearTimeout(timer.current)
            setDraft(searchValue)
        }
    }, [searchValue])

    useEffect(() => () => clearTimeout(timer.current), [])

    const flush = (value: string) => {
        clearTimeout(timer.current)
        if (value === emitted.current) return
        emitted.current = value
        onChangeRef.current(value)
    }

    return (
        <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between', className)}>
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative w-full sm:max-w-xs">
                    <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                    <Input
                        value={draft}
                        onChange={(e) => {
                            const value = e.target.value
                            setDraft(value)
                            clearTimeout(timer.current)
                            timer.current = setTimeout(() => flush(value), SEARCH_DEBOUNCE_MS)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') flush(draft)
                        }}
                        placeholder={searchPlaceholder ?? t('dataTable.searchPlaceholder')}
                        aria-label={searchPlaceholder ?? t('dataTable.searchPlaceholder')}
                        className="pl-9"
                    />
                </div>
                {filters}
            </div>
            {(tableControls || actions) && (
                <div className="flex shrink-0 items-center gap-2">
                    {actions}
                    {tableControls}
                </div>
            )}
        </div>
    )
}
