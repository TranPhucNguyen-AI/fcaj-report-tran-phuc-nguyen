---
title: "Worklog Tuần 3"
date: 2026-10-05
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
aliases: ["/1-worklog/week-03/"]
---

Thời gian: 05/10/2026 đến 11/10/2026.

### Mục tiêu tuần 3:

- Phân biệt VPC, subnet, CIDR, route table và security group.
- Kiểm tra dải IP, cách chọn route và khớp luật inbound bằng bài mô hình cục bộ.
- Chạy web server chuyển yêu cầu tới backend; đọc log để phân biệt lỗi đường dẫn với backend không hoạt động.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu VPC, subnet, CIDR; kiểm tra dải IP, subnet chồng lấn và subnet nằm ngoài VPC. | 05/10/2026 | 05/10/2026 | [Subnet/CIDR](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) |
| 3 | Lên văn phòng và học về đọc route table; thử chọn route theo đích IPv4 và longest prefix match trong mô hình cục bộ. | 06/10/2026 | 06/10/2026 | [Route table](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) |
| 4 | Phân biệt source, protocol và port; thử khớp luật inbound cho HTTP, SSH và cổng cơ sở dữ liệu. | 07/10/2026 | 07/10/2026 | [Security group](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html) |
| 5 | Chạy frontend và backend cục bộ; chuyển /api/health tới backend và lưu phản hồi. | 08/10/2026 | 08/10/2026 | [Web server](https://docs.python.org/3.12/library/http.server.html) |
| 6 | Kiểm tra 200, 404 và trường hợp backend dừng trả 502; đối chiếu access log. | 09/10/2026 | 09/10/2026 | [HTTP client](https://docs.python.org/3.12/library/http.client.html) |
| 7 và CN | Tổng hợp sơ đồ, kiến thức, ảnh và log; dừng server, kiểm tra cổng đóng và hoàn thiện Worklog. | 10/10/2026 | Chưa ghi nhận | [Template](https://github.com/thienluhoan/fcj-workshop-template) |


### Kết quả đạt được tuần 3:

Em tập trung vào hai câu hỏi: lưu lượng đi theo đường nào và thành phần nào đang gây lỗi. Mô hình CIDR/route/inbound và bài frontend–backend giúp em nối kiến thức mạng với phản hồi thực tế trên máy.

<!-- aws-real-images:start -->
#### Thao tác trên AWS: Đối chiếu VPC, subnet và địa chỉ mạng

Moở subnet mà EC2 của bài bổ sung sử dụng và đối chiếu với phần Instance summary. Subnet có CIDR 172.31.16.0/20, thuộc us-east-1c và VPC vpc-08f04b16c6194b389. Đây là subnet mặc định có sẵn trong tài khoản. Security group riêng của bài không có inbound rule; EC2 không được cấp public IPv4, dù subnet có route ra Internet.

![Subnet thực tế hiển thị CIDR, Availability Zone, VPC và route table.](/images/aws-real-practice-2026-11-29/week03-vpc-subnet.png)

Subnet thực tế hiển thị CIDR, Availability Zone, VPC và route table.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả. 
<!-- aws-real-images:end -->

#### 1. Kiến thức VPC, subnet và CIDR

VPC là mạng ảo được tách biệt về mặt logic cho tài khoản AWS. Subnet là một dải địa chỉ trong VPC, gắn với một Availability Zone. CIDR mô tả dải địa chỉ bằng địa chỉ mạng và độ dài tiền tố; hai subnet trong cùng VPC không được chồng lấn.

Bài tính dùng VPC 10.30.0.0/16, hai subnet 10.30.1.0/24 và 10.30.2.0/24. Cả hai nằm trong VPC và không chồng lấn. Chương trình cũng phát hiện đúng một dải chồng lấn và một dải nằm ngoài VPC: 5 kiểm tra CIDR đều đạt.

Mỗi dải /24 có 256 địa chỉ. Theo quy tắc subnet IPv4 thông thường của AWS, 5 địa chỉ được giữ lại, còn 251 địa chỉ có thể cấp. Các số này được tính trong script, không phải kiểm kê subnet thật.

![VPC và hai subnet trong mô hình học tập](/images/week-03-concepts/vpc-subnets.vi.svg)

Nguồn: [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), [Subnet CIDR](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html).

#### 2. Route table và đường đi của lưu lượng

Route table xác định đích mạng và nơi chuyển tiếp lưu lượng. Trong các ví dụ IPv4 này, route có tiền tố dài hơn được ưu tiên khi cùng khớp một địa chỉ đích.

kiểm tra 3 trường hợp: đích trong VPC chọn local; đích ngoài VPC ở bảng public chọn route Internet Gateway minh họa; bảng private chỉ có local nên không tìm thấy route cho đích ngoài VPC. Cả ba kết quả khớp mong đợi.

Đây là mô hình chọn route, chưa gửi gói tin qua VPC thật. Một default route tới IGW không tự chứng minh instance truy cập Internet được; còn phải kiểm tra địa chỉ IP và các lớp kiểm soát mạng phù hợp.

Nguồn: [Route table](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html), [Ưu tiên route](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html).

#### 3. Security group và luật inbound

Security group kiểm soát lưu lượng được phép đến và đi khỏi tài nguyên được gắn với nó. Source là nguồn lưu lượng; protocol là giao thức; port là cổng dịch vụ. Security group có trạng thái, còn bài dưới chỉ kiểm tra khớp luật inbound đơn giản.

| Tình huống trong mô hình | Kết quả |
| --- | --- |
| HTTP TCP 80 từ nguồn bất kỳ, có luật cho phép | Khớp luật cho phép. |
| SSH TCP 22 từ địa chỉ quản trị ví dụ | Khớp luật cho phép. |
| SSH TCP 22 từ địa chỉ khác | Không khớp luật cho phép. |
| TCP 3306 khi không có luật tương ứng | Không khớp luật cho phép. |

Bốn kiểm tra đều đạt. Các địa chỉ quản trị là địa chỉ ví dụ trong tài liệu, không phải IP thật của người dùng. Chưa áp dụng luật trên AWS hoặc firewall của máy; mô hình không đánh giá return traffic, NACL hay toàn bộ cơ chế security group.

Nguồn: [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html).

#### 4. Chạy frontend và backend trên máy

Chạy hai tiến trình riêng: frontend nhận yêu cầu từ trình duyệt, backend có đường dẫn /health trả JSON. Frontend chuyển /api/health tới backend rồi trả phản hồi cho trình duyệt. Hai tiến trình chỉ lắng nghe trên 127.0.0.1.

![Luồng frontend chuyển yêu cầu tới backend](/images/week-03-concepts/web-proxy.vi.svg)

![Ảnh trình duyệt nhận HTTP 200 và JSON từ backend](/images/week-03-practice/frontend-backend.png)

 Hai tiến trình loopback không tương đương hai subnet AWS. Đây là bài học nhỏ chuẩn bị cho việc tích hợp web sau này.

#### 5. Kiểm tra phản hồi, lỗi và cleanup

| Phép thử thật trên máy | Kết quả | Điều quan sát được |
| --- | --- | --- |
| GET / | 200 | Trả trang HTML đúng tiêu đề. |
| GET /api/health khi backend chạy | 200 | Nhận JSON service week3-backend, status ok. |
| GET /missing | 404 | Frontend chạy nhưng không có đường dẫn này. |
| GET /api/health sau khi dừng backend | 502 | Frontend còn chạy nhưng không gọi được backend. |

Cả bốn phép thử đạt kết quả mong đợi. Đã lưu log có nhãn frontend/backend để đối chiếu luồng yêu cầu. Sau bài, cả hai server kiểm tra đều dừng và cổng đã đóng. Phiên xem thử dùng để chụp ảnh cũng được dừng, kiểm tra lại từ bên ngoài tiến trình.
