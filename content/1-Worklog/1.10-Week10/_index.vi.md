---
title: "Worklog Tuần 10"
date: 2026-11-23
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
aliases: ["/1-worklog/week-10/"]
---

Thời gian: 23/11/2026 đến 29/11/2026.

### Mục tiêu tuần 10:

- Học Amazon SQS để hiểu cách chuyển công việc từ Lambda tiếp nhận đơn sang Lambda worker trong FLASHRUSH. Phân biệt xử lý đồng bộ với bất đồng bộ và việc tiếp nhận yêu cầu với kết quả xử lý cuối.
- Tìm hiểu message, visibility timeout, retry, Dead-Letter Queue và xử lý trùng. Nối phần này với conditional write và transaction của DynamoDB đã học ở Week 9.
- Học Hugo để chủ động cập nhật website báo cáo: cấu trúc thư mục, Markdown, front matter, ảnh, liên kết và nội dung Việt–Anh. Biết chạy xem trước, build và kiểm tra trang sau khi sửa.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu queue, producer, consumer và xử lý bất đồng bộ; rà luồng tiếp nhận đơn của FLASHRUSH. | 23/11/2026 | 23/11/2026 | README dự án, [Lambda với SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html) |
| 3 | Đọc event Records, body, messageId và cách worker trả batchItemFailures; đối chiếu xử lý lại message. | 24/11/2026 | 24/11/2026 | backend/app.py, [Partial batch response](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html) |
| 4 | Lên văn phòng và học visibility timeout, retry và DLQ; phân biệt message lỗi với yêu cầu hết hàng. | 25/11/2026 | 25/11/2026 | [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html), [SQS DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) |
| 5 | Tìm hiểu cấu trúc Hugo, config.toml, content, static, layouts và theme; đọc cấu hình report. | 26/11/2026 | 26/11/2026 | Mã nguồn report, [Hugo](https://gohugo.io/getting-started/directory-structure/) |
| 6 | Biên soạn trang Week 10 bằng Markdown, front matter, bảng và sơ đồ; đồng bộ bản Việt–Anh. | 27/11/2026 | 27/11/2026 | [Front matter](https://gohugo.io/content-management/front-matter/), [Multilingual](https://gohugo.io/content-management/multilingual/) |
| 7 và CN | Chạy nhóm test worker có sẵn; build report, kiểm tra menu, liên kết, hình ảnh và giao diện. | 28/11/2026 | 28/11/2026 | backend/test_app.py, [Hugo server](https://gohugo.io/commands/hugo_server/) |

### Kết quả đạt được tuần 10:

Em chia nội dung thành hai phần: xử lý công việc qua SQS/Lambda và biên soạn website báo cáo bằng Hugo. Năm test messaging cùng bản build report giúp em liên hệ kiến thức với kết quả có thể kiểm tra trên máy.

<!-- aws-real-images:start -->
#### Thác trên AWS: Kiểm tra SQS gọi Lambda worker

Tạo một SQS Standard queue dùng SSE-SQS, nối với Lambda worker qua event source mapping. Bảng Lambda triggers ghi nhận một trigger; log worker xác nhận đơn và dữ liệu DynamoDB khớp kết quả. Worker bật ReportBatchItemFailures. Bài bổ sung chỉ kiểm tra một đơn thành công; chưa kiểm thử tải, DLQ hoặc redrive trên AWS. Phần Hugo ở dưới là công việc build website báo cáo trên máy.

![Queue SQS thực tế có một Lambda trigger.](/images/aws-real-practice-2026-11-29/week10-sqs-lambda-trigger.png)

Queue SQS thực tế có một Lambda trigger.

![Kết quả worker sau khi nhận thông điệp SQS: đơn CONFIRMED.](/images/aws-real-practice-2026-11-29/week07-cloudwatch-worker-log.png)

Kết quả worker sau khi nhận thông điệp SQS: đơn CONFIRMED.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả.
<!-- aws-real-images:end -->

#### 1. Hiểu vai trò hàng đợi trong xử lý đơn

Producer gửi công việc vào queue, consumer nhận để xử lý. Trong luồng đang học, Lambda tiếp nhận kiểm tra yêu cầu mua và gửi message; worker xử lý ở bước sau. Nhờ tách hai phần, giao diện có thể nhận thông báo đang chờ thay vì coi việc gửi request là đã mua thành công.

| Khái niệm | Cách hiểu trong bài |
| --- | --- |
| Queue | Nơi giữ message chờ được xử lý. |
| Producer | Thành phần tạo và gửi message. |
| Consumer | Thành phần nhận và xử lý message. |
| Message | Dữ liệu mô tả công việc, chẳng hạn mã đơn và thông tin cần đối chiếu. |
| HTTP 202 | Yêu cầu được tiếp nhận theo điều kiện của API; cần đọc trạng thái đơn để biết kết quả cuối. |

![Luồng học tập từ tiếp nhận đơn qua SQS đến worker](/images/week-10-concepts/queue-flow.vi.svg)

Sơ đồ minh họa luồng xử lý, lược bớt các thành phần khác của dự án.

Nguồn học: [Lambda và SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html).

#### 2. Phân biệt visibility timeout, retry và DLQ

Khi consumer nhận message, message chưa bị xóa mà tạm ẩn trong visibility timeout. Nếu chưa được xử lý/xóa thành công trước khi hết thời gian đó, message có thể được nhận lại. Đây là lý do không thể giả định một message chỉ được xử lý đúng một lần.

| Nội dung | Điều cần nắm |
| --- | --- |
| Visibility timeout | Khoảng thời gian message tạm ẩn sau khi được nhận. |
| Retry | Thử xử lý lại khi có lỗi; cần phân biệt lỗi tạm thời và dữ liệu sai. |
| Dead-Letter Queue | Giữ các message được chuyển sang theo redrive policy để kiểm tra và xử lý. |
| Idempotency | Nhận lại cùng công việc không gây trừ kho hoặc cập nhật nghiệp vụ lặp ngoài ý muốn. |

DLQ không tự sửa lỗi. Cần đọc nguyên nhân, sửa dữ liệu hoặc code phù hợp rồi mới tính đến xử lý lại. Đơn hết hàng là kết quả nghiệp vụ, còn message sai cấu trúc hoặc lỗi dịch vụ là vấn đề xử lý; hai trường hợp cần được phân biệt.

Tuần này đã đọc cơ chế DLQ và đối chiếu code; chưa thực hiện chuyển message qua DLQ/redrive trên AWS.

Nguồn học: [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html), [Dead-Letter Queue](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html).

#### 3. Học Lambda worker qua bộ test hiện có

Worker đọc danh sách Records, lấy body của từng record rồi gọi phần xử lý đơn. Khi một record lỗi, code trả messageId tương ứng trong batchItemFailures. Với tích hợp Lambda–SQS, partial batch response cần được bật ở event source mapping để phản hồi đó có tác dụng.

Đã chạy 5 test sẵn có bằng Moto với thông tin AWS giả dành riêng cho test:

| Tình huống | Kết quả quan sát |
| --- | --- |
| Gửi message bị timeout, sau đó thử lại | Giữ cùng một đơn; lần gửi lại có thể tiếp nhận thành công. |
| Message đã được nhận nhưng mất phản hồi xác nhận gửi | Sau phục hồi và xử lý, stock mẫu từ 10 còn 9. |
| Đã có lease hoặc vượt giới hạn lần gửi | Test kiểm tra ngăn gửi lại không phù hợp đạt. |
| Body message không hợp lệ | Worker trả mã message lỗi trong batchItemFailures. |
| 100 yêu cầu mẫu và xử lý lại đơn đã hoàn tất | Trong mô phỏng: 10 CONFIRMED, 90 OUT_OF_STOCK, stock cuối 0; xử lý lại không trừ thêm. |

Cả 5 test đều đạt. Phép thử 100 yêu cầu chạy theo bộ test hiện có, không phải benchmark tải đồng thời hoặc kết quả trên AWS thật. Các cấu hình visibility timeout, DLQ và event source mapping vẫn cần kiểm tra riêng khi triển khai.

Nguồn học: [Xử lý lỗi và partial batch response](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html).

#### 4. Hiểu Hugo và cấu trúc website báo cáo

Hugo tạo website tĩnh từ nội dung và template. Khi sửa Markdown, Hugo kết hợp nội dung với cấu hình, layout và theme để tạo trang HTML. Website báo cáo dùng Hugo; backend nghiệp vụ FLASHRUSH vẫn là phần riêng.

| Vị trí trong report | Vai trò |
| --- | --- |
| content/ | Các trang Worklog, Proposal, Workshop và nội dung báo cáo. |
| static/ | Ảnh và tệp tải xuống được đưa vào website. |
| layouts/ | Template/partial tùy chỉnh cách hiển thị. |
| themes/ | Theme hugo-theme-learn và giao diện workshop. |
| config.toml | Ngôn ngữ, baseURL, theme, menu và các thiết lập website. |
| public/ | Đầu ra website sau khi build; nội dung chính cần sửa nằm ở tệp nguồn. |

Report hiện dùng Hugo Extended 0.134.3. Đã đọc cấu hình hai ngôn ngữ và cách theme hiển thị danh sách tuần, breadcrumb, nút trước/sau và các trang đã xem.

![Quy trình từ Markdown và cấu hình đến website tĩnh](/images/week-10-concepts/hugo-flow.vi.svg)

Nguồn học: [Cấu trúc thư mục Hugo](https://gohugo.io/getting-started/directory-structure/).

#### 5. Biên soạn nội dung, front matter và hai ngôn ngữ

Đã bổ sung nội dung vào content/1-Worklog/1.10-Week10/. Bản tiếng Anh dùng _index.md; bản tiếng Việt dùng _index.vi.md, theo cấu hình mặc định của report. Hai bản giữ cùng chủ đề, thứ tự mục và ý nghĩa kết quả.

| Nội dung học | Áp dụng trên trang |
| --- | --- |
| title | Đặt tiêu đề hiển thị của Week 10. |
| weight | Giữ tuần 10 sau tuần 9 và trước tuần 11 trong theme hiện tại. |
| date | Gắn ngày cho nội dung; không thay thế nhật ký thực hiện. |
| aliases | Giữ đường dẫn cũ chuyển tới trang hiện tại. |
| Markdown | Viết đề mục, bảng công việc, bảng kiến thức, ảnh và liên kết nguồn. |

Các sơ đồ được đặt trong static/images/week-10-concepts/ rồi tham chiếu từ Markdown. Liên kết sang Workshop dùng relref để Hugo xác định trang theo ngôn ngữ. Khi đổi nội dung cần kiểm tra cả hai bản, tránh một bản vẫn giữ đề mục cũ hoặc liên kết sai.

Nguồn học: [Front matter](https://gohugo.io/content-management/front-matter/), [nội dung đa ngôn ngữ](https://gohugo.io/content-management/multilingual/).
