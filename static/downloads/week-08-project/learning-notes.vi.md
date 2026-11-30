# Week 8 — Học qua phần việc FLASHRUSH

## Lambda
Ôn handler, event và response qua phần backend. Template khai báo app.api và app.worker. Hàm route trong backend/app.py lấy method từ requestContext.http.method và đường dẫn từ rawPath; response có statusCode. Qua đó nối kiến thức HTTP/API của các tuần trước với cách tổ chức backend hiện có.

## API Gateway
Template dùng HTTP API. Đối chiếu route, Lambda integration và CorsConfiguration giúp xác định các vị trí phải làm việc khi kết nối frontend với backend. Học về CORS đi kèm việc phân biệt lỗi trình duyệt chặn gọi khác origin với lỗi do xử lý backend.

## S3
Ôn bucket, object, key và quyền truy cập. Đối chiếu script build trong frontend/package.json và khai báo bucket trong template để phân biệt mã nguồn React với tài nguyên sau build cần phân phối.

## Áp dụng và việc cần tiếp tục
Phần việc được phân công: Lambda, API Gateway, S3. Bước hiện tại là đọc mã nguồn, ghi chú luồng xử lý và xác định điểm tích hợp. Cần tiếp tục chọn chức năng Lambda được giao, thống nhất request/response với frontend và chuẩn bị tài nguyên tĩnh. Chưa sửa code, chạy build hoặc triển khai dự án trong lần cập nhật này.

Nguồn học:
- https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html
- https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html

Thời điểm rà nguồn thực tế được giữ trong source-review.json; không suy ra ngày hoàn thành từ lịch tuần.
