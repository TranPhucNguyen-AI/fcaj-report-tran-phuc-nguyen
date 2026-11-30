---
title: "Worklog Tuần 4"
date: 2026-10-12
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
aliases: ["/vi/1-worklog/week-04/", "/vi/1-worklog/1.10-week10/s3-practice/", "/vi/1-worklog/week-10/s3-practice/"]
---

Thời gian: 12/10/2026 đến 18/10/2026.

### Mục tiêu tuần 4:

- Phân biệt bucket, object, key và prefix trong Amazon S3.
- Đối chiếu vòng đời file trên S3: upload, download, kiểm tra nội dung và dọn tài nguyên.
- Hiểu private access, Block Public Access và mã hóa SSE-S3; chuẩn bị nền tảng lưu tài nguyên web cho các tuần sau.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu bucket, object, key, prefix, Region và metadata. | 12/10/2026 | Chưa ghi nhận | [Khái niệm S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| 3 | Kiểm tra điều kiện ưu đãi; tạo bucket riêng tư, Block Public Access và Object Ownership. | 13/10/2026 | 13/10/2026 | [Bảo mật S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html) |
| 4 | Lên văn phòng và thực hành upload/download file mẫu; kiểm tra nội dung và SHA-256 trước, sau tải về. | 14/10/2026 | 14/10/2026 | [Toàn vẹn file](https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html) |
| 5 | Kiểm tra đọc có xác thực, GET không xác thực và trạng thái SSE-S3. | 15/10/2026 | Chưa ghi nhận | [Mã hóa SSE-S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html) |
| 6 | Xóa object rồi xóa bucket; kiểm tra danh sách bucket sau cleanup và lưu ý chi phí. | 16/10/2026 | 16/10/2026 | [Vòng đời S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| 7 và CN | Thử key/prefix và URL encoding trên máy; kiểm tra bản sao thay đổi, tổng hợp sơ đồ và Worklog. | 17/10/2026 | 17/10/2026 | [Object key](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html) |


### Kết quả đạt được tuần 4:

Em dùng bài S3 để hệ thống lại vòng đời của một file: chuẩn bị, upload, download, kiểm tra rồi dọn tài nguyên. Kết quả được đối chiếu bằng nội dung file, SHA-256, trạng thái quyền truy cập và thông tin cleanup.

<!-- aws-real-images:start -->
#### Thao tác trên AWS: Upload object vào S3 thật

Tạo bucket riêng cho bài bổ sung và upload hello-aws.txt, kích thước 75 byte. Object dùng SSE-S3; bucket bật cả bốn tùy chọn Block Public Access và có policy từ chối HTTP không mã hóa. Console hiển thị tên object, thời gian upload và storage class Standard. Bucket và object đã được dọn sau khi chụp ảnh.

![Object hello-aws.txt xuất hiện trong bucket S3 của bài thực hành.](/images/aws-real-practice-2026-11-29/week04-s3-object.png)

Object hello-aws.txt xuất hiện trong bucket S3 của bài thực hành.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả. 
<!-- aws-real-images:end -->

#### 1. Kiến thức và môi trường thực hành

Bucket là nơi chứa object. Object gồm dữ liệu và metadata; key xác định object trong bucket, có phân biệt chữ hoa/chữ thường. Prefix là phần đầu của key để nhóm các object, không phải thư mục vật lý như trên ổ đĩa.

Bài dùng bucket tạm ở Region us-east-1, file hello-s3.txt dài 124 byte. Bucket giữ Block Public Access, Object Ownership là Bucket owner enforced, ACL tắt và object dùng SSE-S3.

![Minh họa bucket, object và prefix](/images/week-04-concepts/bucket-object.vi.svg)

Nguồn: [S3 Getting Started](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html), [Object key](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html).

#### 2. Các bước thực hành S3

| Bước | Công việc đã thực hiện | Kết quả |
| --- | --- | --- |
| 1 | Kiểm tra ưu đãi trước khi tạo tài nguyên | Có credit đang hiệu lực và áp dụng cho S3 tại thời điểm làm bài. |
| 2 | Tạo bucket tạm riêng tư tại us-east-1 | Giữ Block Public Access và ACL disabled. |
| 3 | Upload hello-s3.txt | Một file 124 byte thành công, không có file thất bại. |
| 4 | Download qua Console đã đăng nhập | File tải về có đủ 124 byte. |
| 5 | Đối chiếu bản gốc và bản tải về | Từng byte và SHA-256 khớp nhau. |
| 6 | Gửi GET không có AWS credential khi object còn tồn tại | HTTP 403 AccessDenied, đúng mục đích kiểm tra đọc riêng tư. |
| 7 | Xem Properties và Permissions | Xác nhận SSE-S3 và Block Public Access bật. |
| 8 | Xóa object, rồi xóa bucket | Cleanup thành công. |

![Kết quả upload file mẫu lên S3](/images/labs/2026-11-27-s3/01-upload-success.png)

![ảnh SSE-S3](/images/labs/2026-11-27-s3/02-object-encryption.png)

![ảnh Block Public Access](/images/labs/2026-11-27-s3/03-block-public-access.png)

![ảnh xóa bucket](/images/labs/2026-11-27-s3/04-cleanup-success.png)

#### 3. Kiểm tra file và cách đặt key

Kiểm tra lại hai file thực tế còn lưu: bản gốc và bản download đều 124 byte, khớp nội dung và SHA-256 đã ghi nhận. Một bản sao cố ý sửa trên máy được phát hiện có hash khác; bản sao đó không được upload.

![Đối chiếu tính toàn vẹn sau download](/images/week-04-concepts/integrity-check.vi.svg)

Bài bổ sung trên máy thử prefix và URL encoding cho ba key. Ví dụ images/sale banner.png được mã hóa thành images/sale%20banner.png rồi giải mã chính xác. Tổng cộng 10 kiểm tra file, hash và key đều đạt; các key minh họa chưa được upload lên S3.

#### 4. Cleanup và lưu ý chi phí

Kiểm tra lại Console sau cleanup hiển thị General purpose buckets (0), No buckets và All AWS Regions. Quan sát này chỉ áp dụng cho danh sách general purpose bucket, không phải toàn bộ các loại tài nguyên AWS.

![Danh sách general purpose bucket sau cleanup](/images/week-04-practice/cleanup-recheck.png)

Credit đã được kiểm tra trước buổi lab. Chưa có hóa đơn quyết toán riêng cho buổi này, nên chưa ghi chi phí thực tế bằng 0. Lần đối chiếu file và tổng hợp báo cáo không tạo bucket mới hoặc chạy lại upload/download.

Tham khảo [giá S3](https://aws.amazon.com/s3/pricing/) trước khi tạo tài nguyên tiếp theo.

#### 5. Kiến thức rút ra

Truy cập riêng tư và mã hóa có mục đích khác nhau: SSE-S3 bảo vệ dữ liệu khi lưu, không tự cấp quyền đọc. GET 403 trong bài là kết quả mong đợi cho truy cập không xác thực. Sau download cần đối chiếu nội dung; sau bài cần xóa tài nguyên tạm và xác nhận cleanup.

Week 4 tập trung vào object storage, quyền truy cập, tính toàn vẹn file và cleanup. Website hosting và CloudFront được tìm hiểu ở phần tiếp theo.

Để chạy lại phần kiểm tra file trên máy: python tools/check-week4-s3-evidence.py --operator student.
