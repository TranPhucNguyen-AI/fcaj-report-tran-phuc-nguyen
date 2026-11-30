---
title: "Worklog Tuần 7"
date: 2026-11-02
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
aliases: ["/1-worklog/week-07/"]
---

Thời gian: 02/11/2026 đến 08/11/2026.

### Mục tiêu tuần 7:

- Hiểu cách giới hạn quyền theo action và resource; đọc được kết quả Allow, implicit deny và explicit deny trong một bài policy nhỏ.
- Tách cấu hình môi trường khỏi mã xử lý. Dùng log JSON và request ID để tìm nguyên nhân khi API gặp lỗi, thay vì chỉ nhìn thông báo trên giao diện.
- Thực hành kiểm tra đầu vào, quyền truy cập, trạng thái hoạt động, phục hồi và cleanup để chuẩn bị cho project flash sale ở Week 8.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Kiểm tra CLI và tài khoản dùng cho bài; phân biệt người gọi AWS với quyền của ứng dụng. | 02/11/2026 | 02/11/2026 | [IAM evaluation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) |
| 3 | Viết policy ví dụ giới hạn prefix S3; thử đọc, ghi, xóa và truy cập ngoài phạm vi bằng simulator. | 03/11/2026 | 03/11/2026 | [Policy Simulator](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) |
| 4 | Lên văn phòng và đọc cấu hình môi trường, kiểm tra trường hợp thiếu token hoặc sai tên môi trường. | 04/11/2026 | 04/11/2026  | [Environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html) |
| 5 | Chạy API nhỏ trên máy; kiểm tra request hợp lệ, thiếu quyền và JSON sai; lưu log theo request ID. | 05/11/2026 | 05/11/2026 | [JSON logging](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html) |
| 6 | Mô phỏng storage lỗi, đối chiếu HTTP 503 với log; phân biệt health và readiness. | 06/11/2026 | 06/11/2026 | [Request ID trong log](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html) |
| 7 và CN | Phục hồi storage, tổng hợp lỗi, dừng server và kiểm tra cổng; rà minh chứng và đầu việc cho project. | 07/11/2026 | 07/11/2026| [Giới hạn simulator](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) |


### Kết quả đạt được tuần 7:

Em tập trung vào quyền truy cập và cách tìm nguyên nhân khi ứng dụng lỗi. Sáu tình huống IAM Simulator cùng 20 kiểm tra local được dùng để nối kiến thức policy, cấu hình, request ID và phục hồi sau lỗi.

<!-- aws-real-images:start -->
#### Trên AWS: Kiểm tra execution role và CloudWatch Logs

Tạo execution role riêng cho Lambda API, gắn inline policy PracticeOnly và giới hạn ARN vào tài nguyên của bài. Sau khi worker xử lý đơn, mở log stream trên CloudWatch để đối chiếu orderId và request ID. Log ghi nhận order-40260ff5 có trạng thái CONFIRMED. Qua bước này, em phân biệt được quyền cho hàm hoạt động với log dùng để theo dõi kết quả xử lý.

![IAM role của Lambda API có inline policy PracticeOnly.](/images/aws-real-practice-2026-11-29/week07-iam-role-policy.png)

IAM role của Lambda API có inline policy PracticeOnly.

![CloudWatch ghi nhận worker xác nhận đơn order-40260ff5.](/images/aws-real-practice-2026-11-29/week07-cloudwatch-worker-log.png)

CloudWatch ghi nhận worker xác nhận đơn order-40260ff5.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả. C
<!-- aws-real-images:end -->

#### 1. Kiểm tra đúng tài khoản trước khi chạy

CLI dùng profile nguyen-report. Lệnh STS xác nhận tài khoản 444301506879, danh tính root. Script kiểm tra Account trước khi gọi simulator; nếu khác tài khoản thì dừng. Không dùng profile flashrush-iam của tài khoản khác.

Root là danh tính quản lý tài khoản. IAM user là danh tính được cấp quyền bằng policy; IAM role được một dịch vụ hoặc người dùng đủ điều kiện assume để nhận thông tin xác thực tạm thời. Profile CLI chỉ là cấu hình chọn phiên đăng nhập, không phải một IAM role.

Bài lần này chưa tạo IAM user hoặc role. Policy ở phần sau chỉ là dữ liệu đưa vào simulator, không được gắn vào root và không làm root mất quyền xóa S3.

#### 2. Thu hẹp quyền và đọc kết quả simulator

Tạo một policy ví dụ cho s3:GetObject và s3:PutObject trong prefix practice/ của bucket mẫu amzn-s3-demo-week7; thêm Deny cho s3:DeleteObject cùng phạm vi. Bucket và object chỉ là ARN đầu vào, không được tạo thật. Đây là bài học policy độc lập, chưa phải policy cho project.

| Tình huống | Kết quả AWS Simulator |
| --- | --- |
| Đọc object trong practice/ | allowed |
| Ghi object trong practice/ | allowed |
| Xóa object trong practice/ | explicitDeny |
| Đọc ngoài prefix, trong private/ | implicitDeny |
| Đọc object ở bucket khác | implicitDeny |
| ListBucket khi chưa cấp quyền này | implicitDeny |

Trong policy đang thử, không có Allow phù hợp thì bị implicit deny; có Deny phù hợp thì là explicit deny. Quyền đọc object không tự cấp quyền liệt kê bucket, vì GetObject và ListBucket là hai action khác nhau và dùng loại resource khác nhau.

Simulator đánh giá policy đầu vào mà không gửi request đọc/ghi/xóa đến S3. Khi áp dụng cho role thật, cần kiểm tra thêm các policy và điều kiện liên quan. Nguồn: [S3 actions/resources](https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html), [Policy Simulator](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html).

![Tách kiểm tra IAM trên AWS và bài vận hành API cục bộ](/images/week-07-concepts/operations.vi.svg)

Sơ đồ hai phần thực hành của Week 7: kiểm tra policy trên AWS và vận hành API trên máy.

#### 3. Kiểm tra cấu hình và phản hồi API

Chạy HTTP server chỉ lắng nghe 127.0.0.1, lưu dữ liệu trong bộ nhớ. Cấu hình WEEK7_ENV và WEEK7_TOKEN được đọc từ môi trường của tiến trình; tên môi trường phải là local hoặc test, token tối thiểu 24 ký tự. Thiếu token hoặc đặt môi trường production đều bị từ chối bởi quy tắc của bài. Các biến tạm được khôi phục sau khi đọc, không sửa cấu hình môi trường Windows.

Token được tạo ngẫu nhiên cho lần chạy và không lưu vào file. Bài dùng Bearer token để minh họa kiểm tra truy cập ứng dụng; đây không phải xác thực IAM, Cognito hay một cơ chế đăng nhập đủ dùng cho project. Cấu hình không nhạy cảm có thể tách khỏi code; khi triển khai AWS cần chọn cách quản lý bí mật phù hợp, không chép token thử nghiệm sang môi trường thật.

| Request đã thử | Kết quả |
| --- | --- |
| GET /health | 200, tiến trình còn hoạt động |
| GET /api/notes không có token | 401 |
| POST /api/notes với JSON sai | 400 |
| POST hợp lệ, sau đó GET | 201 và 200; đọc đúng ghi chú vừa lưu |
| Gọi route không tồn tại | 404 |
| GET /api/notes khi storage bị mô phỏng lỗi | 503 |
| GET /ready trong lúc lỗi | 503 |
| GET /health trong lúc lỗi | 200 |
| GET /ready sau khi phục hồi | 200 |

Các mã này do API bài học quy định. Khác với Week 6, storage ở đây chỉ là danh sách trong bộ nhớ để chủ động tạo và gỡ lỗi phụ thuộc; không có DynamoDB Local hoặc bảng AWS.

#### 4. Tìm lỗi bằng log thay vì đoán

Mỗi request sinh một request ID mới, trả qua X-Request-Id và ghi cùng ID vào log JSON. Log có thời gian UTC, môi trường, method, route, status, level, code và durationMs. Đã đối chiếu đủ 10 phản hồi với 10 dòng log, không trùng request ID.

Chủ động đặt storage ở trạng thái không sẵn sàng. API trả 503 và log ghi STORAGE_UNAVAILABLE. Lọc theo code này tìm được hai sự kiện: một lần gọi API và một lần kiểm tra readiness. Sau khi phục hồi, /ready trả lại 200. Health chỉ cho biết tiến trình còn trả lời; readiness kiểm tra thêm khả năng phục vụ khi phụ thuộc bị lỗi.

Trong 10 request có hai phản hồi 503 do lỗi được tạo có chủ đích. Con số 2/10 chỉ mô tả lần thử nhỏ này, không phải độ ổn định của website khi chạy thật. Chưa đo tải đồng thời hoặc hiệu năng; durationMs chỉ phục vụ quan sát bài cục bộ.

Kiểm tra log không chứa token, Authorization header, nội dung ghi chú mẫu hoặc giá trị query mẫu. Chỉ ghi các trường được chọn thay vì ghi toàn bộ request. Cách ghi JSON/request ID tham khảo [tài liệu Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html); log hiện lưu trên máy, chưa gửi CloudWatch, chưa có alarm hoặc dashboard AWS.

#### 5. Dọn dẹp và chuẩn bị 

Dừng HTTP server, kiểm tra luồng phục vụ kết thúc, cổng không còn lắng nghe và dữ liệu ghi chú trong bộ nhớ được xóa. Phần AWS sử dụng STS và SimulateCustomPolicy. Bài thực hành không tạo tài nguyên AWS mới.

Sang Week 8 sẽ đưa lên ý tưởng project, cách chạy và các luồng chính cần kiểm thử. Các phần cần cần làm là chọn execution role đúng phạm vi, xác thực người dùng, thời gian lưu log và cảnh báo lỗi.


