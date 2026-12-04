---
title: "Worklog Tuần 12"
date: 2026-12-07
publishDate: 2026-12-04
weight: 12
chapter: false
pre: " <b> 1.12. </b> "
aliases: ["/1-worklog/week-12/"]
---

Thời gian: 07/12/2026 đến 13/12/2026.

Kế hoạch dành cho tuần 12. Các kết quả thực hành chuẩn bị bên dưới được thực hiện ngày 04/12/2026; chưa ghi hoàn thành cho những ngày 07–13/12 chưa diễn ra.

### Mục tiêu tuần 12:

- Học cách kiểm kê tài nguyên theo tài khoản, Region và dịch vụ trước khi kết thúc môi trường thực hành.
- Phân biệt dữ liệu cần giữ, tài nguyên còn được sử dụng và quyền truy cập không còn cần thiết; lưu cấu hình trước khi thay đổi.
- Thực hành dọn tài nguyên còn dư, gỡ quyền và kiểm tra lại bằng API cùng AWS Console.
- Đối chiếu chi phí, ghi nhận phạm vi đã kiểm tra và các nội dung còn cần theo dõi khi kết thúc thực tập. Giữ nguyên các tuần đã hoàn thành và phần Workshop đã kết thúc.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Học cách kiểm kê theo tài khoản và Region; lập danh sách tài nguyên trong các dịch vụ đã dùng, phân loại giữ lại và xử lý. | 07/12/2026 | 07/12/2026 (kế hoạch) | AWS CLI/SDK, kết quả kiểm kê tài khoản thực hành |
| 3 | Học quan hệ phụ thuộc, lưu cấu hình và xác định thứ tự gỡ liên kết trước khi xóa tài nguyên. | 08/12/2026 | 08/12/2026 (kế hoạch) | [Quản lý và xóa IAM role](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Xóa bucket S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html) |
| 4 | Dọn những tài nguyên đã xác định không còn sử dụng; lưu đầu ra thao tác và xác nhận tài nguyên không còn tồn tại. | 09/12/2026 | 09/12/2026 (kế hoạch) | Hồ sơ kiểm kê, bản lưu cấu hình và nhật ký dọn tài nguyên |
| 5 | Học cách gỡ quyền của role, phân biệt với thu hồi phiên tạm thời; kiểm tra các quyền còn giữ và lý do giữ. | 10/12/2026 | 10/12/2026 (kế hoạch) | [Thu hồi phiên của IAM role](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html), [IAM role](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html) |
| 6 | Đối chiếu Bills, usage và invoice; phân biệt chi phí ước tính với hóa đơn cuối, ghi các khoản còn cần theo dõi. | 11/12/2026 | 11/12/2026 (kế hoạch) | [Đọc hóa đơn AWS](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html) |
| 7 | Kiểm tra sau xử lý: danh sách IAM còn giữ, tài nguyên đã xóa và khả năng truy cập các website cần duy trì. | 12/12/2026 | 12/12/2026 (kế hoạch) | Kết quả API, IAM Console và kiểm tra HTTP |
| CN | Tổng kết bài học về vòng đời tài nguyên, quyền và chi phí; hoàn thiện Week 12 và danh sách theo dõi sau thực tập. | 13/12/2026 | 13/12/2026 (kế hoạch) | Kết quả thực hành tuần 12 và danh sách bàn giao |

### Kết quả đạt được tuần 12:

Phần này ghi nhận kết quả thực hành chuẩn bị đã có, không xác nhận tuần thực tập đã kết thúc. Em tập trung vào quản lý vòng đời tài nguyên: đọc hiện trạng, kiểm tra phụ thuộc, lưu cấu hình, thực hiện đúng phạm vi rồi đọc lại để xác nhận. Không bổ sung hay sửa nội dung các tuần đã hoàn thành.

#### 1. Kiểm kê và phân loại tài nguyên AWS

Em kiểm tra danh tính CLI và liệt kê các Region đang bật trước khi đọc tài nguyên. Các API có phân trang được đọc hết các trang, thay vì lấy trang đầu rồi kết luận tài khoản không còn tài nguyên.

Trong 17 Region đã kiểm tra, các danh sách Lambda, HTTP/REST API, DynamoDB, SQS, EC2, EBS, Elastic IP, NAT Gateway, CloudWatch Logs, CloudFormation stack đang tồn tại và SageMaker endpoint đều không có tài nguyên. Danh sách toàn tài khoản cũng không có bucket S3 hoặc CloudFront distribution. Đây là phạm vi dịch vụ đã kiểm tra, không phải kết luận về mọi dịch vụ AWS.

Trước khi dọn, IAM có sáu role và một customer-managed policy. Trong đó có năm service-linked role và một role hướng dẫn Lambda tên `http-function-url-tutorial-role-t5lxgxet`. Em đưa role hướng dẫn vào bước kiểm tra phụ thuộc; các service-linked role được giữ lại.

![Kiểm kê tài nguyên trước khi dọn theo các API đã đọc](/images/week-12-cleanup/inventory.vi.png)

*Bảng đối chiếu dựng từ phản hồi AWS mới đọc bằng SDK. Riêng Transcribe tại `ap-northeast-3` chưa đọc được; hồ sơ giữ nguyên lỗi kết nối và không ghi nhận Region này là đã xác minh không có job.*

![Danh sách bucket trống trên Amazon S3 Console](/images/week-12-cleanup/aws-console-s3-empty.png)

*Ảnh chụp trực tiếp S3 Console: General purpose buckets (0), No buckets. Ảnh xác nhận danh sách bucket trống lúc kiểm tra; không ghi nhận có thao tác xóa bucket trong lần thực hành này.*

#### 2. Kiểm tra phụ thuộc và lưu cấu hình trước khi xóa

Trước khi xử lý role, em đọc trust policy, các policy gắn kèm, instance profile và thông tin sử dụng gần nhất. Role chỉ cho dịch vụ Lambda assume; không có instance profile, inline policy hoặc permissions boundary. Ngay trước khi xóa, em đọc lại danh sách Lambda trên 17 Region và không thấy function nào.

Policy logging gắn với role là customer-managed policy, dù tên bắt đầu bằng `AWSLambdaBasicExecutionRole`. Kết quả kiểm tra cho thấy policy chỉ gắn với role này, không gắn user, group hoặc được dùng làm permissions boundary. Em lưu cấu hình role, trust policy và các phiên bản policy trước khi thay đổi.

| Nội dung học | Cách áp dụng trong lần thực hành |
| --- | --- |
| Quan hệ phụ thuộc | Kiểm tra bên sử dụng role trước khi gỡ quyền; không chỉ dựa vào tên tài nguyên. |
| AWS managed và customer managed | Đọc ARN, metadata và danh sách nơi gắn policy để phân biệt, không đoán qua tên. |
| Lưu cấu hình và giữ dữ liệu | Lưu tài liệu cấu hình IAM; đây không phải bản sao lưu dữ liệu ứng dụng hay bảo đảm khôi phục danh tính IAM cũ. |
| Xóa dữ liệu S3 | Tìm hiểu yêu cầu kiểm tra dữ liệu và các liên kết trước khi xóa; lần này không có bucket để thực hành xóa. |

![Kiểm tra role, policy và cấu hình đã lưu trước khi xóa](/images/week-12-cleanup/dependency-backup.vi.png)

*Bảng dựng từ kết quả kiểm tra phụ thuộc và bản lưu cấu hình thật. Các tệp gốc được giữ ngoài thư mục xuất bản của website.*

![Danh sách Lambda Event Functions trống tại us-east-1](/images/week-12-cleanup/aws-console-lambda-empty.png)

*Ảnh chụp trực tiếp Lambda Console tại us-east-1: Event Functions (0). Ảnh chỉ xác nhận Region đang mở; phạm vi 17 Region được đối chiếu bằng kết quả API riêng.*

Nguồn học: [Xóa IAM role và instance profile](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Xóa bucket S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html).

#### 3. Dọn role và policy không còn sử dụng

Em thực hiện ba thao tác trong phạm vi đã kiểm tra: gỡ policy khỏi role, xóa role hướng dẫn Lambda và xóa policy chỉ dùng cho role đó. Sau mỗi bước, kết quả được lưu lại; cuối cùng gọi `GetRole` và `GetPolicy` để xác nhận cả hai trả về `NoSuchEntity`.

Kết quả IAM giảm từ sáu còn năm role và từ một còn không customer-managed policy. Lần này không có thao tác xóa dữ liệu ứng dụng, bucket, Lambda hoặc thay đổi thông tin xác thực đang dùng để quản trị.

![Đối chiếu trước và sau khi gỡ policy và xóa role](/images/week-12-cleanup/cleanup-result.vi.png)

*Bảng đối chiếu từ nhật ký API thực tế. Ba thao tác thành công và hai lần đọc xác nhận tài nguyên không còn tồn tại được lưu riêng, không ghi đè bằng chứng trước khi xử lý.*

![IAM Console không tìm thấy policy đã xóa theo UUID](/images/week-12-cleanup/aws-console-policy-absent.png)

*Ảnh chụp trực tiếp IAM Console sau khi lọc UUID của policy đã xóa: 0 matches, No matches. Con số Policies (1644) là tổng danh sách gồm cả AWS-managed policy; ảnh không có nghĩa tài khoản không còn mọi loại policy.*

Qua bài này, em rút ra rằng thông báo xóa thành công cần đi kèm bước đọc lại. Gỡ policy, xóa role và thu hồi các phiên tạm thời là những thao tác khác nhau; kết quả ở đây chỉ xác nhận đúng những thao tác đã thực hiện, không khẳng định đã thu hồi mọi phiên trong tài khoản.

Nguồn học: [Xóa IAM role bằng CLI/API](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Thu hồi phiên của role](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html).

#### 4. Kiểm tra quyền còn giữ và các website cần duy trì

Em mở lại IAM Console để đối chiếu với kết quả API. Năm role còn lại đều là service-linked role: API Gateway, RDS, Resource Explorer, Support và Trusted Advisor. Việc một role còn tồn tại không đủ để kết luận nó là tài nguyên dư; lần thực hành này giữ nguyên các role do dịch vụ AWS quản lý.

![Danh sách năm service-linked role còn giữ trên IAM Console](/images/week-12-cleanup/iam-roles-after.png)

*Ảnh chụp trực tiếp IAM Console sau khi dọn: role hướng dẫn Lambda đã không còn trong danh sách.*

Danh sách IAM user trong tài khoản đang kiểm tra là rỗng, nên không có user access key thuộc danh sách này để vô hiệu hóa. Em không ghi nhận đã xoay hoặc thu hồi toàn bộ khóa truy cập, cũng không thay đổi phiên quản trị hiện có.

Hai địa chỉ website FLASHRUSH và báo cáo công khai đều trả HTTP 200 khi đọc HTML sau xử lý. Kiểm tra này xác nhận trang vẫn truy cập được, chưa phải kiểm thử mọi chức năng của ứng dụng. Tài khoản đang kiểm tra không có CloudFront distribution, nên em chưa xác định tài khoản sở hữu tài nguyên phục vụ FLASHRUSH và không quy tài nguyên website đó cho tài khoản này.

#### 5. Đối chiếu chi phí và ghi nhận phần cần theo dõi

Em đọc lại Billing Console và tra cứu invoice của tháng 12. Bills còn `Pending`; mục Charges by service hiển thị 12 dịch vụ và tổng phí dịch vụ trước thuế 0,00 USD tại thời điểm kiểm tra. API tra cứu invoice chưa trả về invoice cho kỳ này.

![Chi phí theo dịch vụ trên AWS Billing Console](/images/week-12-cleanup/bills-services.png)

*Ảnh chụp trực tiếp mục Charges by service. Số 12 là số dịch vụ được Billing ghi nhận trong kỳ, không phải 12 tài nguyên đang chạy. Số tiền đang hiển thị chưa phải hóa đơn cuối.*

Em phân biệt được hai việc: kiểm kê cho biết tài nguyên còn tồn tại trong phạm vi đã đọc, còn Billing phản ánh usage và chi phí của kỳ. Xóa tài nguyên không xóa lịch sử sử dụng; không có invoice cũng chưa chứng minh mọi chi phí đã được bù credit.

Những nội dung còn theo dõi gồm hóa đơn khi kỳ đóng, mục Transcribe tại Osaka chưa đọc được và tài khoản sở hữu tài nguyên FLASHRUSH. Các bằng chứng kiểm kê, bản lưu cấu hình, thao tác xóa, kết quả xác minh và ảnh Console đã được lưu. Phần tổng kết thực tập cuối cùng sẽ được cập nhật theo công việc thực tế trong tuần 12.

Nguồn học: [Đọc chi phí ước tính và hóa đơn AWS](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html).
