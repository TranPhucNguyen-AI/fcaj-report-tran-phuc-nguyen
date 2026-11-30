---
title: "Worklog Tuần 9"
date: 2026-11-16
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
aliases: ["/1-worklog/week-09/"]
---

Thời gian: 16/11/2026 đến 22/11/2026.

### Mục tiêu tuần 9:

- Học sâu hơn về Amazon DynamoDB sau bài CRUD ở Week 6, gắn với dữ liệu sản phẩm, đợt sale và đơn hàng trong FLASHRUSH.
- Hiểu table, item, attribute, partition key và sort key; biết xác định nhu cầu đọc dữ liệu trước khi chọn cách tổ chức key. Phân biệt GetItem, Query và Scan.
- Tìm hiểu cách Lambda đọc/ghi DynamoDB, sử dụng conditional write và transaction để kiểm soát dữ liệu. Tiếp tục phần việc Lambda/API được giao, phối hợp với phần dữ liệu của dự án.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Ôn dữ liệu quan hệ và NoSQL; tìm hiểu table, item, attribute; rà dữ liệu sản phẩm, campaign và đơn hàng. | 16/11/2026 | 16/11/2026 | [DynamoDB cơ bản](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html), tài liệu dự án |
| 3 | Học partition key, sort key và access pattern; đối chiếu key trong template của FLASHRUSH. | 17/11/2026 | 17/11/2026 | Template hạ tầng, tài liệu thiết kế dữ liệu |
| 4 | Phân biệt GetItem, Query, Scan và phân trang; đọc các thao tác lấy sản phẩm, campaign và đơn trong backend. | 18/11/2026 | 18/11/2026 | [Query](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Scan](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html), backend/app.py |
| 5 | Tìm hiểu cấu hình Lambda kết nối bảng, dữ liệu đầu vào/đầu ra và execution role; rà luồng API đọc/ghi. | 19/11/2026 | 19/11/2026 | Tài liệu backend, [biến môi trường Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html) |
| 6 | Học ghi có điều kiện và transaction; đối chiếu tạo đơn không ghi đè, trừ kho và cập nhật trạng thái. | 20/11/2026 | 20/11/2026 | [Condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [Transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) |
| 7 và CN | Tham gia sự kiện AWS Student Community Day Vietnam 2026 và chạy nhóm test dữ liệu có sẵn; tổng hợp kiến thức, lỗi thường gặp và phần cần phối hợp khi tích hợp. | 21/11/2026 | Chưa ghi nhận | backend/test_app.py, ghi chú học tập |


### Kết quả đạt được tuần 9:

Em học sâu hơn về dữ liệu để hiểu phần Lambda/API cần đọc và ghi những gì. Việc đối chiếu Products, Campaigns, Orders và năm test dữ liệu có sẵn giúp em nối key, access pattern, conditional write và transaction với luồng đơn hàng.

<!-- aws-real-images:start -->
#### Tác trên AWS: Đọc dữ liệu sau xử lý trên DynamoDB

Tạo một bảng DynamoDB on-demand dành riêng cho bài bổ sung, partition key id kiểu String. Sau một đơn thử, Explore items trả hai item: order-40260ff5 có status CONFIRMED, product-001 có stock 9 so với giá trị ban đầu 10. Worker cập nhật tồn kho và trạng thái đơn trong một transaction có điều kiện. Đây là bảng bài học đơn giản, không phải cấu trúc bảng của dự án.

![Explore items hiển thị đơn CONFIRMED và tồn kho còn 9.](/images/aws-real-practice-2026-11-29/week09-dynamodb-items.png)

Explore items hiển thị đơn CONFIRMED và tồn kho còn 9.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả.
<!-- aws-real-images:end -->

#### 1. Hiểu các thành phần dữ liệu trong DynamoDB

Ở cơ sở dữ liệu quan hệ, dữ liệu thường được tổ chức theo bảng với schema và quan hệ giữa các bảng. DynamoDB dùng mô hình key-value/document; trong bài này cần chú ý cách lấy dữ liệu theo key và nhu cầu truy cập của ứng dụng.

Table chứa các item; mỗi item có các attribute. Primary key xác định duy nhất một item trong bảng. Ví dụ minh họa một sản phẩm có productId, name, price và stock; một đơn có orderId, productId, quantity và status.

| Nhóm dữ liệu trong dự án | Nội dung chính | Key đã đối chiếu |
| --- | --- | --- |
| Products | Sản phẩm, giá, tồn kho và thông tin hiển thị. | productId |
| Campaigns | Đợt sale, khoảng thời gian và giới hạn mua. | campaignId |
| Orders | Yêu cầu mua, số lượng và trạng thái xử lý. | orderId |

Xác định ba nhóm dữ liệu này trong template và phần backend. Các bảng khác của dự án sẽ được xem khi cần cho chức năng được giao.

![Mô hình dữ liệu học tập của sản phẩm, campaign và đơn hàng](/images/week-09-concepts/database-model.vi.svg)

Sơ đồ lược bớt các thành phần khác để tập trung vào phần dữ liệu đang học.

Nguồn học: [Thành phần cốt lõi DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html).

#### 2. Chọn key từ nhu cầu đọc dữ liệu

Partition key là một phần của primary key. Bảng có thể chỉ dùng partition key hoặc dùng thêm sort key; với key ghép, cặp partition key và sort key xác định một item. Không phải bảng nào cũng cần sort key.

Các bảng Products, Orders và Campaigns đã rà đều dùng một key đơn. Kiến thức sort key được học để hiểu cách nhóm và sắp xếp item có cùng partition key; không tự đổi schema của các bảng hiện có.

| Nhu cầu của ứng dụng | Điều cần xác định khi thiết kế |
| --- | --- |
| Xem một sản phẩm theo mã | Có productId để đọc trực tiếp item. |
| Xem trạng thái một đơn | Có orderId và kiểm tra quyền đọc đơn ở backend. |
| Liệt kê đơn của một người dùng | Cần mô hình key hoặc index phục vụ nhu cầu này; không coi mọi truy vấn là đọc theo orderId. |
| Xem các đợt sale | Cần biết điều kiện lọc và cách danh sách được lấy hiện tại. |

Điểm học được là phải hỏi “ứng dụng cần đọc dữ liệu như thế nào?” trước khi chọn key hoặc thêm index. Không chỉ tạo đủ các trường rồi dùng Scan cho mọi màn hình.

#### 3. Phân biệt GetItem, Query và Scan

Đã đọc cách backend dùng GetItem cho dữ liệu theo mã và Scan cho một số danh sách. Phần Query được đối chiếu với tài liệu để hiểu khi nào có thể dùng và điều kiện key cần cung cấp.

| Thao tác | Cách hiểu | Lưu ý |
| --- | --- | --- |
| GetItem | Đọc một item bằng đầy đủ primary key. | Nếu key ghép thì cần cả partition key và sort key. |
| Query | Đọc các item có cùng giá trị partition key trong bảng hoặc index được chọn. | Có thể thêm điều kiện sort key nếu cấu trúc đó có sort key. |
| Scan | Đọc qua các item của bảng hoặc index. | Cần cân nhắc khi dữ liệu tăng, không xem là cách thay thế mọi Query. |

Query không phải tìm tùy ý theo bất kỳ attribute nào. FilterExpression cũng không biến Scan thành Query: việc lọc diễn ra sau phần dữ liệu được đọc. Khi kết quả có LastEvaluatedKey cần đọc tiếp trang, tránh coi trang đầu là toàn bộ dữ liệu.

Nguồn học: [Query](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Scan và phân trang](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html).

#### 4. Nối kiến thức dữ liệu với phần Lambda/API

Trong mã hiện có, Lambda lấy tên bảng từ cấu hình PRODUCTS_TABLE, ORDERS_TABLE và CAMPAIGNS_TABLE. Cấu hình cho biết tài nguyên cần gọi; execution role quyết định Lambda được phép làm những thao tác nào với tài nguyên đó.

| Luồng công việc | Phần cần hiểu và phối hợp |
| --- | --- |
| Đọc sản phẩm | API nhận mã, Lambda đọc item và trả dữ liệu phù hợp cho frontend. |
| Tiếp nhận đơn | Kiểm tra productId, quantity, đợt sale và dữ liệu cần lưu trước khi ghi đơn. |
| Đọc trạng thái đơn | Đọc theo orderId, kiểm tra điều kiện truy cập và trả trạng thái. |
| Xử lý lỗi dữ liệu | Phân biệt không tìm thấy item, vi phạm điều kiện ghi và lỗi dịch vụ để xử lý phù hợp. |

Phần được giao vẫn tập trung vào Lambda, API Gateway và S3. Học database giúp hiểu đầu vào/đầu ra của backend và phối hợp đúng với dữ liệu. S3 tiếp tục lưu tài nguyên tĩnh; dữ liệu sản phẩm, tồn kho và đơn hàng đi qua API/backend.

#### 5. Hiểu conditional write và transaction qua bài kiểm tra

Conditional write chỉ thực hiện thao tác khi điều kiện dữ liệu thỏa mãn. Trong phần mã đã rà, attribute_not_exists(orderId) được dùng khi tạo đơn để tránh ghi đè item cùng key; cập nhật tồn kho có điều kiện kiểm tra số lượng còn lại.

Transaction gom nhiều thao tác dữ liệu theo nguyên tắc cùng thành công hoặc cùng thất bại. Trong luồng worker đang học, việc trừ stock và chuyển đơn từ PENDING sang CONFIRMED được đặt trong cùng transaction. Cần phân biệt không đủ hàng với xung đột transaction, vì lỗi kỹ thuật tạm thời không đồng nghĩa sản phẩm đã hết.

Đã chạy nhóm 5 test có sẵn, dùng Moto mô phỏng DynamoDB và các phụ thuộc của backend:

| Kiểm tra | Kết quả quan sát |
| --- | --- |
| Gửi lại request và đọc đơn | Cùng request giữ mã đơn; thay payload gây xung đột; có kiểm tra điều kiện đọc đơn. |
| Đơn mua nhiều sản phẩm cùng loại | Với dữ liệu mẫu stock=10, quantity=2, xử lý xong còn stock=8 và đơn CONFIRMED. |
| Điều chỉnh tồn kho | Test cập nhật nguyên tử và chặn giá trị âm đạt. |
| Xung đột transaction | Lần lỗi giữ đơn PENDING; xử lý lại thành công, tồn kho trong test còn 9. |
| Tạo, sửa và đọc campaign | Các kiểm tra ghi và đọc dữ liệu campaign đều đạt. |

Cả 5 test đều đạt trong môi trường mô phỏng. Kết quả dùng để học logic dữ liệu, chưa thay thế kiểm tra quyền và tích hợp trên tài khoản AWS thật.

Nguồn học: [Condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [DynamoDB transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html).
