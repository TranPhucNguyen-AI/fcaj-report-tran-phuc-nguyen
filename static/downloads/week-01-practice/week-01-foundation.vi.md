# Week 1 — nền tảng và công cụ

Thời gian trong lộ trình: 21–27/09/2026. Học từng phần nhỏ; chưa triển khai tài nguyên AWS trong nội dung này.

## 21/09 — chuẩn bị

Đọc mục giới thiệu FCAJ và xem cấu trúc báo cáo. Tạo thư mục ghi chú, ảnh và file kiểm tra. Viết 2–3 mục tiêu cá nhân cho kỳ thực tập.

## 22/09 — AWS và Region/AZ

Đọc tổng quan Cloud/AWS. Ghi mỗi nhóm Compute, Storage, Networking và Database một dòng mô tả. Giải thích bằng lời của bạn Region khác Availability Zone ở đâu.

## 23/09 — Console và chi phí

Mở Console, dùng ô tìm kiếm để mở một dịch vụ. Quan sát bộ chọn Region. Mở Billing/Free Tier để xem thông tin đang hiển thị; phân biệt hạn mức, credit và hóa đơn. Chỉ xem, không tạo tài nguyên hoặc đổi plan.

## 24/09 — IAM và MFA

Mở IAM Dashboard; ghi trạng thái MFA và root access key. Đọc về root, IAM user, role và quyền tối thiểu. Nếu MFA đã bật thì ghi “đã kiểm tra đang bật”, không ghi là vừa bật mới.

## 25/09 — công cụ

Mở PowerShell tại thư mục `fcaj-report-tran-phuc-nguyen`, chạy:

```powershell
git --version
& "..\.tools\aws-cli-v2\Amazon\AWSCLIV2\aws.exe" --version
Get-Content .\submission\week-01-practice\aws-config
```

Ghi lại phiên bản hai công cụ và hai giá trị Region/output trong file. Chưa cần tạo access key hoặc kết nối API tài khoản. Đường dẫn CLI trên dùng bản đã chuẩn bị trong workspace hiện tại.

## 26–27/09 — tổng hợp

Viết 3–5 câu điều đã hiểu; lưu đầu ra lệnh, ảnh phù hợp và đường dẫn nguồn. Điền ngày hoàn thành theo thao tác thực tế.

Nguồn: [AWS overview](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html), [Regions/AZs](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html), [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html).
