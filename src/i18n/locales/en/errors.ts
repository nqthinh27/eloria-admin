/** Bản EN của `vi/errors.ts` — hai file phải luôn có cùng bộ key. */
export default {
    error: {
        authenticate: 'Authentication failed. Please sign in again.',
        login: {
            fail: 'Incorrect login details or OTP',
        },
        // Phase 19c: changing Zalo — wrong password or OTP gives ONE generic message.
        account: {
            reauthFail: 'Incorrect password or OTP.',
        },
        password: {
            incorrect: 'Incorrect password.',
        },
        token: {
            invalid: 'Your session is invalid. Please sign in again.',
            forbidden: 'This account is not allowed to perform this action.',
        },
        forbidden: 'You do not have permission to access this feature.',
        activateCode: {
            invalid: 'The activation code is invalid or has expired.',
        },

        user: {
            notExisted: 'The account does not exist.',
            notAvailable: 'The account is unavailable.',
            inactive: 'The account has not been activated.',
            locked: 'The account has been locked.',
            cannotModifySelf: 'You cannot perform this action on your own account.',
            emptyTiktokId: 'No TikTok information available.',
            emptyYoutubeId: 'No YouTube information available.',
        },
        username: {
            existed: 'This username is already taken.',
            invalid: 'The username is invalid.',
        },
        email: {
            existed: 'This email is already in use.',
            notExisted: 'This email does not exist in the system.',
        },
        phone: {
            existed: 'This phone number is already in use.',
        },
        role: {
            notAllowed: 'You are not allowed to assign this role.',
        },
        staff: {
            referenced: 'This employee is referenced elsewhere and cannot be deleted.',
        },

        branch: {
            notExisted: 'The branch does not exist.',
            nameExisted: 'A branch with this name already exists.',
            required: 'Please select a branch.',
            inactive: 'This branch is inactive.',
            hasStaff: 'This branch still has employees and cannot be deleted.',
            hasActiveStaff: 'This branch still has active employees and cannot be deactivated.',
        },

        // Product domain (Phase 9) — keys taken from the backend source, not invented.
        systemConfig: {
            notExisted: 'Configuration key does not exist.',
            valueInvalid: 'Invalid configuration value.',
        },
        category: {
            notExisted: 'Category does not exist.',
            codeExisted: 'Category code already exists.',
            hasChildren: 'This category still has child categories and cannot be deleted.',
            parentInvalid:
                'Invalid parent category (it cannot be the category itself or one of its descendants).',
            defaultConflict: 'The default category was just changed by someone else. Please reload the list.',
        },
        brand: {
            notExisted: 'Brand does not exist.',
            codeExisted: 'Brand code already exists.',
            hasProducts: 'This brand still has products referencing it and cannot be deleted.',
        },
        // Content/CMS (Phase 15) — subKeys from `fe-handoff-phase15-admin.md`.
        post: {
            notExisted: 'Post does not exist.',
            slugExisted: 'This slug is already used by another post.',
            scheduleInvalid: 'The scheduled time must be in the future.',
            productInvalid: 'A related product is invalid (does not exist or is inactive).',
            statusTransitionInvalid: 'This status change is not allowed — a post needs content before publishing.',
        },
        banner: {
            notExisted: 'Banner does not exist.',
            periodInvalid: 'The effective start date must be before the end date.',
        },
        aboutPage: {
            imageSlotInvalid: 'Invalid image slot (1–5).',
            imageOrderInvalid: 'Invalid image order — please reload the page and try again.',
        },
        // Notifications / bell (Phase 18b)
        notification: {
            notExisted: 'This notification no longer exists.',
            cursorInvalid: 'Could not load the next page of notifications, please try again.',
        },
        color: {
            notExisted: 'Color does not exist.',
            codeExisted: 'Color code already exists.',
        },
        size: {
            notExisted: 'Size does not exist.',
            codeExisted: 'Size code already exists.',
        },
        product: {
            notExisted: 'Product does not exist.',
            codeExisted: 'Product code already exists.',
            colorImageInvalid:
                'Invalid color image (the color has no SKU or the image in that slot was removed). Please reload and choose again.',
        },
        sku: {
            notExisted: 'SKU does not exist.',
            notActive: 'This SKU is not available for sale.',
            codeTooLong: 'The generated SKU code exceeds 50 characters. Shorten the product/color/size codes.',
            noEan: 'This SKU has no valid barcode (EAN) to print.',
        },

        // Warehouse & stock domain (Phase 10) — keys taken from `Constants.SUBKEY`.
        warehouseLedger: {
            notExisted: 'Warehouse slip does not exist.',
            invalidStatus: 'This action is not allowed for the current slip status.',
            lineRequired: 'The slip must have at least one line.',
            transferBranchRequired: 'A transfer slip requires a destination branch.',
            transferSameBranch: 'Source and destination branches must be different.',
        },
        // Work shift domain (Phase 15).
        workShift: {
            alreadyOpen: 'You already have a pending or open shift. Handle it first.',
            notOpen: 'You have no open shift (a shift must be approved before selling).',
            notFound: 'Shift not found.',
            invalidStatus: 'This action is not valid for the current shift status.',
            branchForbidden: 'You do not have permission for this shift.',
        },
        // Returns / exchanges / refunds (Phase 13).
        return: {
            notExisted: 'Return request not found.',
            invalidStatus: 'This action is not allowed in the request\u2019s current status.',
            lineRequired: 'The request needs at least one line.',
            lineInvalid: 'A line is missing required data (SKU or settlement price).',
            orderNotReturnable: 'The original order is not completed yet, so it cannot be returned. Cancel the order instead.',
            orderLineNotFound: 'That line does not belong to the selected order.',
            quantityExceeded: 'Return quantity exceeds what was purchased (minus earlier returns).',
            exchangePriceDiff: 'The exchanged items differ in price — use the different-price exchange instead.',
            alreadyRefunded: 'This request has already been settled.',
            nothingToSettle: 'This request has no money to settle.',
            methodNotSupported: 'That method is not supported yet. Choose cash, card, QR or COD.',
            stockAlreadyReceived: 'Stock for this request has already been received.',
            conditionRequired: 'Every returned line needs a condition (resalable / defective).',
        },
        /** Product reviews — subKeys from the API contract (raised when a customer submits). */
        review: {
            notEligible: 'This order is not eligible for a review of this product.',
            alreadyReviewed: 'This product has already been reviewed for this order.',
            tooManyFiles: 'You can attach up to 5 photos or videos.',
            videoTooLong: 'Videos must be 10 seconds or shorter.',
            notExisted: 'This review does not exist.',
        },
        stock: {
            insufficient: 'Not enough available stock to issue/transfer.',
            countNoDiff: 'The stock count shows no difference from system stock.',
        },

        // Sales & orders domain (Phase 11) — keys taken from `docs/api/ban-hang-p6.md`.
        order: {
            notExisted: 'Order does not exist.',
            invalidStatus: 'This action is not valid for the current order status.',
            lineRequired: 'The order must have at least one line item.',
            notEditable: 'Orders can only be edited while still pending.',
            alreadyClosed: 'This order is already completed or cancelled.',
            /** Single-payment model (2026-08-15): a PAID order cannot be charged again. */
            alreadyPaid: 'This order has already been paid.',
            pointsNotEditable: 'Orders that used loyalty points cannot be edited — cancel and create a new one.',
            /**
             * ⚠️ The backend no longer emits this key as of 2026-08-15 (single-payment model —
             * the server always charges exactly `totalAmount`). Kept for old data/logs.
             */
            paymentExceedsTotal: 'The amount collected exceeds the outstanding balance.',
            branchRequired: 'Choose a fulfilment branch before confirming.',
            branchAlreadyAssigned:
                'This order already has a fulfilment branch — it cannot be changed when confirming.',
        },
        /** Loyalty points (backend Phase 16). */
        points: {
            customerRequired: 'Walk-in orders have no customer, so points cannot be redeemed.',
            notForOnline: 'Online orders redeem points at checkout — not when confirming payment.',
            insufficient: 'The points balance just changed and is no longer enough. Please try again.',
        },
        payment: {
            methodRequired: 'A payment method is required.',
        },
        /**
         * Two concurrent actions on the same order (e.g. pack vs cancel, or two payments).
         * The backend uses optimistic locking — the later action is rejected to avoid overwrites.
         */
        concurrentModification:
            'This order was just updated by someone else. Please reload and try again.',
        /** Preview giỏ/KM bắt buộc `channel` (backend 2026-09-25). */
        channelRequired: 'A sales channel (Online / POS / Other) is required.',

        // Bank accounts & VietQR — keys taken from backend `Constants.SUBKEY`.
        bankAccount: {
            notExisted: 'Bank account not found.',
            existed: 'This bank account (same BIN and account number) already exists.',
            inactive: 'The account is disabled and cannot be set as default.',
            noDefault: 'No default bank account is configured. Please contact a Super Admin.',
        },

        address: {
            provinceInvalid: 'Invalid province/city.',
            wardInvalid: 'Invalid ward.',
        },

        image: {
            notAvailable: 'The image does not exist or has already been removed.',
        },
        file: {
            /** HTTP 400 — videos (mp4/webm/mov) are only accepted for product · banner · category (2026-10-31). */
            typeNotAllowed:
                'File type not allowed: only jpg, jpeg, png, gif, webp images; product, banner and category also accept mp4, webm, mov videos (no SVG or renamed files).',
            /** HTTP 413/400 — backend limit: product/banner/category images/videos and post images 15MB per file, logo & avatar 2MB; 160MB per request. */
            tooLarge: 'The file exceeds the allowed size (brand logos and avatars max 2MB, other images/videos max 15MB).',
            imageTooManyPixels: 'The image dimensions are too large (max 50 megapixels, 16,000px per side).',
        },
        rateLimit: {
            exceeded: 'Too many requests. Please try again in a few minutes.',
        },

        input: {
            invalid: 'The submitted data is invalid.',
        },
        /** Backend rejects report ranges longer than MAX_*_BUCKETS (day 31 · month 24 · year 10). */
        report: {
            rangeTooLong: 'The report period is too long for the selected granularity. Please narrow the date range.',
        },
        /** Promotions (backend Phase 9). `invalidStatus` = illegal lifecycle transition. */
        promotion: {
            notExisted: 'Promotion not found.',
            codeExisted: 'This promotion code already exists.',
            codeInvalid: 'This discount code is invalid or does not apply to this order.',
            invalidValue: 'Invalid discount value. Percentage must be between 0 and 100; fixed amount must be greater than 0.',
            targetRequired: 'Please select a target for the chosen scope.',
            invalidDate: 'Invalid date range: the start date must be today or later, and the end date cannot be before the start date.',
            notEditable: 'A promotion can only be edited while it is in Draft status.',
            invalidStatus: 'This status transition is not allowed from the current status.',
            branchForbidden: 'You can only create or edit promotions for your own branch.',
        },
        validation: 'Invalid data. Please review the fields you entered.',
        dataIntegrity: {
            violation: 'This record is in use elsewhere and the action cannot be completed.',
        },
        concurrencyFailure: 'This record was just changed by someone else. Please reload and try again.',
        other: 'Something went wrong. Please try again.',
    },
}
