---
title: "Các bài Blog"
weight: 3
chapter: false
draft: false
pre: "<b>3. </b>"
aliases: ["/3-blogs/"]
---

Phần này giới thiệu bài em đã chia sẻ trên AWS Study Group VN và nội dung em tổng hợp từ tài liệu tham khảo trong quá trình học AWS. Mỗi bài trình bày chủ đề, kiến thức chính, hình minh họa và nguồn. Blog 1 đã có bài đăng của em; Blog 2 và Blog 3 là các bài tổng hợp từ nguồn cộng đồng và tài liệu AWS, có ghi rõ tác giả tham khảo.

| Bài | Chủ đề | Link bài đăng hoặc nguồn | Ngày bài nguồn | Trạng thái |
|---|---|---|---|---|
| 1 | Phân biệt danh tính người thao tác và vai trò của ứng dụng trên AWS | [Bài đăng Facebook](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) | 29/11/2026 | Đã đăng |
| 2 | Xác thực và phân quyền ứng dụng với Amazon Cognito | [Bài tham khảo của Hoàng Hải Phạm](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427) | 02/11/2026 | Đã tổng hợp; chưa có link đăng riêng |
| 3 | So sánh Amazon RDS và Amazon DynamoDB | [Bài tham khảo của Hậu Trần](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/) | 28/10/2026 | Đã tổng hợp; chưa có link đăng riêng |

<!-- template-framework:start -->
### [Blog 1 — Ai đang truy cập AWS?](3.1-blog1/)

Bài viết phân biệt root user, IAM user và IAM role qua hai luồng người thao tác và Lambda truy cập S3. Nội dung giải thích trust policy, permissions policy, cách nhận diện caller bằng AWS CLI và hướng kiểm tra khi gặp AccessDenied.

### [Blog 2 — Xác thực và phân quyền với Amazon Cognito](3.2-blog2/)

Nội dung phân biệt User Pool, Identity Pool, token và AWS credential; trình bày luồng gọi API và truy cập S3 trực tiếp. Bài được tổng hợp có dẫn nguồn, đối chiếu tài liệu AWS và ghi rõ tác giả bài tham khảo.

### [Blog 3 — Amazon RDS và Amazon DynamoDB](3.3-blog3/)

Bài tổng hợp so sánh mô hình quan hệ với key-value/document, cách truy vấn, vận hành và chi phí. Các ví dụ về mượn sách và trạng thái phiên giúp giải thích cách lựa chọn từ nhu cầu đọc dữ liệu; nội dung có sơ đồ và nguồn AWS đối chiếu.
<!-- template-framework:end -->
