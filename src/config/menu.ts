import {
    ArrowLeftRight,
    Boxes,
    Building2,
    ClipboardList,
    Clock,
    GalleryHorizontal,
    Info,
    Landmark,
    LayoutGrid,
    LayoutDashboard,
    MessageSquare,
    Newspaper,
    Package,
    Percent,
    Settings,
    ShoppingCart,
    Store,
    Tags,
    UserRound,
    Users,
    type LucideIcon,
} from 'lucide-react'

import { ERole } from '@/types/common'

export type MenuItemType = {
    /** Khoá i18n trong namespace `menu`. */
    titleKey: string
    url: string
    icon: LucideIcon
    /** Bậc role tối thiểu để thấy mục này (CONVENTIONS mục 6.4). */
    minRole: ERole
}

export type MenuGroupType = {
    /** Khoá i18n của tiêu đề nhóm. */
    titleKey: string
    items: MenuItemType[]
}

/**
 * Menu chính — 4 nhóm đúng theo mockup, thêm nhóm Nội dung (CMS) ở cuối (`design/01`, `04`, `11`…).
 * Thứ tự nhóm và thứ tự mục trong nhóm phải giữ nguyên như thiết kế.
 *
 * `minRole` đặt theo tiền tố `[ROLE]` của API mà màn đó gọi (bảng tra ở CLAUDE.md).
 * Màn chưa có API thì tạm đặt theo mô tả vai trò trong bản thiết kế.
 */
export const mainMenu: MenuGroupType[] = [
    {
        titleKey: 'menu.group.overview',
        items: [
            {
                titleKey: 'menu.dashboard',
                url: '/',
                icon: LayoutDashboard,
                minRole: ERole.ADMIN,
            },
        ],
    },
    {
        titleKey: 'menu.group.sales',
        items: [
            { titleKey: 'menu.pos', url: '/pos', icon: Store, minRole: ERole.STAFF },
            { titleKey: 'menu.shifts', url: '/shifts', icon: Clock, minRole: ERole.STAFF },
            { titleKey: 'menu.orders', url: '/orders', icon: ShoppingCart, minRole: ERole.STAFF },
            {
                titleKey: 'menu.returns',
                url: '/returns',
                icon: ArrowLeftRight,
                minRole: ERole.STAFF,
            },
        ],
    },
    {
        titleKey: 'menu.group.system',
        items: [
            // `/staff`, `/branch`, `/audit-log` là `[ADMIN]`, nên STAFF không thấy các mục này.
            { titleKey: 'menu.staff', url: '/staff', icon: UserRound, minRole: ERole.ADMIN },
            { titleKey: 'menu.branch', url: '/branch', icon: Building2, minRole: ERole.ADMIN },
            {
                titleKey: 'menu.auditLog',
                url: '/audit-log',
                icon: ClipboardList,
                minRole: ERole.ADMIN,
            },
            { titleKey: 'menu.customers', url: '/customers', icon: Users, minRole: ERole.STAFF },
            // Ghi TK ngân hàng là `[SUPER_ADMIN]`; role khác chỉ đọc gián tiếp ở luồng thu QR.
            {
                titleKey: 'menu.bankAccounts',
                url: '/bank-accounts',
                icon: Landmark,
                minRole: ERole.SUPER_ADMIN,
            },
            // `GET/PUT /system-config` đều `[SUPER_ADMIN]` (đo thật 2026-10-11).
            {
                titleKey: 'menu.storeSettings',
                url: '/store-settings',
                icon: Settings,
                minRole: ERole.SUPER_ADMIN,
            },
        ],
    },
    {
        titleKey: 'menu.group.catalog',
        items: [
            {
                titleKey: 'menu.products',
                url: '/products',
                icon: Package,
                minRole: ERole.STAFF,
            },
            {
                titleKey: 'menu.categories',
                url: '/categories',
                icon: LayoutGrid,
                minRole: ERole.STAFF,
            },
            // Ghi thương hiệu là `[SUPER_ADMIN]`; role khác chỉ đọc gián tiếp ở dropdown form Sản phẩm.
            { titleKey: 'menu.brands', url: '/brands', icon: Tags, minRole: ERole.SUPER_ADMIN },
            { titleKey: 'menu.inventory', url: '/inventory', icon: Boxes, minRole: ERole.STAFF },
            {
                titleKey: 'menu.promotions',
                url: '/promotions',
                icon: Percent,
                minRole: ERole.ADMIN,
            },
        ],
    },
    {
        titleKey: 'menu.group.content',
        items: [
            // CMS (Phase 20): mọi endpoint `/post/*` · `/banner/*` đều `[SUPER_ADMIN]` kể cả đọc.
            { titleKey: 'menu.posts', url: '/posts', icon: Newspaper, minRole: ERole.SUPER_ADMIN },
            { titleKey: 'menu.banners', url: '/banners', icon: GalleryHorizontal, minRole: ERole.SUPER_ADMIN },
            // Trang "Về chúng tôi" (backend P15.2) — 1 bản ghi, sửa trực tiếp.
            { titleKey: 'menu.aboutPage', url: '/about-page', icon: Info, minRole: ERole.SUPER_ADMIN },
            // Đánh giá sản phẩm: đọc là `[ADMIN]` (chi nhánh mình), ẩn/hiện là `[SUPER_ADMIN]`.
            { titleKey: 'menu.reviews', url: '/reviews', icon: MessageSquare, minRole: ERole.ADMIN },
        ],
    },
]

/** Danh sách phẳng — dùng cho breadcrumb và router guard. */
export const allMenuItems: MenuItemType[] = mainMenu.flatMap((group) => group.items)
