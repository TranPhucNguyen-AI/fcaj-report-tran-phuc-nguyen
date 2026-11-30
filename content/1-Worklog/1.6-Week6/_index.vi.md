---
title: "Worklog Tuần 6"
date: 2026-10-26
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
aliases: ["/1-worklog/week-06/"]
---

Thời gian: 26/10/2026 đến 01/11/2026.

### Mục tiêu tuần 6:

- Hiểu cách một trang web gửi yêu cầu tới API và nhận dữ liệu JSON.
- Nắm vai trò của API Gateway, Lambda và DynamoDB; phân biệt phần nhận request, xử lý và lưu dữ liệu.
- Làm một API ghi chú nhỏ trên máy, kiểm tra đủ thao tác thêm, đọc, sửa, xóa và lưu kết quả. Bài này chuẩn bị kiến thức cho project bắt đầu từ Week 8.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu HTTP method, route, JSON và mã phản hồi; phác luồng website gọi API. | 26/10/2026 | 26/10/2026  | [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html) |
| 3 | Đọc cấu trúc event/response Lambda proxy; viết handler xử lý request trên máy. | 27/10/2026 | 27/10/2026 | [Lambda proxy](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html) |
| 4 | Lên văn phòng và tạo bảng DynamoDB Local; phân biệt table, item, attribute và partition key. | 28/10/2026 | 28/10/2026 | [DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) |
| 5 | Nối API với SDK; chạy thêm, đọc, sửa, xóa ghi chú và đối chiếu dữ liệu. | 29/10/2026 | 29/10/2026 | [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html) |
| 6 | Kiểm tra JSON sai, dữ liệu thiếu, trùng mã và mã không tồn tại; lưu log. | 30/10/2026 | 30/10/2026 | [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html) |
| 7 và CN | Thử form trên trình duyệt, lưu ảnh, xóa bảng cục bộ và dừng các tiến trình; tổng hợp kết quả đến 01/11. | 31/10/2026 | 31/10/2026 | [DynamoDB Local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html) |

Phần cuối tuần gồm 31/10 và 01/11.

### Kết quả đạt được tuần 6:

Em tiếp tục từ website tĩnh sang cách ứng dụng đọc và lưu dữ liệu qua API. Bài ghi chú dùng DynamoDB Local có 16 kiểm tra HTTP đạt, giúp em đối chiếu từng thao tác thêm, đọc, sửa, xóa với dữ liệu sau xử lý.

<!-- aws-real-images:start -->
#### Thao tác trên AWS: Gọi Lambda và kiểm tra dữ liệu AWS

Triển khai một Lambda Python nhỏ cho bài bổ sung, gắn execution role giới hạn vào bảng và queue của bài. Bấm Test trên Lambda Console cho kết quả succeeded, statusCode 200; body chứa product-001 và stock bằng 9. Handler mặc định đọc sản phẩm khi không có đường dẫn trong test event. Việc gọi HTTP API có ký SigV4 được kiểm tra riêng trong bản kết quả; ảnh Test không thay thế phép thử HTTP API.

![Lambda Test thành công, trả statusCode 200 và dữ liệu sản phẩm.](/images/aws-real-practice-2026-11-29/week06-lambda-test-success.png)

Lambda Test thành công, trả statusCode 200 và dữ liệu sản phẩm.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả.
<!-- aws-real-images:end -->

#### 1. Nắm luồng website gọi API

Trang web gửi request gồm method, đường dẫn và dữ liệu khi cần. API trả mã HTTP và nội dung JSON để giao diện hiển thị. GET dùng để đọc, POST để thêm, PATCH để cập nhật một phần và DELETE để xóa.

Trong mô hình AWS đang học, API Gateway nhận và định tuyến request, Lambda chạy phần xử lý, DynamoDB giữ dữ liệu. Một trang web lưu trên S3 chỉ phân phối file; muốn lưu ghi chú thay đổi theo người dùng cần thêm phần API và nơi lưu dữ liệu.

![Vai trò API Gateway, Lambda và DynamoDB](/images/week-06-concepts/aws-api.vi.svg)

Đây là sơ đồ kiến thức, chưa phải kiến trúc đã triển khai. Nguồn: [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html), [Lambda proxy](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html).

#### 2. Viết handler và tạo bảng dữ liệu cục bộ

Viết HTTP adapter chuyển request thành một phần event HTTP API v2: version, rawPath, requestContext.http.method, body và isBase64Encoded. Handler trả statusCode, headers và body dạng chuỗi JSON. Đây là hàm Python chạy trên máy, chưa kiểm tra runtime Lambda hoặc tích hợp API Gateway thật.

DynamoDB Local 3.3.1 chạy bằng Java 17; file tải đã được đối chiếu SHA-256 trước khi giải nén. Boto3 kết nối tới endpoint 127.0.0.1 bằng thông tin giả dành riêng cho bài. Không sử dụng khóa tài khoản AWS và không sửa profile đăng nhập.

Bảng có partition key noteId kiểu String. Mỗi ghi chú là một item gồm noteId, title kiểu String và done kiểu Boolean. Ví dụ dữ liệu ban đầu: note-001, AWS API practice, done=false. Partition key giúp xác định item cần đọc hoặc sửa; bài này chưa dùng sort key hay index phụ.

![Luồng API và CRUD cục bộ](/images/week-06-concepts/local-crud.vi.svg)

Nguồn: [DynamoDB Local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html), [table/item/key](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html).

#### 3. Thực hiện thêm, đọc, sửa và xóa

| Thao tác | Request | Kết quả quan sát |
| --- | --- | --- |
| Thêm ghi chú | POST /api/notes | 201; lưu note-001, done=false. |
| Đọc theo mã | GET /api/notes/note-001 | 200; nội dung đúng dữ liệu vừa lưu. |
| Sửa trạng thái | PATCH /api/notes/note-001 | 200; done đổi thành true, title giữ nguyên. |
| Đọc danh sách | GET /api/notes | 200; một ghi chú có trạng thái đã sửa. |
| Xóa ghi chú | DELETE /api/notes/note-001 | 204; body rỗng, dữ liệu trong bảng trở về danh sách rỗng. |
| Đọc lại sau khi xóa | GET /api/notes/note-001 | 404; item không còn. |

Đã đối chiếu trực tiếp dữ liệu trong bảng sau bước thêm, sửa và xóa. API đọc một item bằng GetItem theo key. Đọc danh sách dùng Scan qua paginator để không bỏ qua trang dữ liệu; Scan đọc toàn bảng nên cách này chỉ phù hợp bài ghi chú nhỏ. Query cần điều kiện partition key và phù hợp hơn khi thiết kế mẫu truy cập cụ thể cho ứng dụng lớn.

Nguồn: [Boto3 DynamoDB](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html).

#### 4. Kiểm tra lỗi và thao tác trên giao diện

JSON sai, title rỗng hoặc done truyền thành chuỗi thay vì Boolean đều trả 400. Thêm lại noteId đang có trả 409 nhờ conditional write, không ghi đè item cũ. Sửa hoặc xóa mã không tồn tại trả 404. Method chưa hỗ trợ trả 405. Các mã lỗi này do API bài thực hành quy định, không phải mã phản hồi mặc định của mọi API AWS.

Lần chạy đầu gặp timeout trong lúc Java khởi động. Đã bổ sung chờ có giới hạn cho lỗi kết nối ở bước khởi động, sau đó chạy lại đầy đủ và đạt 16/16 kiểm tra. Không đổi endpoint sang AWS để xử lý lỗi.

Trên trình duyệt, thêm ghi chú “Phan biet GET, POST, PATCH va DELETE”, bấm đánh dấu hoàn thành và đọc lại danh sách. Log ghi nhận POST 201, PATCH 200 và GET 200; dữ liệu hiển thị done=true.

![Giao diện thật gọi API và đọc DynamoDB Local](/images/week-06-practice/api-demo.png)

Ảnh chụp giao diện sau khi thao tác với API cục bộ. 

#### 5. Dọn bài và phần cần học tiếp

Xóa bảng cục bộ, dừng HTTP server và tiến trình Java; kiểm tra hai cổng đã đóng ở cả lần chạy tự động và lần mở giao diện. DynamoDB Local dùng in-memory và tắt telemetry. Bài không tạo tài nguyên AWS.

Phần cần làm rõ tiếp là cách Lambda nhận quyền truy cập đúng một bảng bằng execution role, cách bảo vệ API và cách chuyển lỗi dịch vụ thành phản hồi dễ hiểu. Chưa có minh chứng IAM, CloudWatch, tải đồng thời hoặc chi phí của API chạy trên AWS.


