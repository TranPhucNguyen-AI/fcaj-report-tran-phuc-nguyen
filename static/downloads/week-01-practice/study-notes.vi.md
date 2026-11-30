# Ghi chú nhập môn cho Week 1

Biên soạn bởi trợ lý ngày 27/11/2026 từ các nguồn bên dưới. Đây là tài liệu học, không chứng nhận sinh viên đã học hoặc hiểu.

| Chủ đề | Nội dung và ví dụ |
|---|---|
| Compute | EC2 cung cấp máy chủ ảo; cần chọn cấu hình, hệ điều hành, mạng và ổ đĩa. |
| Storage | S3 lưu object trong bucket; EBS là lưu trữ block dùng với EC2. |
| Networking / Database | VPC tổ chức mạng; RDS là một ví dụ dịch vụ cơ sở dữ liệu quan hệ được quản lý. Hai dịch vụ này chưa được triển khai trong buổi này. |
| Region / AZ | Region là khu vực địa lý; AZ là vị trí cô lập trong một Region. Singapore có mã ap-southeast-1; một Region có nhiều AZ. |
| IAM | Xác thực là xác định danh tính; phân quyền quyết định hành động được phép. Root cần được bảo vệ; ưu tiên danh tính và quyền phù hợp cho công việc thường ngày. |
| MFA | Thêm yếu tố xác thực ngoài mật khẩu. Dashboard trong buổi kiểm tra đã có MFA; không phải vừa bật mới. |
| Trách nhiệm chung | AWS bảo vệ hạ tầng nền. Với EC2, khách hàng quản lý bản vá hệ điều hành khách, ứng dụng và cấu hình security group. Với S3, khách hàng vẫn quản lý dữ liệu và quyền truy cập. |

## EC2 trước khi thực hành

- AMI: mẫu hệ điều hành/phần mềm dùng để khởi tạo instance.
- Instance type: cấu hình tài nguyên tính toán; phải đối chiếu giá và ưu đãi hiện hành.
- EBS: ổ đĩa block; volume chưa xóa có thể tiếp tục phát sinh phí dù instance đã dừng.
- Security group: kiểm soát lưu lượng; nếu dùng SSH chỉ cho nguồn phù hợp, không mặc định mở cho toàn Internet.
- Key pair: AWS giữ public key; người dùng bảo vệ private key. Chưa tạo key pair trong buổi này.
- SSH: cách kết nối shell; chưa có bằng chứng kết nối EC2 thành công.
- Elastic IP/public IPv4, EBS, lưu lượng và instance cần được tính chi phí riêng khi lập lab. Chưa chạy EC2, gắn EBS hoặc cấp Elastic IP.

## CLI đã thực hiện

AWS CLI được trích xuất cục bộ từ gói chính thức có chữ ký hợp lệ. Đã chạy `aws --version`, đặt và đọc lại Region/output trong file cấu hình riêng của bài. Đã tạo JSON đầu vào bằng `aws ec2 describe-instances --generate-cli-skeleton input`; bước này không gọi AWS và không kiểm tra quyền tài khoản. Chưa cấu hình đăng nhập, chưa tạo access key và chưa gọi API có xác thực.

## Tự trả lời để hoàn thiện kết quả học tập

1. Bucket khác object ở đâu?
2. Vì sao đọc S3 trong phiên đã đăng nhập có thể thành công nhưng GET không xác thực trả 403?
3. Vì sao IAM hiển thị Global còn EC2 có lựa chọn Region?
4. Vì sao dừng EC2 chưa đủ để khẳng định hết chi phí?
5. Bạn đã tự thực hiện bước nào và gặp lỗi gì?

## Nguồn

- https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- https://aws.amazon.com/compliance/shared-responsibility-model/
- https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html
- https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html
- https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html
- https://aws.amazon.com/vpc/pricing/
- https://aws.amazon.com/ebs/pricing/
- https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html
