---
title: "Worklog Tuần 1"
date: 2026-09-21
weight: 1
chapter: false
pre: " <b> 1.1. </b> "
aliases: ["/1-worklog/week-01/"]
---

Thời gian: 21/09/2026 đến 27/09/2026.

### Mục tiêu tuần 1:

- Làm quen với chương trình First Cloud AI Journey và cách ghi báo cáo thực tập.
- Tìm hiểu nền tảng AWS, AWS Management Console và bảo mật tài khoản.
- Chuẩn bị công cụ học tập để từng bước đưa dự án flash sale lên AWS.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu chương trình FCAJ và yêu cầu báo cáo. Xác định mục tiêu học tập cá nhân; tạo thư mục lưu ghi chú và minh chứng. | 21/09/2026 | 21/09/2026 | [FCAJ](https://hcm-rules.awsfcaj.com/), [Template báo cáo](https://github.com/thienluhoan/fcj-workshop-template) |
| 3 | Lên văn phòng và tìm hiểu Cloud Computing và các nhóm dịch vụ AWS: Compute, Storage, Networking, Database. Phân biệt Region và Availability Zone. | 22/09/2026 | 22/09/2026 | [Tổng quan AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html), [Region/AZ](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html) |
| 4 | Làm quen giao diện AWS Management Console: tìm dịch vụ, chọn Region. Xem Free Tier và thông tin chi phí trong Billing. | 23/09/2026 | 23/09/2026 | [AWS Console](https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/getting-started.html), [Free Tier](https://aws.amazon.com/free/) |
| 5 | Phân biệt root user, IAM user và IAM role. Kiểm tra MFA của root; tìm hiểu nguyên tắc cấp quyền tối thiểu. | 24/09/2026 | 24/09/2026 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [Bảo mật root](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html) |
| 6 | Kiểm tra Git và AWS CLI. Kiểm tra phiên bản CLI; đặt và đọc lại cấu hình Region/output cục bộ. | 25/09/2026 | 25/09/2026 | [Cài đặt AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html), [Cấu hình CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html) |
| 7 và CN | Tham gia sự kiện Buildrathon Kickoff: Code the Future with CMC Global và ôn tập các khái niệm đã học. Tổng hợp ghi chú, lưu minh chứng và cập nhật Worklog Tuần 1. | 26/09/2026 | 26/09/2026 | Ghi chú học tập |


### Kết quả đạt được tuần 1:

Ở nội dung đầu tiên, em tập trung làm quen với AWS và chuẩn bị môi trường học tập. Em dùng ghi chú cùng kết quả kiểm tra Console, MFA, Git và CLI để phân biệt kiến thức nền với thao tác quản lý tài khoản.

<!-- aws-real-images:start -->
#### Kiểm tra MFA trên IAM

Security credentials được mở để kiểm tra tài khoản. Console ghi nhận một thiết bị MFA loại Virtual, tên Authapp. Bước này kiểm tra trạng thái đang có, không tạo thêm MFA.

![IAM hiển thị một thiết bị MFA của tài khoản 444301506879.](/images/aws-real-practice-2026-11-29/week01-root-mfa.png)

IAM hiển thị một thiết bị MFA của tài khoản 444301506879.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả.
<!-- aws-real-images:end -->

#### 1. Chuẩn bị ghi chú và báo cáo

Từ hướng dẫn học theo từng ngày và nơi lưu ghi chú, ảnh, đầu ra của các câu lệnh. Worklog giữ ba phần của template: mục tiêu, công việc và kết quả. Cách ghi thống nhất là nêu việc đã làm, kết quả quan sát được và minh chứng đi kèm.

#### 2. Kiến thức nền tảng AWS

AWS cung cấp tài nguyên công nghệ qua dịch vụ đám mây, có thể sử dụng theo nhu cầu. Bốn nhóm dịch vụ được ghi chú như sau:

| Nhóm | Cách hiểu cơ bản |
| --- | --- |
| Compute | Tài nguyên tính toán để chạy ứng dụng. |
| Storage | Lưu file và dữ liệu. |
| Networking | Kết nối và kiểm soát lưu lượng mạng. |
| Database | Lưu trữ và truy vấn dữ liệu của ứng dụng. |

Region là khu vực địa lý của AWS. Trong một Region có nhiều Availability Zone, là các vị trí tách biệt với nhau. Region và AZ là hai cấp khác nhau, không phải hai tên gọi của cùng một nơi.

![Sơ đồ minh họa một Region chứa các Availability Zone tách biệt](/images/week-01-concepts/region-az.vi.svg)

Sơ đồ giúp phân biệt Region với các AZ bên trong Region.

Nguồn: [Tổng quan AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html), [Region và AZ](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html).

#### 3. Làm quen Console và thông tin chi phí

 IAM Dashboard và Console EC2 đươc dùng để tìm hiểu chi tiết hơn. IAM hiển thị Global; EC2 hiển thị Asia Pacific (Singapore), mã ap-southeast-1. Khi làm việc với dịch vụ theo Region, cần kiểm tra đúng Region trước khi xem tài nguyên.

Free Tier có 5 ưu đãi đang được sử dụng, chưa có ưu đãi nào ở hoặc vượt hạn mức hiển thị. Hạn mức Free Tier, credit và tổng hóa đơn là những thông tin khác nhau; không lấy một màn hình Free Tier để kết luận toàn bộ tài khoản không phát sinh phí.

![ảnh Region trên Console](/images/week-01-checks/2026-11-27/console-region.png)

#### 4. Danh tính và bảo mật tài khoản

Kiểm tra IAM Dashboard: root có MFA và không có access key đang hoạt động. MFA đã được bật từ trước; buổi này chỉ kiểm tra trạng thái.

Root là danh tính chủ tài khoản, có quyền rất rộng. IAM user là danh tính được tạo trong tài khoản và được cấp quyền. IAM role là vai trò có bộ quyền để người dùng hoặc dịch vụ đảm nhận, nhận credential tạm thời cho phiên làm việc. Nguyên tắc quyền tối thiểu là chỉ cấp những quyền cần cho công việc.

![Sơ đồ so sánh root, IAM user và IAM role](/images/week-01-concepts/iam-identities.vi.svg)

Sơ đồ tóm tắt sự khác nhau giữa ba loại danh tính.

Nguồn kiến thức: [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [IAM role](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html).

![ảnh MFA](/images/week-01-checks/2026-11-27/root-mfa.png)

![ảnh root access key](/images/week-01-checks/2026-11-27/root-access-keys.png)

#### 5. Kiểm tra Git và AWS CLI

Đã chạy bốn lệnh kiểm tra công cụ và cấu hình cục bộ:

| Nội dung | Kết quả |
| --- | --- |
| Phiên bản Git | 2.45.1.windows.1 |
| Phiên bản AWS CLI | 2.42.4 |
| Region của profile fcaj-week1 | ap-southeast-1 |
| Định dạng kết quả | json |

Git dùng để quản lý thay đổi mã nguồn; AWS CLI dùng để thao tác với AWS bằng lệnh. Profile gom các thiết lập cho một môi trường; đặt Region và output chưa đồng nghĩa đã đăng nhập AWS.

Cả bốn lệnh chạy thành công. Vướng mắc là lệnh aws chưa có trong PATH, nên dùng đường dẫn đầy đủ tới file CLI trong workspace. Buổi này chưa kiểm tra đăng nhập hoặc gọi API tài khoản.
