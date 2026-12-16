export default {
    review: {
        title: 'Reviews',
        subtitle: 'Product reviews from customers',
        resultLabel: 'reviews',
        empty: 'No reviews yet',
        searchPlaceholder: 'Search product, customer, order code, content…',
        allRatings: 'All ratings',
        ratingOption: '{{rating}} stars',
        ratingLabel: '{{rating}}/5 stars',
        allStatuses: 'All statuses',
        allBranches: 'All branches',
        fromDate: 'From',
        toDate: 'To',
        reversedRange: 'The start date must be before the end date.',
        noContent: 'No comment',
        anonymousHint: 'Name hidden publicly',
        /** Khoá là `hiddenReason` của backend — lý do hệ thống tự ẩn. */
        hiddenReason: {
            CUSTOMER_RETURNED: 'Customer returned the item',
        },

        /** Keys are the backend `status` values. */
        status: {
            1: 'Visible',
            0: 'Hidden',
        },
        list: {
            column: {
                order: 'ORDER CODE',
                product: 'PRODUCT',
                createdDate: 'TIME',
                customer: 'CUSTOMER',
                rating: 'RATING',
                content: 'CONTENT',
                media: 'PHOTOS / VIDEOS',
                branch: 'BRANCH',
                status: 'STATUS',
                actions: 'ACTIONS',
            },
        },
        detail: {
            title: 'Review details',
            content: 'Content',
            media: 'Photos / videos ({{total}})',
            mediaAlt: 'Review photo or video {{index}}',
            noMedia: 'The customer did not attach any photos or videos.',
            order: 'Linked order',
            orderCode: 'Order code',
            branch: 'Branch',
            customer: 'Customer',
            fullName: 'Full name',
            displayName: 'Name on website',
            showFullName: 'Full name shown',
            anonymous: 'Anonymous',
            phone: 'Phone number',
            email: 'Email',
        },
        action: {
            hide: 'Hide review',
            show: 'Show again',
        },
        hideDialog: {
            title: 'Hide this review?',
            body: 'The review by {{customer}} on “{{product}}” will no longer appear on the website. You can show it again later.',
        },
        toast: {
            hidden: 'Review hidden',
            shown: 'Review shown again',
        },
    },
}
