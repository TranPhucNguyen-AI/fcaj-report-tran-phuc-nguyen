# Ghi chú Region, AZ và danh tính AWS

Ngày tổng hợp: 27/11/2026. Trợ lý viết từ tài liệu AWS; phần muốn làm rõ thêm do sinh viên xác nhận trong cuộc trao đổi cùng ngày.

## Region và Availability Zone

Region là một khu vực địa lý của AWS. Trong buổi kiểm tra, Console EC2 hiển thị Singapore, mã ap-southeast-1. Mỗi Region có nhiều Availability Zone, là những vị trí được tách biệt với nhau trong Region đó. Vì vậy, chọn Region và chọn AZ là hai việc khác nhau. Buổi này mới kiểm tra Region trên Console, chưa triển khai tài nguyên hoặc kiểm tra từng AZ.

Nguồn: [AWS Regions and Availability Zones](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html).

## Root, IAM user và IAM role

Root là danh tính chủ tài khoản AWS, có quyền rất rộng. Cần bảo vệ root và tránh dùng cho công việc thường ngày.

IAM user là một danh tính được tạo trong tài khoản. Quyền được cấp cho user quyết định user có thể làm gì; tạo user không có nghĩa là user tự có quyền quản trị. User có thể có mật khẩu hoặc access key dài hạn nếu được cấu hình.

IAM role là một danh tính có bộ quyền để người dùng hoặc dịch vụ đảm nhận khi cần. Role không có mật khẩu hoặc access key dài hạn như user; bên đảm nhận role nhận thông tin xác thực tạm thời cho phiên làm việc.

Ví dụ gần với flash sale: nếu sau này dùng Lambda xử lý một phần backend, hàm có thể dùng execution role với quyền phù hợp để gọi dịch vụ khác. Không đưa thông tin root vào mã nguồn của website. Đây là ví dụ để phân biệt, chưa phải kiến trúc đã triển khai của dự án.

Nguồn: [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [Root best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html).

## Điều còn cần làm rõ

Sinh viên cho biết muốn hiểu rõ hơn sự khác nhau giữa root, IAM user và IAM role. Bước tiếp theo là tự lấy một ví dụ cho mỗi loại danh tính và giải thích vì sao backend nên dùng quyền phù hợp thay vì quyền root. Chưa ghi nhận sinh viên đã tự giải thích đúng hoặc thực hành tạo/assume role.

## Chạy lại phần công cụ

Từ thư mục fcaj-report-tran-phuc-nguyen, chạy trong PowerShell:

```powershell
python tools/check-week1-local.py --operator student
```

Lệnh chỉ kiểm tra Git, phiên bản CLI và Region/output trong cấu hình riêng. Không đăng nhập, không tạo credential hoặc gọi API tài khoản. Kết quả được lưu theo ngày thực hiện; file của lần chạy cùng ngày sẽ được cập nhật.
