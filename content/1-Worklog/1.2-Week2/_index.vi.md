---
title: "Worklog Tuần 2"
date: 2026-09-28
weight: 2
chapter: false
pre: " <b> 1.2. </b> "
aliases: ["/1-worklog/week-02/"]
---

Thời gian: 28/09/2026 đến 04/10/2026.

### Mục tiêu tuần 2:

- Làm quen các lệnh shell cơ bản để chuẩn bị thao tác trên Linux.
- Chạy một trang web nhỏ trên máy, quan sát HTTP và biết đọc kết quả trong log.
- Phân biệt các thành phần EC2; chuẩn bị công cụ và kiến thức kết nối SSH trước khi triển khai AWS.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Làm quen shell và đường dẫn; thực hành pwd, ls, mkdir trong Git Bash. | 28/09/2026 | 28/09/2026 | [Shell và đường dẫn](https://gitforwindows.org/) |
| 3 | Tạo, đọc, sao chép, đổi tên và tìm nội dung trong file; đối chiếu file sau thao tác. | 29/09/2026 | 29/09/2026 | [Thao tác file](https://gitforwindows.org/) |
| 4 | Chạy web server cục bộ; kiểm tra GET, HEAD, 404 và đọc access log. | 30/09/2026 | 30/09/2026 | [HTTP và web server](https://docs.python.org/3.12/library/http.server.html) |
| 5 | Lên văn phòng và học phân biệt AMI, instance type, EBS và security group; tạo mẫu tham số EC2 ở chế độ offline. | 01/10/2026 | 01/10/2026 | [Kiến thức EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) |
| 6 | Tham gia sự kiện Fireside Chat with Dr. Werner và kiểm tra OpenSSH, đọc cấu hình kết nối mẫu và các điều kiện cần trước khi SSH vào EC2. | 02/10/2026 | Chưa ghi nhận | [Chuẩn bị SSH](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html) |
| 7 và CN | Tổng hợp kiến thức, sơ đồ và minh chứng; kiểm tra dừng server lab và cập nhật Worklog. | 03/10/2026 | 03/10/2026 | [Tổng kết tuần](https://github.com/thienluhoan/fcj-workshop-template) |



### Kết quả đạt được tuần 2:

Em học các thao tác shell và cách một web server trả lời request trước khi làm việc với EC2. Phần thực hành dùng Git Bash và Python trên Windows, giúp em liên hệ lệnh đã học với kết quả file và phản hồi HTTP.

<!-- aws-real-images:start -->
#### Thao tác trên AWS: Chạy Linux và HTTP trên EC2

Tạo một EC2 t3.micro dùng Amazon Linux, yêu cầu IMDSv2 và không cấp public IPv4. Script khởi động chạy whoami, uname, pwd, python3 --version và một HTTP server tại 127.0.0.1:8080. Lệnh curl nhận HTTP/1.0 200 OK. Đây là lệnh chạy qua user data và đọc lại trong System log, chưa phải phiên SSH tương tác.

![Instance ở trạng thái Running, loại t3.micro, không có public IPv4.](/images/aws-real-practice-2026-11-29/week02-ec2-running.png)

Instance ở trạng thái Running, loại t3.micro, không có public IPv4.

![System log ghi nhận Linux, Python 3.9.25 và phản hồi HTTP 200.](/images/aws-real-practice-2026-11-29/week02-ec2-linux-http.png)

System log ghi nhận Linux, Python 3.9.25 và phản hồi HTTP 200.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả. 
<!-- aws-real-images:end -->

#### 1. Thao tác shell và file

Chạy pwd, ls, mkdir, printf, cat, cp, mv, grep, wc và cmp trong thư mục riêng của bài. File intro.txt được tạo với 2 dòng, sao chép rồi đổi tên thành renamed.txt. Đối chiếu lại cho thấy nội dung hai file giống nhau; grep tìm được dòng chứa HTTP.

| Nhóm lệnh | Cách dùng trong bài |
| --- | --- |
| pwd, ls | Xem thư mục hiện tại và danh sách file. |
| mkdir, printf, cat | Tạo thư mục, ghi và đọc nội dung file. |
| cp, mv | Sao chép và đổi tên file. |
| grep, wc, cmp | Tìm nội dung, đếm dòng và so sánh file. |

Các lệnh chạy trong Bash/MSYS trên Windows, giúp làm quen thao tác shell trước khi làm việc trên Linux.

#### 2. Chạy web server và kiểm tra HTTP

Tạo trang HTML và phục vụ bằng Python http.server trên địa chỉ 127.0.0.1. Đây là địa chỉ loopback: server chỉ mở để truy cập từ máy đang chạy bài lab.

| Yêu cầu kiểm tra | Kết quả thật | Nhận xét |
| --- | --- | --- |
| GET /index.html | 200; body khớp file HTML gốc | Server trả đúng nội dung trang. |
| HEAD /index.html | 200; body dài 0 byte | Có header nhưng không lấy nội dung trang. |
| GET /missing-page.html | 404 | Server hoạt động, nhưng đường dẫn được hỏi không có file. |

Cả ba kiểm tra đạt kết quả mong đợi. 404 trong phép thử là kết quả chủ động tạo để phân biệt với lỗi không kết nối được server. Đã lưu access log, dừng server và kiểm tra cổng không còn mở sau bài.

![Luồng yêu cầu HTTP trong bài thực hành cục bộ](/images/week-02-concepts/http-flow.vi.svg)

![Trang HTML của bài HTTP đã mở trên trình duyệt](/images/week-02-practice/http-demo.png)


#### 3. Kiến thức và bước chuẩn bị EC2

EC2 instance là máy chủ ảo. AMI là mẫu hệ điều hành/phần mềm để khởi tạo máy; instance type quyết định cấu hình tính toán. EBS cung cấp lưu trữ block; security group kiểm soát lưu lượng được phép đến và đi.

![Sơ đồ giải thích các thành phần EC2](/images/week-02-concepts/ec2-basics.vi.svg)

Sơ đồ dùng để giải thích khái niệm, không phải kiến trúc đã triển khai. Đã dùng CLI tạo JSON mẫu tham số run-instances bằng generate-cli-skeleton input, sau đó đọc JSON thành công. Lệnh chỉ sinh mẫu offline, không gọi API hoặc tạo EC2. Mẫu chưa điền cấu hình để triển khai.

Nguồn: [Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html), [AWS CLI run-instances](https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html).

#### 4. Chuẩn bị kết nối SSH

OpenSSH client đã chạy được, phiên bản OpenSSH_for_Windows_9.5p2. Lệnh ssh -G đọc được cấu hình cho một địa chỉ ví dụ dùng trong tài liệu, gồm user ec2-user và cổng 22. Lệnh này chỉ in cấu hình, không kết nối mạng.

Để SSH vào chính xác EC2 còn cần instance sẵn sàng, đường mạng phù hợp, security group cho phép từ nguồn cần thiết và thông tin đăng nhập đúng với AMI. 

Nguồn: [SSH vào EC2 Linux](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html).

#### 5. Vướng mắc và kết quả tổng hợp

Docker Linux engine chưa hoạt động, nên bài shell sử dụng Git Bash có sẵn. 

Điểm cần phân biệt sau bài là lệnh shell với môi trường Linux thật, HTTP 404 với lỗi kết nối, và chuẩn bị SSH với kết nối SSH thành công.


Nguồn bổ sung: [Git for Windows](https://gitforwindows.org/), [Python HTTP server](https://docs.python.org/3.12/library/http.server.html).
