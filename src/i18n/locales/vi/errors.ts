/**
 * Map `subKey` do backend trả về (dạng `a.b.c`) → thông báo hiển thị cho người dùng.
 *
 * Danh sách key trích trực tiếp từ source backend, không tự bịa.
 * Key không có ở đây ⇒ api-client tự fallback sang trường `message` của backend
 * (xem CONVENTIONS mục 3.2), nên thiếu key không làm vỡ màn hình.
 *
 * Thêm key mới phải thêm ở CẢ `vi` và `en`.
 */
export default {
    error: {
        // Xác thực / phiên đăng nhập
        authenticate: 'Xác thực thất bại. Vui lòng đăng nhập lại.',
        login: {
            fail: 'Thông tin đăng nhập hoặc OTP không chính xác',
        },
        password: {
            incorrect: 'Mật khẩu không đúng.',
        },
        // Phase 19c: đổi Zalo — sai mật khẩu hoặc OTP đều chỉ báo MỘT câu chung.
        account: {
            reauthFail: 'Mật khẩu hoặc OTP không chính xác.',
        },
        token: {
            invalid: 'Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.',
            forbidden: 'Tài khoản không có quyền thực hiện thao tác này.',
        },
        forbidden: 'Bạn không có quyền truy cập chức năng này.',
        activateCode: {
            invalid: 'Mã kích hoạt không hợp lệ hoặc đã hết hạn.',
        },

        /*
         * Tài khoản người dùng.
         *
         * ⚠️ `notExisted` / `notAvailable` (và `email.notExisted` bên dưới) **không còn phát ra ở
         * luồng đăng nhập** từ 2026-10-01 — backend gộp mọi lý do login sai về `error.login.fail`
         * để chống dò tài khoản. Chúng chỉ còn nổ ở chỗ khác (vd tạo nhân viên trùng email), nên
         * **đừng** rẽ nhánh thông báo đăng nhập theo các key này.
         */
        user: {
            notExisted: 'Tài khoản không tồn tại.',
            notAvailable: 'Tài khoản không khả dụng.',
            inactive: 'Tài khoản chưa được kích hoạt.',
            locked: 'Tài khoản đã bị khoá.',
            cannotModifySelf: 'Không thể thao tác trên chính tài khoản của bạn.',
            emptyTiktokId: 'Chưa có thông tin TikTok.',
            emptyYoutubeId: 'Chưa có thông tin YouTube.',
        },
        username: {
            existed: 'Tên đăng nhập đã tồn tại.',
            invalid: 'Tên đăng nhập không hợp lệ.',
        },
        email: {
            existed: 'Email đã được sử dụng.',
            notExisted: 'Email không tồn tại trong hệ thống.',
        },
        phone: {
            existed: 'Số điện thoại đã được sử dụng.',
        },
        role: {
            notAllowed: 'Bạn không được phép gán vai trò này.',
        },
        staff: {
            referenced: 'Nhân viên đang được tham chiếu, không thể xoá.',
        },

        // Chi nhánh
        branch: {
            notExisted: 'Chi nhánh không tồn tại.',
            nameExisted: 'Tên chi nhánh đã tồn tại.',
            required: 'Vui lòng chọn chi nhánh.',
            inactive: 'Chi nhánh đang ngừng hoạt động.',
            hasStaff: 'Chi nhánh vẫn còn nhân viên, không thể xoá.',
            hasActiveStaff: 'Chi nhánh vẫn còn nhân viên đang hoạt động, không thể ngừng hoạt động.',
        },

        // Domain sản phẩm (Phase 9) — key trích từ source backend, không tự bịa.
        systemConfig: {
            notExisted: 'Mục cấu hình không tồn tại.',
            valueInvalid: 'Giá trị cấu hình không hợp lệ.',
        },
        category: {
            notExisted: 'Danh mục không tồn tại.',
            codeExisted: 'Mã danh mục đã tồn tại.',
            hasChildren: 'Danh mục vẫn còn danh mục con, không thể xoá.',
            parentInvalid: 'Danh mục cha không hợp lệ (không được chọn chính nó hoặc danh mục con của nó).',
            defaultConflict: 'Danh mục mặc định vừa được người khác thay đổi. Vui lòng tải lại danh sách.',
        },
        brand: {
            notExisted: 'Thương hiệu không tồn tại.',
            codeExisted: 'Mã thương hiệu đã tồn tại.',
            hasProducts: 'Thương hiệu vẫn còn sản phẩm tham chiếu, không thể xoá.',
        },
        // Content/CMS (Phase 15) — subKey trích từ `fe-handoff-phase15-admin.md`.
        post: {
            notExisted: 'Bài viết không tồn tại.',
            slugExisted: 'Slug đã được bài viết khác sử dụng.',
            scheduleInvalid: 'Thời điểm hẹn giờ phải ở tương lai.',
            productInvalid: 'Có sản phẩm liên quan không hợp lệ (không tồn tại hoặc đã ngừng hoạt động).',
            statusTransitionInvalid: 'Không thể chuyển trạng thái này — bài cần có nội dung trước khi đăng.',
        },
        banner: {
            notExisted: 'Banner không tồn tại.',
            periodInvalid: 'Ngày bắt đầu hiệu lực phải trước ngày kết thúc.',
        },
        // Trang Về chúng tôi (backend P15.2)
        aboutPage: {
            imageSlotInvalid: 'Vị trí ảnh không hợp lệ (1–5).',
            imageOrderInvalid: 'Thứ tự ảnh không hợp lệ — hãy tải lại trang rồi thử lại.',
        },
        // Thông báo / quả chuông (Phase 18b)
        notification: {
            notExisted: 'Thông báo này không còn nữa.',
            cursorInvalid: 'Không tải được trang thông báo tiếp theo, vui lòng thử lại.',
        },
        color: {
            notExisted: 'Màu không tồn tại.',
            codeExisted: 'Mã màu đã tồn tại.',
        },
        size: {
            notExisted: 'Size không tồn tại.',
            codeExisted: 'Mã size đã tồn tại.',
        },
        product: {
            notExisted: 'Sản phẩm không tồn tại.',
            codeExisted: 'Mã sản phẩm đã tồn tại.',
            colorImageInvalid:
                'Ảnh đại diện theo màu không hợp lệ (màu không còn SKU hoặc ảnh ở slot đó đã bị xoá). Vui lòng tải lại và chọn lại.',
        },
        sku: {
            notExisted: 'SKU không tồn tại.',
            notActive: 'SKU không ở trạng thái được phép bán.',
            codeTooLong: 'Mã SKU sinh ra vượt quá 50 ký tự. Hãy rút gọn mã sản phẩm/màu/size.',
            noEan: 'SKU chưa có mã vạch (EAN) hợp lệ để in tem.',
        },

        // Domain kho & tồn kho (Phase 10) — key trích từ `Constants.SUBKEY`, không tự bịa.
        warehouseLedger: {
            notExisted: 'Phiếu kho không tồn tại.',
            invalidStatus: 'Thao tác không hợp lệ với trạng thái phiếu hiện tại.',
            lineRequired: 'Phiếu phải có ít nhất 1 dòng hàng.',
            transferBranchRequired: 'Phiếu chuyển kho cần chọn chi nhánh đích.',
            transferSameBranch: 'Chi nhánh nguồn và chi nhánh đích không được trùng nhau.',
        },
        // Domain ca làm việc (Phase 15) — key trích từ `docs/api/ca-lam-viec-p10.md`.
        workShift: {
            alreadyOpen: 'Bạn đang có ca chờ duyệt hoặc đang mở. Hãy xử lý ca đó trước.',
            /** Gồm cả ca đã gửi yêu cầu nhưng **chưa được duyệt**. */
            notOpen: 'Bạn chưa có ca làm việc đang mở (ca phải được duyệt mới bán được).',
            notFound: 'Ca làm việc không tồn tại.',
            invalidStatus: 'Thao tác không hợp lệ với trạng thái ca hiện tại.',
            branchForbidden: 'Bạn không có quyền với ca này.',
        },
        // Domain đổi / trả / hoàn tiền (Phase 13) — key trích từ `docs/api/doi-tra-p11.md`,
        // đã kiểm chứng phát sinh thật 2026-09-12.
        return: {
            notExisted: 'Phiếu đổi/trả không tồn tại.',
            invalidStatus: 'Thao tác không hợp lệ với trạng thái phiếu hiện tại.',
            lineRequired: 'Phiếu phải có ít nhất 1 dòng hàng.',
            lineInvalid: 'Dòng hàng thiếu thông tin bắt buộc (mã SKU hoặc giá quyết toán).',
            orderNotReturnable: 'Đơn gốc chưa hoàn tất nên không trả hàng được. Đơn chưa xong thì huỷ đơn.',
            orderLineNotFound: 'Dòng hàng không thuộc đơn gốc đã chọn.',
            quantityExceeded: 'Số lượng trả vượt quá số đã mua (đã trừ số đã trả ở các phiếu trước).',
            exchangePriceDiff: 'Hàng đổi lệch giá so với hàng trả — hãy dùng chế độ đổi khác giá.',
            alreadyRefunded: 'Phiếu này đã được quyết toán tiền.',
            nothingToSettle: 'Phiếu không phát sinh tiền nên không cần quyết toán.',
            methodNotSupported: 'Hình thức này chưa được hỗ trợ. Hãy chọn tiền mặt, thẻ, QR hoặc COD.',
            stockAlreadyReceived: 'Phiếu này đã nhận hàng vào kho.',
            conditionRequired: 'Phải chọn tình trạng (bán lại / hàng lỗi) cho mọi dòng hàng trả.',
        },
        /** Đánh giá sản phẩm — subKey theo hợp đồng (phát ra ở luồng gửi đánh giá phía khách). */
        review: {
            notEligible: 'Đơn hàng chưa đủ điều kiện để đánh giá sản phẩm này.',
            alreadyReviewed: 'Sản phẩm này đã được đánh giá trong đơn.',
            tooManyFiles: 'Chỉ được đính kèm tối đa 5 ảnh hoặc video.',
            videoTooLong: 'Video không được dài quá 10 giây.',
            notExisted: 'Đánh giá không tồn tại.',
        },
        stock: {
            insufficient: 'Không đủ tồn khả dụng để xuất/chuyển.',
            countNoDiff: 'Kiểm kê không có chênh lệch nào so với tồn hệ thống.',
        },

        // Domain bán hàng & đơn hàng (Phase 11) — key trích từ `docs/api/ban-hang-p6.md`.
        order: {
            notExisted: 'Đơn hàng không tồn tại.',
            invalidStatus: 'Thao tác không hợp lệ với trạng thái đơn hiện tại.',
            lineRequired: 'Đơn hàng phải có ít nhất 1 dòng hàng.',
            notEditable: 'Chỉ sửa được đơn khi còn ở trạng thái Chờ xác nhận.',
            alreadyClosed: 'Đơn đã hoàn tất hoặc đã huỷ, không thao tác được nữa.',
            /** Mô hình thu-1-lần (2026-08-15): đơn đã `PAID` thì không thu lại được. */
            alreadyPaid: 'Đơn đã thanh toán.',
            pointsNotEditable: 'Đơn đã dùng điểm thưởng không sửa được — hãy huỷ rồi tạo đơn mới.',
            /**
             * ⚠️ **Backend KHÔNG còn phát ra key này** từ 2026-08-15 (mô hình thu 1 lần, backend tự
             * lấy đúng `totalAmount` nên không thể thu vượt). Giữ lại phòng dữ liệu/log cũ.
             */
            paymentExceedsTotal: 'Số tiền thu vượt quá phần còn phải thu.',
            /** S36 (2026-10-15): đơn online chưa gán chi nhánh phải chọn chi nhánh khi duyệt. */
            branchRequired: 'Chọn chi nhánh xuất hàng trước khi duyệt.',
            branchAlreadyAssigned: 'Đơn đã có chi nhánh xuất hàng — không đổi được khi duyệt.',
        },
        /** Điểm thưởng (backend Phase 16). */
        points: {
            customerRequired: 'Đơn vãng lai chưa gắn khách nên không dùng được điểm thưởng.',
            notForOnline: 'Đơn online do khách tự dùng điểm lúc thanh toán — không trừ điểm ở bước thu tiền.',
            insufficient: 'Số dư điểm vừa thay đổi, không đủ để trừ. Vui lòng thử lại.',
        },
        /** S35 (2026-10-15): đơn POS/OTHER bắt buộc gửi `method`; đơn ONLINE bỏ qua. */
        payment: {
            methodRequired: 'Phải chọn hình thức thanh toán.',
        },
        /**
         * 2 thao tác đồng thời trên cùng một đơn (vd vừa đóng gói vừa huỷ, hoặc thu tiền 2 lần).
         * Backend dùng optimistic lock — thao tác sau bị từ chối để không ghi đè lên nhau.
         */
        concurrentModification:
            'Đơn vừa được người khác cập nhật. Vui lòng tải lại và thử lại.',
        /** Preview giỏ/KM bắt buộc `channel` (backend 2026-09-25). */
        channelRequired: 'Phải chọn kênh bán (Online / Tại quầy / Khác).',

        // Tài khoản ngân hàng & VietQR — key trích từ `Constants.SUBKEY` backend.
        bankAccount: {
            notExisted: 'Tài khoản ngân hàng không tồn tại.',
            existed: 'Tài khoản ngân hàng này (cùng mã BIN và số tài khoản) đã tồn tại.',
            inactive: 'Tài khoản đã tắt, không thể đặt làm mặc định.',
            noDefault: 'Chưa cấu hình tài khoản ngân hàng mặc định. Vui lòng liên hệ Super Admin.',
        },

        // Địa chỉ hành chính
        address: {
            provinceInvalid: 'Tỉnh/Thành không hợp lệ.',
            wardInvalid: 'Phường/Xã không hợp lệ.',
        },

        // Ảnh
        image: {
            notAvailable: 'Ảnh không tồn tại hoặc đã được gỡ trước đó.',
        },
        file: {
            /** HTTP 400 — video (mp4/webm/mov) chỉ nhận ở ảnh sản phẩm · banner · danh mục (2026-10-31). */
            typeNotAllowed:
                'Định dạng file không được phép: chỉ nhận ảnh jpg, jpeg, png, gif, webp; riêng sản phẩm, banner, danh mục nhận thêm video mp4, webm, mov (không nhận SVG hay file đổi đuôi).',
            /** HTTP 413/400 — trần backend: ảnh/video sản phẩm/banner/danh mục, ảnh bài viết 15MB/file, logo & avatar 2MB/file; 160MB/request. */
            tooLarge: 'File vượt quá dung lượng cho phép (logo thương hiệu và ảnh đại diện tối đa 2MB, các ảnh/video khác tối đa 15MB).',
            imageTooManyPixels: 'Ảnh có kích thước quá lớn (tối đa 50 megapixel, mỗi cạnh 16.000px).',
        },
        rateLimit: {
            exceeded: 'Thao tác quá nhanh, vui lòng thử lại sau ít phút.',
        },

        // Dữ liệu đầu vào / hệ thống
        input: {
            invalid: 'Dữ liệu nhập vào không hợp lệ.',
        },
        /**
         * Backend chặn kỳ báo cáo quá dài (`MAX_*_BUCKETS`: ngày 31 · tháng 24 · năm 10).
         * FE đã tự chặn trước khi gọi (30/24/10) nên key này chỉ nổ khi **lệch múi giờ**
         * làm thừa 1 ô — xem PLAN mục BE12.
         */
        report: {
            rangeTooLong: 'Kỳ báo cáo quá dài so với đơn vị thống kê đang chọn. Vui lòng thu hẹp khoảng thời gian.',
        },
        /**
         * Khuyến mại (backend Phase 9). Lưu ý `invalidStatus` là chuyển **vòng đời KM**
         * không hợp lệ (`DRAFT→PAUSED`…), không phải `status` 0/1 của bản ghi.
         */
        promotion: {
            notExisted: 'Không tìm thấy chương trình khuyến mại.',
            codeExisted: 'Mã khuyến mại này đã tồn tại.',
            codeInvalid: 'Mã giảm giá không hợp lệ hoặc không áp dụng được cho đơn này.',
            invalidValue: 'Mức giảm không hợp lệ. Giảm theo % phải trong khoảng 0–100, giảm tiền phải lớn hơn 0.',
            targetRequired: 'Vui lòng chọn đối tượng áp dụng cho phạm vi đã chọn.',
            invalidDate: 'Khoảng thời gian không hợp lệ: ngày bắt đầu phải từ hôm nay, ngày kết thúc không được trước ngày bắt đầu.',
            notEditable: 'Chỉ sửa được chương trình khi còn ở trạng thái Nháp.',
            invalidStatus: 'Không thể chuyển sang trạng thái này từ trạng thái hiện tại.',
            branchForbidden: 'Bạn chỉ được tạo/sửa khuyến mại cho chi nhánh của mình.',
        },
        validation: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại các trường đã nhập.',
        dataIntegrity: {
            violation: 'Dữ liệu đang được sử dụng ở nơi khác, không thể thực hiện thao tác.',
        },
        /**
         * ⚠️ Key **do FE tự đặt**, backend KHÔNG phát ra key này (đã đối chiếu `Constants.SUBKEY`
         * 2026-08-14). Backend dùng `error.concurrentModification` (xem nhóm đơn hàng ở trên).
         * Giữ lại làm fallback chung cho lỗi 409 không rõ nguồn.
         */
        concurrencyFailure: 'Dữ liệu vừa được người khác thay đổi. Vui lòng tải lại và thử lại.',
        other: 'Đã có lỗi xảy ra. Vui lòng thử lại.',
    },
}
