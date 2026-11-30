---
title: "Blog 1"
weight: 1
chapter: false
draft: false
pre: "<b>3.1. </b>"
aliases: ["/3-blogs/blog-1/"]
---

# Ai đang truy cập AWS? Phân biệt danh tính người thao tác và vai trò của ứng dụng

Khi mới học AWS, em dễ nhầm quyền của người đang đăng nhập với quyền của ứng dụng đang chạy. Bài viết dùng tình huống một người đọc được tệp trên S3 nhưng Lambda lại báo `AccessDenied` để giải thích sự khác nhau giữa root user, IAM user và IAM role. Điểm cần xác định trước tiên là **ai đang gửi yêu cầu và danh tính đó được phép làm gì**.

## Thông tin bài viết

| Thông tin | Nội dung |
| --- | --- |
| Tiêu đề | Ai đang truy cập AWS? Phân biệt danh tính người thao tác và vai trò của ứng dụng |
| Bài đã đăng | [Xem bài viết trên AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) |
| Chủ đề | AWS IAM, danh tính truy cập, execution role của Lambda và cách tiếp cận lỗi AccessDenied |

## Bối cảnh và kiến thức chính

Bài viết dành cho người mới làm quen với AWS Console, CLI và Lambda. Nội dung tập trung vào nhận diện danh tính và quyền truy cập, sử dụng ví dụ giải thích thay vì trình bày kết quả triển khai một hệ thống.

### 1. Root user là danh tính gốc của tài khoản

Root user có quyền truy cập rất rộng trong AWS account. AWS khuyến nghị bảo vệ root bằng MFA và chỉ dùng cho các tác vụ cần quyền root, tránh sử dụng cho công việc hằng ngày. Một IAM user được cấp quyền quản trị vẫn là IAM user, không trở thành root user. [1][2]

### 2. IAM user là danh tính được tạo trong tài khoản

IAM user được cấp quyền bằng policy. Nếu có mật khẩu Console, user có thể đăng nhập để thao tác; nếu có access key, user có thể gọi API. Hai loại thông tin xác thực này không bắt buộc phải cùng tồn tại trên mọi user. [2]

Với người dùng, AWS khuyến nghị sử dụng thông tin xác thực tạm thời thông qua liên kết danh tính, chẳng hạn IAM Identity Center. Vì vậy, có thêm người tham gia không đồng nghĩa luôn phải tạo thêm IAM user với access key dài hạn. [3]

### 3. IAM role có thể được đảm nhận bởi người hoặc dịch vụ

IAM role có các quyền được cấu hình nhưng không có mật khẩu hay access key dài hạn gắn cố định như IAM user. Khi được phép assume role, người hoặc dịch vụ nhận thông tin xác thực tạm thời cho phiên sử dụng role. [4]

Một người có thể đảm nhận role để quản trị tài nguyên; Lambda cũng có thể sử dụng execution role để truy cập dịch vụ AWS. Do đó, cách hiểu “user chỉ dành cho người, role chỉ dành cho ứng dụng” là chưa đầy đủ.

### 4. Trust policy và permissions policy trả lời hai câu hỏi khác nhau

| Loại policy | Câu hỏi cần trả lời | Liên hệ với Lambda |
| --- | --- | --- |
| Trust policy | Ai được phép đảm nhận role? | Cho phép dịch vụ Lambda, với service principal `lambda.amazonaws.com`, assume execution role. |
| Permissions policy | Khi dùng role, được làm gì trên tài nguyên nào? | Cho phép các thao tác function cần, chẳng hạn `s3:GetObject` trên phạm vi object phù hợp. |

Được phép đảm nhận role không có nghĩa được phép thực hiện mọi hành động. Hai phần cần được đọc riêng khi kiểm tra quyền của ứng dụng. [4][5]

## Ví dụ hoặc thực hành

### Vì sao người thao tác đọc được S3 nhưng Lambda không đọc được?

Giả sử danh tính đang dùng trên Console được phép đọc một tệp, trong khi execution role của Lambda chưa được cấp quyền đọc tệp đó. Hai yêu cầu đi theo hai luồng:

| Bên gửi yêu cầu | Danh tính được sử dụng | Tài nguyên cần truy cập |
| --- | --- | --- |
| Người thao tác | Danh tính đang đăng nhập, có thể là user hoặc phiên role | Object trong Amazon S3 |
| Lambda | Execution role được cấu hình cho function | Cùng object trong Amazon S3 |

Khi function được gọi, Lambda tự động assume execution role đã cấu hình. Function không tự động nhận quyền của người tạo ra nó. Vì vậy, cấp thêm quyền cho người thao tác không bổ sung quyền đang thiếu cho execution role. [5]

Đây là tình huống minh họa của bài đăng, không phải một lần thử S3–Lambda được ghi nhận trong Blog 1. Với lỗi thực tế, vẫn cần kiểm tra những policy và điều kiện liên quan; thiếu `Allow` trong role không phải nguyên nhân duy nhất của mọi lỗi `AccessDenied`.

### Nhận diện danh tính CLI bằng GetCallerIdentity

Lệnh được giới thiệu trong bài:

```bash
aws sts get-caller-identity
```

Kết quả có các trường `Account`, `Arn` và `UserId`. Trường `Arn` giúp phân biệt IAM user với một phiên sử dụng role. [6][7]

```text
IAM user:
arn:aws:iam::123456789012:user/student

Phiên sử dụng role:
arn:aws:sts::123456789012:assumed-role/LabRole/session-name
```

Account ID và các ARN trên là dữ liệu ví dụ. Lệnh chạy trên máy cá nhân chỉ phản ánh danh tính mà CLI đang dùng; muốn biết role của Lambda cần xem execution role trong phần quyền của function.

### Bắt đầu kiểm tra AccessDenied

Trước khi chỉnh policy, em cần xác định:

1. Lỗi xảy ra khi người dùng thao tác hay khi ứng dụng chạy?
2. Yêu cầu được gửi bằng user hoặc phiên role nào?
3. Action nào bị từ chối, trên resource nào?
4. Những policy và điều kiện nào liên quan đến yêu cầu đó?

Cách tiếp cận này giúp kiểm tra đúng nơi cần cấp quyền, thay vì cấp ngay quyền quản trị để thử khắc phục lỗi.

## Bài học, giới hạn và nguồn

Sau khi hệ thống lại nội dung, em phân biệt rõ hơn danh tính của người thao tác với danh tính ứng dụng sử dụng khi chạy. Cùng một tài khoản AWS không có nghĩa hai yêu cầu được đánh giá bằng cùng một bộ quyền. Khi xem role, em cũng biết cần tách điều kiện cho phép assume role khỏi quyền thao tác trên tài nguyên.

Bài viết tổng hợp kiến thức từ AWS Documentation và được đăng để chia sẻ với cộng đồng. Phần ví dụ và ARN phục vụ giải thích khái niệm; nội dung không khẳng định đã chạy lệnh trên tài khoản thực tế hoặc đã xử lý một lỗi triển khai cụ thể.

## Tác giả và nguồn bài viết

| Thông tin | Nội dung |
| --- | --- |
| Tác giả bài đăng | Trần Phúc Nguyên |
| Bài gốc | [Bài đăng trong AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) |
| Cơ sở kiến thức | Bảy tài liệu AWS được liệt kê cuối bài. |
| Phần em tổng hợp | So sánh các danh tính; giải thích hai luồng truy cập S3; phân biệt hai loại policy; trình bày lệnh nhận diện caller và các câu hỏi khi gặp AccessDenied. |
| Hỗ trợ biên soạn | Có sử dụng AI hỗ trợ biên soạn và tạo hình minh họa. |

## Hình ảnh minh họa

![Sơ đồ phân biệt luồng người thao tác và luồng Lambda truy cập Amazon S3](/images/3-BlogsPosted/blog1-aws-identities.png)

*Hình minh họa khái niệm được chuẩn bị cho bài viết: người thao tác dùng danh tính đang đăng nhập, Lambda dùng execution role. Đây là hình tạo bằng AI, không phải ảnh chụp AWS Console.*

![Bài Blog 1 của Tran Phuc Nguyen đã hiển thị trong nhóm AWS Study Group VN](/images/3-BlogsPosted/blog1-published-facebook.png)

*Ảnh chụp bài đăng trong nhóm AWS Study Group VN, thể hiện tác giả, tiêu đề và phần mở đầu.*

## Nguồn tham khảo

1. [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html) — danh tính root và khuyến nghị sử dụng.
2. [IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html) — IAM user, thông tin xác thực và sự khác nhau với root.
3. [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — thông tin xác thực tạm thời, liên kết danh tính và quyền tối thiểu.
4. [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) — assume role, credential tạm thời và các policy của role.
5. [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html) — role Lambda sử dụng để truy cập dịch vụ AWS.
6. [GetCallerIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html) — thông tin danh tính của bên gọi API.
7. [IAM identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html) — định dạng ARN của IAM user và phiên role.
