---
title: "Blog 2"
weight: 2
chapter: false
draft: false
pre: "<b>3.2. </b>"
aliases: ["/3-blogs/blog-2/"]
---

# Xác thực và phân quyền ứng dụng trên AWS với Amazon Cognito

Sau khi tìm hiểu danh tính truy cập AWS ở Blog 1, em tiếp tục tìm hiểu danh tính của người sử dụng ứng dụng. Hai câu hỏi cần tách rõ là: người dùng đã đăng nhập chưa, và sau khi đăng nhập họ được phép thực hiện những thao tác nào?

Từ bài tham khảo trong nhóm AWS Study Group VN, em hệ thống lại vai trò của Amazon Cognito và đối chiếu các luồng truy cập với AWS Documentation. [1][2]

## Thông tin bài viết

| Thông tin | Nội dung |
| --- | --- |
| Tiêu đề | Xác thực và phân quyền ứng dụng trên AWS với Amazon Cognito |
| Nơi đăng bài nguồn | AWS Study Group VN trên Facebook |
| Bài tham khảo | [Mở bài và hình minh họa trên Facebook](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427) |
| Chủ đề | Amazon Cognito, token đăng nhập, bảo vệ API và truy cập S3 . |

## Bối cảnh và kiến thức chính

### 1. Chọn User Pool hay Identity Pool từ nhu cầu

Cognito là dịch vụ quản lý danh tính cho ứng dụng web và di động. Hai thành phần User Pool và Identity Pool có thể dùng riêng hoặc phối hợp; không phải ứng dụng nào cũng cần cả hai. [2]

| Nhu cầu | Thành phần phù hợp |
| --- | --- |
| Đăng ký, đăng nhập và cấp token cho ứng dụng | User Pool |
| Client cần AWS credential tạm thời để gọi trực tiếp dịch vụ AWS | Identity Pool |
| Đăng nhập rồi trực tiếp truy cập S3 theo quyền IAM | Có thể kết hợp User Pool và Identity Pool |

User Pool là thư mục người dùng và nhà cung cấp danh tính OIDC. Nó hỗ trợ đăng nhập trực tiếp hoặc qua nhà cung cấp danh tính bên ngoài, với những khả năng như MFA và tích hợp ứng dụng. Đây là danh tính người dùng ứng dụng, không phải IAM user để quản trị AWS Console. [3]

Identity Pool cấp AWS credential tạm thời, với quyền được giới hạn bằng IAM role và policy. Thành phần này phù hợp khi ứng dụng cần gọi dịch vụ AWS bằng yêu cầu có ký. Nó không thay thế phần đăng nhập của User Pool. [4]

### 2. Phân biệt token và AWS credential

| Loại | Mục đích |
| --- | --- |
| ID token | Chứa các claim nhận diện người dùng, như tên hoặc email. |
| Access token | Mang thông tin phục vụ cấp quyền, như scope, cho API được cấu hình phù hợp. |
| Refresh token | Dùng để lấy bộ ID/access token mới theo cơ chế được hỗ trợ. |
| AWS credential tạm thời | Gồm access key ID, secret access key và session token; dùng để ký yêu cầu AWS. |

ID token và access token là JWT; refresh token không phải JWT để ứng dụng tự giải mã và kiểm tra như hai loại trên. Token cần được bảo vệ khi truyền và lưu trữ. [5] AWS credential từ Identity Pool phục vụ một luồng truy cập khác với việc gửi Bearer token đến API. [4]

### 3. Chọn authorizer theo loại API Gateway

| Loại API | Cách tích hợp |
| --- | --- |
| HTTP API | JWT authorizer kiểm tra token, issuer, audience, thời hạn và scope khi route yêu cầu. [6] |
| REST API | Cognito user pools authorizer; cách dùng ID/access token phụ thuộc yêu cầu nhận diện hoặc OAuth scope của method. [7] |

Với HTTP API, JWT authorizer không tự áp dụng mọi quy tắc nghiệp vụ từ custom claim. Em vẫn cần xác định ở backend ai được phép đọc hay sửa từng bản ghi. Có token hợp lệ chưa đủ để kết luận người gọi được truy cập dữ liệu của người khác.

## Ví dụ hoặc thực hành

### Luồng 1: Đăng nhập rồi gọi API của ứng dụng

Ví dụ một ứng dụng ghi chú cá nhân sử dụng User Pool và HTTP API:

1. Người dùng đăng nhập qua User Pool và ứng dụng nhận token.
2. Client gửi access token trong header `Authorization: Bearer ...`.
3. JWT authorizer kiểm tra token theo cấu hình của route.
4. Yêu cầu hợp lệ được chuyển đến Lambda; backend kiểm tra quyền với ghi chú cần truy cập rồi mới đọc dữ liệu.

Nếu client chỉ gọi backend bằng token, luồng này không bắt buộc có Identity Pool. [2][6]

### Luồng 2: Client trực tiếp tải tệp lên S3

Khi cần truy cập AWS trực tiếp, có thể cấu hình User Pool làm nhà cung cấp danh tính cho Identity Pool. Client trao đổi token lấy credential tạm thời, sau đó ký yêu cầu gửi đến S3. IAM role và policy giới hạn những thao tác, tài nguyên được phép sử dụng. [8]

Ví dụ trên giúp em tách hai việc: token chứng minh phiên đăng nhập cho ứng dụng; credential tạm thời cho phép client thực hiện yêu cầu AWS theo quyền được cấp. Đây là mô hình giải thích, chưa phải kết quả triển khai Cognito trong tài khoản của em.

## Bài học, giới hạn và nguồn

Điểm em rút ra là cần vẽ đúng luồng trước khi chọn dịch vụ. Với API của ứng dụng, em xem cách xác minh token và kiểm tra quyền ở backend. Với truy cập S3 trực tiếp, em xem thêm Identity Pool và quyền IAM. Hai phần không thể thay thế cho nhau.

Khi tổng hợp, em không giữ các khẳng định tuyệt đối về bảo mật hoặc độ trễ authorizer. Em cũng không dùng mức miễn phí 50.000 MAU trong bài nguồn như điều kiện chung cho mọi tài khoản. Trang giá AWS hiện phân biệt gói tính năng, kiểu đăng nhập và điều kiện áp dụng; SMS/email cùng các dịch vụ liên quan cần được xem xét riêng. [9]

Nội dung này ghi nhận quá trình đọc và hệ thống hóa kiến thức. Chưa có kết quả cấu hình User Pool, đăng nhập, kiểm thử API hoặc upload S3 thực tế để đưa thành thành tích triển khai.

## Tác giả và nguồn bài viết

| Thông tin | Nội dung |
| --- | --- |
| Bài tham khảo cộng đồng | Bài của Hoàng Hải Phạm tại liên kết Facebook do người dùng cung cấp. |
| Người tổng hợp | Trần Phúc Nguyên |
| Phần em hệ thống lại | Lựa chọn hai loại pool, phân biệt token với credential, hai kiểu authorizer và hai luồng truy cập. |
| Cơ sở kiểm tra kỹ thuật | AWS Documentation và trang giá chính thức, liệt kê bên dưới. |
| Phạm vi | Bài tổng hợp tham khảo; không ghi nhận bài nguồn là bài do em đăng. |

## Hình ảnh minh họa

![Sơ đồ hai luồng dùng Cognito: gọi API bằng token và truy cập S3 bằng credential tạm thời](/images/3-BlogsPosted/blog2-cognito-flow.vi.svg)

*Sơ đồ biên soạn cho báo cáo dựa trên tài liệu AWS [2][6][8]. Hai nhánh là hai cách truy cập; Identity Pool chỉ cần khi lựa chọn cấp credential cho client. Hình không phải minh chứng hạ tầng đã triển khai.*

## Nguồn tham khảo

1. [Hoàng Hải Phạm — bài nguồn và hình trên AWS Study Group VN](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427).
2. [What is Amazon Cognito?](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html) — lựa chọn và phối hợp hai thành phần Cognito.
3. [Amazon Cognito user pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html) — đăng nhập và thư mục người dùng.
4. [Amazon Cognito identity pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html) — AWS credential tạm thời và quyền IAM.
5. [Understanding user pool JSON web tokens](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html) — vai trò của token và cách bảo vệ.
6. [JWT authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html) — kiểm tra token và scope.
7. [Cognito authorizers for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html) — tích hợp theo loại API và token.
8. [Accessing AWS services using an identity pool after sign-in](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-integrating-user-pools-with-identity-pools.html) — luồng đăng nhập và truy cập dịch vụ AWS.
9. [Amazon Cognito pricing](https://aws.amazon.com/cognito/pricing/) — điều kiện giá và hạn mức theo trường hợp sử dụng.
