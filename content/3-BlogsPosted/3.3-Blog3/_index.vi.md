---
title: "Blog 3"
weight: 3
chapter: false
draft: false
pre: "<b>3.3. </b>"
aliases: ["/3-blogs/blog-3/"]
---

# Amazon RDS và Amazon DynamoDB — Sự khác biệt giữa SQL và NoSQL trên AWS

Khi tìm hiểu cơ sở dữ liệu trên AWS, em nhận ra việc chọn dịch vụ không nên chỉ dựa vào tên SQL hay NoSQL. Điều cần làm rõ trước là dữ liệu có quan hệ như thế nào, ứng dụng cần đọc và ghi theo cách nào, và nhóm có thể vận hành cấu hình ra sao.

Từ bài tham khảo trong AWS Study Group VN, em tổng hợp lại các điểm khác nhau giữa RDS và DynamoDB, sau đó đối chiếu với tài liệu AWS để hiểu rõ hơn điều kiện sử dụng. [1]

## Thông tin bài viết

| Thông tin | Nội dung |
| --- | --- |
| Tiêu đề | Amazon RDS và Amazon DynamoDB — Sự khác biệt giữa SQL và NoSQL trên AWS |
| Bài tham khảo | [Mở bài nguồn trên Facebook](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/) |
| Chủ đề | So sánh mô hình dữ liệu, cách truy vấn và vận hành Amazon RDS với Amazon DynamoDB. |

## Bối cảnh và kiến thức chính

### 1. Amazon RDS: vận hành cơ sở dữ liệu quan hệ

RDS giúp thiết lập và quản lý cơ sở dữ liệu quan hệ trên AWS. Dịch vụ hỗ trợ nhiều engine, trong đó có PostgreSQL, MySQL, MariaDB và SQL Server. AWS đảm nhận nhiều tác vụ như sao lưu và cập nhật, nhưng người dùng vẫn cần chọn cấu hình phù hợp. [2]

Với RDS for PostgreSQL, ứng dụng có thể dùng công cụ SQL tiêu chuẩn để làm việc với dữ liệu. Cách tổ chức bảng và quan hệ giúp mô tả những đối tượng có liên kết, chẳng hạn người mượn, sách và lượt mượn trong một thư viện. [3]

### 2. Amazon DynamoDB: truy cập dữ liệu theo khóa

DynamoDB là dịch vụ NoSQL được quản lý hoàn toàn, hỗ trợ mô hình key-value và document. Người dùng không quản lý máy chủ cơ sở dữ liệu. Tuy nhiên, vẫn cần thiết kế dữ liệu và nhu cầu truy cập; serverless không có nghĩa mọi truy vấn đều phù hợp. [4]

Một table chứa các item; mỗi item gồm các attribute. Primary key xác định duy nhất item, có thể chỉ gồm partition key hoặc gồm partition key kết hợp sort key. Những attribute ngoài khóa không bắt buộc giống nhau ở mọi item. [5]

### 3. So sánh theo yêu cầu ứng dụng

| Tiêu chí | Amazon RDS | Amazon DynamoDB |
| --- | --- | --- |
| Mô hình | Quan hệ, tùy engine. [2] | Key-value và document. [4] |
| Cách đọc dữ liệu | SQL; kết hợp bảng theo thiết kế và khả năng engine. [3] | GetItem theo khóa, Query theo điều kiện khóa hoặc Scan. [5][6][7] |
| Thiết kế | Bảng, quan hệ và nhu cầu truy vấn. | Access pattern, partition key, sort key và index cần thiết. |
| Mở rộng đọc | Có thể dùng read replica với engine hỗ trợ. [9] | Thiết kế phân bố khóa và lựa chọn capacity phù hợp. [4] |
| Trách nhiệm | Chọn engine, tài nguyên và cấu hình vận hành. [2] | Thiết kế khóa, quyền truy cập và cấu hình dịch vụ. [4][5] |

Read replica của RDS phục vụ tải đọc và thường nhận dữ liệu qua sao chép bất đồng bộ. Không nên mặc định dữ liệu ở replica luôn cập nhật ngay sau lần ghi vào primary. [9]

### 4. Những điểm dễ hiểu nhầm

- **NoSQL không đồng nghĩa không có transaction.** DynamoDB có các API giao dịch để nhóm nhiều thao tác theo nguyên tắc cùng thành công hoặc cùng thất bại. [8]
- **Query không phải tìm tùy ý theo mọi thuộc tính.** DynamoDB Query cần giá trị partition key và có thể thêm điều kiện sort key. [6]
- **Filter không biến Scan thành Query.** Scan đọc các item trước khi lọc; cần tính đến phân trang và dung lượng đọc. [7]
- **DynamoDB không chỉ có API kiểu GetItem.** Dịch vụ còn hỗ trợ một tập con PartiQL với cú pháp tương thích SQL; điều này không biến nó thành cơ sở dữ liệu quan hệ có JOIN. [4][10]

## Ví dụ hoặc thực hành

### Ví dụ 1: Theo dõi việc mượn sách

Giả sử cần liệt kê người mượn, tên sách và ngày phải trả. Một mô hình quan hệ có thể gồm `Members`, `Books` và `Loans`. Ví dụ SQL minh họa:

```sql
SELECT m.name, b.title, l.due_date
FROM Loans AS l
JOIN Members AS m ON m.member_id = l.member_id
JOIN Books AS b ON b.book_id = l.book_id
WHERE l.status = 'BORROWED';
```

Ví dụ này giúp em hình dung cách kết hợp dữ liệu từ nhiều bảng. Việc có chọn RDS hay không vẫn cần xét yêu cầu giao dịch, dung lượng, tải truy vấn và chi phí. Đây là câu lệnh giải thích trên schema giả định, chưa có kết quả chạy thực tế.

### Ví dụ 2: Đọc trạng thái một phiên truy cập

Nếu ứng dụng thường xuyên đọc một phiên theo `sessionId` đã biết, có thể mô tả item như sau:

```json
{
  "sessionId": "session-001",
  "userId": "user-001",
  "status": "ACTIVE"
}
```

Với bảng có partition key là `sessionId`, ứng dụng có thể đọc item bằng đầy đủ khóa. Nếu phát sinh yêu cầu liệt kê mọi phiên của một người dùng, em cần xem lại thiết kế key hoặc index; không mặc định mọi nhu cầu đều giải quyết bằng Scan. [5][6][7]

Hai ví dụ dùng dữ liệu minh họa để giải thích cách suy nghĩ về mô hình, không phải bài benchmark hoặc minh chứng triển khai database.

## Bài học, giới hạn và nguồn

Điều em rút ra là cần viết nhu cầu truy cập dữ liệu trước khi chọn dịch vụ. RDS giúp làm việc với mô hình quan hệ và SQL; DynamoDB yêu cầu chú ý cách xác định item và mẫu truy cập. Không thể kết luận dịch vụ nào luôn nhanh hơn hoặc rẻ hơn khi chưa có cùng điều kiện đo.

Khi ước tính chi phí, RDS cần xét engine, cấu hình instance, storage và những tùy chọn sử dụng. DynamoDB cần xét chế độ capacity, đọc/ghi, dung lượng lưu trữ và tính năng liên quan. Free Tier hoặc credit phải được đối chiếu riêng, không dùng làm căn cứ mặc định chi phí bằng không. [11][12]

Phần này ghi nhận việc đọc, so sánh và xây ví dụ học tập. Em chưa trình bày kết quả tạo RDS instance, bảng DynamoDB hay kiểm thử tải cho Blog 3.

## Tác giả và nguồn bài viết

| Thông tin | Nội dung |
| --- | --- |
| Bài tham khảo cộng đồng | Bài của Hậu Trần trên AWS Study Group VN. |
| Người tổng hợp | Trần Phúc Nguyên |
| Phần em hệ thống lại | Bảng so sánh, những điểm dễ nhầm và hai ví dụ về quan hệ dữ liệu với truy cập theo khóa. |
| Nguồn kiểm tra | AWS Documentation và các trang giá chính thức bên dưới. |
| Phạm vi | Tổng hợp tham khảo, ghi đúng tác giả nguồn; chưa ghi nhận bài nguồn là bài do em đăng. |

## Hình ảnh minh họa

![Sơ đồ tư duy so sánh mô hình quan hệ của RDS với truy cập theo khóa của DynamoDB](/images/3-BlogsPosted/blog3-rds-dynamodb.vi.svg)

*Sơ đồ biên soạn cho báo cáo dựa trên tài liệu AWS [2][3][5][6]. Hình minh họa cách tổ chức và đọc dữ liệu; không phải kiến trúc triển khai hoặc kết quả kiểm thử hiệu năng.*

## Nguồn tham khảo

1. [Hậu Trần — bài tham khảo trên AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/).
2. [What is Amazon RDS?](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html) — dịch vụ quan hệ và trách nhiệm vận hành.
3. [Amazon RDS for PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html) — engine và công cụ SQL.
4. [What is Amazon DynamoDB?](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) — mô hình NoSQL và vận hành dịch vụ.
5. [DynamoDB core components](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) — table, item, attribute và primary key.
6. [Querying tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html) — điều kiện khóa khi Query.
7. [Scanning tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html) — Scan, filter và phân trang.
8. [DynamoDB transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) — giao dịch nhiều thao tác.
9. [RDS read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) — mở rộng tải đọc.
10. [PartiQL for DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.html) — cú pháp truy vấn được hỗ trợ.
11. [Amazon RDS pricing](https://aws.amazon.com/rds/pricing/) — thành phần tính phí RDS.
12. [Amazon DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/) — chế độ và thành phần tính phí DynamoDB.
