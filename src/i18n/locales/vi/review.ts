export default {
    review: {
        title: 'Bình luận',
        subtitle: 'Đánh giá sản phẩm của khách hàng',
        resultLabel: 'đánh giá',
        empty: 'Chưa có đánh giá nào',
        searchPlaceholder: 'Tìm sản phẩm, khách, mã đơn, nội dung…',
        allRatings: 'Tất cả số sao',
        ratingOption: '{{rating}} sao',
        ratingLabel: '{{rating}}/5 sao',
        allStatuses: 'Tất cả trạng thái',
        allBranches: 'Tất cả chi nhánh',
        fromDate: 'Từ',
        toDate: 'Đến',
        reversedRange: 'Ngày bắt đầu phải trước ngày kết thúc.',
        noContent: 'Không có lời bình',
        anonymousHint: 'Ẩn tên công khai',
        /** Khoá là `hiddenReason` của backend — lý do hệ thống tự ẩn. */
        hiddenReason: {
            CUSTOMER_RETURNED: 'Khách hàng hoàn đơn',
        },

        /** Khoá là `status` của backend. */
        status: {
            1: 'Đang hiện',
            0: 'Đã ẩn',
        },
        list: {
            column: {
                order: 'MÃ ĐƠN',
                product: 'SẢN PHẨM',
                createdDate: 'THỜI GIAN',
                customer: 'KHÁCH HÀNG',
                rating: 'SỐ SAO',
                content: 'NỘI DUNG',
                media: 'ẢNH / VIDEO',
                branch: 'CHI NHÁNH',
                status: 'TRẠNG THÁI',
                actions: 'THAO TÁC',
            },
        },
        detail: {
            title: 'Chi tiết đánh giá',
            content: 'Nội dung',
            media: 'Ảnh / video ({{total}})',
            mediaAlt: 'Ảnh hoặc video số {{index}} của đánh giá',
            noMedia: 'Khách không gửi ảnh hay video.',
            order: 'Đơn hàng liên kết',
            orderCode: 'Mã đơn',
            branch: 'Chi nhánh',
            customer: 'Khách hàng',
            fullName: 'Họ tên',
            displayName: 'Tên trên web',
            showFullName: 'Hiện tên đầy đủ',
            anonymous: 'Ẩn danh',
            phone: 'Số điện thoại',
            email: 'Email',
        },
        action: {
            hide: 'Ẩn đánh giá',
            show: 'Hiển thị lại',
        },
        hideDialog: {
            title: 'Ẩn đánh giá này?',
            body: 'Đánh giá của {{customer}} về “{{product}}” sẽ không còn hiện trên web. Bạn có thể hiển thị lại sau.',
        },
        toast: {
            hidden: 'Đã ẩn đánh giá',
            shown: 'Đã hiển thị lại đánh giá',
        },
    },
}
