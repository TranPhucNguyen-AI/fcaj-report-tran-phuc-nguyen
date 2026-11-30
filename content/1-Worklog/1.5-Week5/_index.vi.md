---
title: "Worklog Tuần 5"
date: 2026-10-19
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
aliases: ["/1-worklog/week-05/"]
---

Thời gian: 19/10/2026 đến 25/10/2026.

### Mục tiêu tuần 5:

- Hiểu vai trò CloudFront trong phân phối tài nguyên web từ một origin S3 riêng tư.
- Phân biệt HTTPS, cache, TTL và invalidation bằng bài thực hành trên máy.
- Chuẩn bị các điều kiện triển khai CloudFront/OAC, kiểm tra chi phí và ghi đúng phạm vi kết quả.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu CDN, origin, distribution và cache; chuẩn bị một trang HTML nhỏ. | 19/10/2026 | 19/10/2026 | [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) |
| 3 | Đối chiếu S3 REST origin, OAC và Block Public Access; kiểm tra lựa chọn chi phí trên Console. | 20/10/2026 | 20/10/2026 | [S3 origin/OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) |
| 4 | Thực hành HTTPS cục bộ với chứng chỉ localhost; kiểm tra chuyển HTTP sang HTTPS. | 21/10/2026 | 21/10/2026 | [HTTPS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) |
| 5 | Kiểm tra cache MISS/HIT và TTL trên máy; cập nhật nội dung origin, quan sát bản cũ và bản mới. | 22/10/2026 | 22/10/2026 | [Cache TTL](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) |
| 6 | Xóa cache trong bài lab, thử no-store và 404; đối chiếu log theo từng lớp. | 23/10/2026 | 23/10/2026 | [Invalidation](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html) |
| 7 và CN | Dừng server, kiểm tra cổng và khóa TLS tạm; lưu ảnh, sơ đồ và tổng hợp Worklog. | 24/10/2026 | 24/10/2026 | [Python TLS](https://docs.python.org/3.12/library/ssl.html) |


### Kết quả đạt được tuần 5:

Sau phần lưu file trên S3, em tìm hiểu cách nội dung được phân phối và lưu trong cache. Bài HTTPS/cache trên máy giúp em quan sát MISS, HIT và TTL; phần CloudFront/OAC được giữ rõ ở mức kiến thức và chuẩn bị cấu hình.

<!-- aws-real-images:start -->
#### Thao tác trên AWS: Xem lựa chọn CloudFront trên Console

Mở Create distribution và đọc màn hình Choose a plan trong tài khoản. Màn hình hiển thị các gói Free, Pro, Business, Premium và lựa chọn Pay as you go. Điều này ghi nhận việc xem điều kiện dịch vụ; chưa tạo distribution, chưa cấu hình OAC và chưa chứng minh cache HIT trên CloudFront. Kết quả cache cục bộ ở các mục vẫn được giữ riêng.

![Màn hình lựa chọn gói CloudFront; chưa xác nhận tạo tài nguyên.](/images/aws-real-practice-2026-11-29/week05-cloudfront-plan-review.png)

Màn hình lựa chọn gói CloudFront; chưa xác nhận tạo tài nguyên.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả. 
<!-- aws-real-images:end -->

#### 1. CloudFront, origin và OAC

CloudFront là CDN phân phối nội dung qua các vị trí edge. Origin là nơi giữ nội dung gốc; distribution chứa cấu hình phân phối. Cache có thể giảm số lần đọc lại từ origin khi nhiều yêu cầu dùng cùng một nội dung còn hiệu lực.

Với bài nối từ Week 4, cấu hình cần chuẩn bị là S3 bucket REST origin riêng tư, OAC luôn ký request và Block Public Access giữ bật. OAC không dùng với S3 website endpoint. Bucket policy phải giới hạn đúng distribution và tài khoản nguồn, thay vì mở bucket công khai.

![Mô hình kiến thức CloudFront với S3 riêng tư](/images/week-05-concepts/cloudfront-s3.vi.svg)

Sơ đồ là tài liệu học, chưa phải kiến trúc đã triển khai. Nguồn: [CloudFront Getting Started](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html), [S3 origin và OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html).

#### 2. Kiểm tra lựa chọn chi phí trên Console

Console hiển thị lựa chọn Free với nhãn $0/mo, còn access log có nhãn Access logs (Pro). Chưa xác nhận được phương án không có khoản phải trả thêm cho toàn bộ tính năng của bài, bao gồm log AWS, nên chưa tạo distribution hoặc chọn gói trả phí.

Tham khảo [giá CloudFront](https://aws.amazon.com/cloudfront/pricing/) theo gói và điều kiện tài khoản hiện tại.

#### 3. Website và HTTPS trên máy

Tạo một trang HTML nhỏ và chạy ba tiến trình loopback: HTTP redirect, HTTPS cache và HTTP origin. GET qua HTTP trả 301 tới địa chỉ HTTPS của bài. Client HTTPS xác minh chứng chỉ và hostname bằng chứng chỉ localhost được tin cậy riêng cho lần kiểm tra; không tắt kiểm tra TLS hoặc cài chứng chỉ vào trust store hệ thống.

![Trang HTML dùng trong bài cache](/images/week-05-practice/cache-demo.png)

Ảnh là bản xem file HTML qua server báo cáo. Kết quả HTTPS được đo riêng bằng client kiểm tra và lưu trong JSON/log; ảnh không phải website đã chạy trên CloudFront. Origin cục bộ dùng HTTP loopback; chưa kiểm tra HTTPS hoặc OAC giữa CloudFront và S3.

#### 4. Cache MISS/HIT, TTL và invalidation

Bài đặt TTL 2 giây. Lần đọc trang đầu tiên là MISS; lần tiếp theo là HIT và không tăng số lần đọc origin. Với version.json, sau khi origin đổi từ phiên bản 1 sang 2, cache vẫn trả phiên bản 1 trước khi hết TTL. Đợi hết TTL rồi đọc lại nhận phiên bản 2. Sau đó đổi origin sang 3 và xóa mục cache cục bộ; lần đọc kế tiếp nhận phiên bản 3.

![Các trạng thái cache trong bài cục bộ](/images/week-05-concepts/cache-states.vi.svg)

| Phép thử | Kết quả |
| --- | --- |
| HTTP chuyển sang HTTPS | 301 và Location đúng địa chỉ HTTPS của bài. |
| Trang đọc lần đầu | 200, MISS. |
| Trang đọc lần tiếp | HIT, không đọc origin thêm. |
| Đọc version ban đầu | Phiên bản 1, MISS. |
| Origin đổi nhưng TTL chưa hết | HIT, vẫn là phiên bản 1. |
| TTL hết | MISS, lấy phiên bản 2. |
| Xóa cache sau khi origin đổi | MISS, lấy phiên bản 3. |
| Hai lần đọc no-store | Đều BYPASS, có phản hồi mới từ origin. |
| Đường dẫn thiếu | 404, BYPASS trong bài. |
| Chứng chỉ và hostname TLS | Xác minh thành công. |

Cả 10 kiểm tra đều đạt. X-Lab-Cache là header tự đặt để quan sát bài học, không phải header thu được từ CloudFront. Mô hình chỉ dùng path làm cache key, không tái hiện toàn bộ cache policy, cookie, query string, revalidation hoặc error caching của CloudFront.

Nguồn: [TTL](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html), [Invalidation](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html).

#### 5. Cleanup và giới hạn kết quả

Dừng cả ba server và kiểm tra các cổng đã đóng. Khóa riêng TLS được tạo trong thư mục tạm ngoài báo cáo, đã xóa sau bài; chỉ chứng chỉ công khai được lưu cùng đầu ra. Không thay trust store hệ thống, tạo tài nguyên AWS.

Kiểm tra HTTPS/cache trên máy và chuẩn bị kiến thức CloudFront/OAC. Chưa có URL cloudfront.net, phép thử direct-origin rejection, invalidation AWS hoặc access log CloudFront thật.

