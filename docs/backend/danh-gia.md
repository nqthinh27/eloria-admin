# Đánh giá sản phẩm — màn "Bình luận" (`/reviews`)

> Nguồn: `35.1.eloria-backend/docs/api/fe-handoff-danh-gia.md` mục 2 và 4 · đo thật 2026-12-13 và 2026-12-14.

| Endpoint | Quyền | Ghi chú |
|---|---|---|
| `POST /review/search` | `[ADMIN]` | Filter `keyword, rating, status, branchId, productId, fromDate, toDate`. ADMIN bị ép về chi nhánh mình. Sort chỉ `createdDate`, `rating` |
| `GET /review/{id}` | `[ADMIN]` | Cùng shape một dòng của search; chi nhánh khác ⇒ 403 |
| `POST /review/update-status` | `[SUPER_ADMIN]` | `{id, status}`: 1 = hiện, 0 = ẩn. Không có xoá |

- `customerPhone`, `customerEmail` = `null` khi người xem là ADMIN.
- `hiddenReason`: `CUSTOMER_RETURNED` = hệ thống tự ẩn vì khách đã trả hết sản phẩm ("Khách hàng hoàn đơn"); `null` = đang hiện hoặc ẩn tay.
- `showFullName = false` ⇒ ngoài web tên bị che; admin vẫn thấy tên đầy đủ.
- Chuông `REVIEW_CREATED`, `refType = REVIEW` ⇒ `/reviews?open={refId}`; người nhận: SUPER_ADMIN + ADMIN chi nhánh của đơn.
