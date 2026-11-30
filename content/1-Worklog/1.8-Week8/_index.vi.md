---
title: "Worklog Tuần 8"
date: 2026-11-09
weight: 8
chapter: false
pre: " <b> 1.8. </b> "
aliases: ["/1-worklog/week-08/"]
---

Thời gian: 09/11/2026 đến 15/11/2026.

### Mục tiêu tuần 8:

- Tiếp tục học AWS thông qua các công việc trong dự án FLASHRUSH. Nắm luồng từ giao diện web đến API và phần xử lý phía backend.
- Hiểu rõ hơn handler, event, response và execution role của Lambda; cách API Gateway định tuyến request và xử lý CORS.
- Ôn S3 để chuẩn bị lưu frontend build và tài nguyên tĩnh. Chia nhỏ phần việc Lambda, API Gateway và S3 được phân công, xác định nội dung cần phối hợp khi tích hợp.

### Các công việc cần triển khai trong tuần này:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Tìm hiểu FLASHRUSH, đọc cấu trúc frontend/backend; ôn luồng web gọi API và xác định nhiệm vụ được giao. | 09/11/2026 | 09/11/2026 | README dự án, [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html) |
| 3 | Lên văn phòng và học handler, event và response Lambda; đối chiếu app.api, app.worker và phần đọc request trong backend. | 10/11/2026 | 10/11/2026 | backend/app.py, [Lambda Python](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html) |
| 4 | Ôn method, route, mã HTTP và CORS; tìm cấu hình HTTP API và Lambda integration trong template. | 11/11/2026 | 11/11/2026 | Template dự án, [HTTP API CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html) |
| 5 | Ôn bucket, object, key, quyền truy cập; phân biệt mã nguồn frontend với file build chuẩn bị đưa lên S3. | 12/11/2026 | 12/11/2026 | frontend/package.json, [S3 cơ bản](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| 6 | Tìm hiểu cấu hình môi trường và execution role; tổng hợp điểm kết nối giữa frontend, API và Lambda. | 13/11/2026 | 13/11/2026 | [Biến môi trường](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html), tài liệu backend |
| 7 và CN | Tổng hợp kiến thức, chia nhỏ đầu việc dự án; ghi câu hỏi còn vướng và nội dung cần kiểm tra khi tích hợp. | 14/11/2026 | 14/11/2026 | Ghi chú học tập, tài liệu dự án |

Phần cuối tuần gồm 14/11 và 15/11.

### Kết quả đạt được tuần 8:

Em bắt đầu gắn phần học AWS với dự án của nhóm, tập trung vào Lambda, API Gateway và S3 theo phạm vi được giao. Em dùng cấu trúc mã nguồn để xác định phần xử lý request, cấu hình API và tài nguyên frontend cần phối hợp.

<!-- aws-real-images:start -->
#### Trên AWS: Tạo HTTP API tích hợp Lambda

Tạo HTTP API riêng gồm GET /product, POST /order và GET /order/{id}, tích hợp Lambda và dùng AWS_IAM cho các route. Phép gọi có ký SigV4 đọc sản phẩm trả 200; gửi đơn trả 202 và lưu PENDING trước khi chuyển sang queue. Bài này giúp đối chiếu route, integration và quyền gọi API với phần Lambda/API Gateway được phân công; chưa triển khai mã nguồn FLASHRUSH.

![Route GET /product có IAM authorization và integration đã gắn.](/images/aws-real-practice-2026-11-29/week08-api-gateway-route.png)

Route GET /product có IAM authorization và integration đã gắn.

Tài nguyên tạm của bài đã được dọn sau khi lưu ảnh và kết quả.
<!-- aws-real-images:end -->

#### 1. Hiểu luồng hoạt động và phạm vi công việc

Dự án tên là FLASHRUSH, ứng dụng mô phỏng flash sale trên AWS. Người dùng xem sản phẩm, gửi yêu cầu mua và theo dõi trạng thái đơn hàng. Dự án hướng tới xử lý nhiều yêu cầu cùng lúc, hạn chế xử lý trùng và bán vượt tồn kho.

Mã nguồn có frontend React, TypeScript, Vite và backend Python cho Lambda. Phần việc được giao tập trung vào Lambda, API Gateway và S3. Khi đọc dự án, đã xác định được nơi chứa backend, cấu hình hạ tầng và phần frontend để tiếp tục công việc.

| Phạm vi | Nhiệm vụ được phân công |
| --- | --- |
| Lambda | Phần xử lý backend theo chức năng được giao; phối hợp dữ liệu đầu vào, đầu ra. |
| API Gateway | Route, method, tích hợp Lambda và CORS phục vụ frontend gọi API. |
| S3 | Lưu frontend build, tài nguyên tĩnh và thiết lập truy cập phù hợp. |

#### 2. Học Lambda qua cách tổ chức backend

Handler là hàm được Lambda gọi khi nhận event. Event chứa dữ liệu của lần gọi; context cung cấp thông tin thực thi. Với request từ HTTP API, backend cần lấy method, đường dẫn, header và body để quyết định cách xử lý.

Trong template FLASHRUSH có hai handler app.api và app.worker. Phần API nhận yêu cầu từ web, còn worker phục vụ xử lý bất đồng bộ theo thiết kế dự án. Việc tách hai vai trò giúp hiểu rằng không phải mọi Lambda đều nhận request trực tiếp từ trình duyệt.

| Nội dung học | Liên hệ với mã nguồn |
| --- | --- |
| Event đầu vào | Đọc method từ requestContext.http.method và đường dẫn từ rawPath. |
| Response | Xem cách backend trả statusCode, headers và body. |
| Kiểm tra dữ liệu | Xác định vị trí cần kiểm tra trường bắt buộc trước khi xử lý nghiệp vụ. |
| Cấu hình | Tách tên tài nguyên và thiết lập môi trường khỏi phần xử lý request. |

Điểm cần nhớ là cấu hình môi trường và quyền truy cập có vai trò khác nhau. Biết tên bảng hoặc bucket chưa có nghĩa Lambda được quyền sử dụng; execution role quyết định các thao tác được phép. Phần này nối với nội dung IAM đã học ở Week 7.

Nguồn học: [Lambda handler Python](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html), [biến môi trường](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html).

#### 3. Học API Gateway và luồng request/response

API Gateway tiếp nhận request HTTP và chuyển đến phần xử lý đã cấu hình. Route gồm method và đường dẫn, chẳng hạn GET để đọc danh sách sản phẩm hoặc POST để gửi yêu cầu mua. API Gateway đảm nhiệm phần tiếp nhận, định tuyến; Lambda xử lý logic ứng dụng.

Đã xác định dự án dùng HTTP API và có các phần khai báo route, Lambda integration, CorsConfiguration trong template. Khi phối hợp với frontend cần thống nhất endpoint, dữ liệu gửi lên, mã phản hồi và cách hiển thị lỗi.

![Luồng học tập từ trình duyệt qua API Gateway đến Lambda](/images/week-08-concepts/request-flow.vi.svg)

Sơ đồ minh họa vai trò các thành phần trong luồng HTTP.

| Tình huống cần phân biệt | Cách hiểu |
| --- | --- |
| 2xx | Request được xử lý theo ý nghĩa của từng mã; 202 là tiếp nhận xử lý, chưa phải đơn mua thành công. |
| 4xx | Kiểm tra request, dữ liệu, đường dẫn và quyền truy cập tùy mã lỗi. |
| 5xx | Kiểm tra lỗi dịch vụ, tích hợp hoặc xử lý backend. |
| Trình duyệt báo CORS | Đối chiếu origin, method và header được cấu hình; kiểm tra thêm lỗi backend nếu có. |

CORS là cơ chế trình duyệt kiểm soát request khác origin. Cấu hình CORS không thay thế xác thực hoặc phân quyền người dùng. Khi gặp lỗi cần đọc thông báo và phản hồi cụ thể, không chỉ đổi sang cho phép mọi origin.

Nguồn học: [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html), [CORS cho HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html).

#### 4. Ôn S3 và chuẩn bị phần tài nguyên web

S3 lưu object trong bucket; key xác định object. Với frontend, cần phân biệt thư mục mã nguồn với các file được tạo sau bước build. File TypeScript/React phục vụ phát triển, còn bộ file build mới là đầu vào để phân phối giao diện web theo cấu hình dự án.

Đã xem script build trong frontend/package.json và phần khai báo bucket trong template. Từ đó xác định phần cần chuẩn bị cho nhiệm vụ S3: file HTML, JavaScript, CSS và tài nguyên tĩnh liên quan. Đây là bước đọc cấu trúc và chuẩn bị công việc, chưa phải kết quả upload trong tuần.

| Nội dung cần chú ý | Mục đích |
| --- | --- |
| Key và đường dẫn file | Tránh sai đường dẫn khi trang tải script, CSS hoặc ảnh. |
| Content-Type | Giúp trình duyệt nhận đúng loại nội dung. |
| Quyền truy cập | Phân biệt quyền lưu trữ với quyền đọc nội dung qua phương án phân phối web. |
| Cache và cập nhật file | Tránh giao diện tiếp tục dùng tài nguyên cũ sau khi thay đổi. |

S3 phục vụ lưu file; dữ liệu đơn hàng thay đổi cần đi qua API và phần lưu dữ liệu của backend. Cách tổ chức file và truy cập S3 sẽ được phối hợp với cấu hình phân phối web của dự án.

Nguồn học: [S3 cơ bản](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html), [object metadata](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html).

#### 5. Áp dụng kiến thức vào phần việc dự án

Sau khi rà nguồn, đã chia nhiệm vụ thành các đầu việc nhỏ để vừa thực hiện vừa tiếp tục học:

| Phần việc | Bước tiếp tục trong dự án | Kiến thức cần vận dụng |
| --- | --- | --- |
| Lambda | Chọn chức năng được giao, đọc luồng xử lý và kiểm tra request/response. | Handler, JSON, validation, cấu hình và execution role. |
| API Gateway | Đối chiếu route với frontend, thống nhất method và cấu hình tích hợp. | HTTP, mã phản hồi, CORS và quyền gọi Lambda. |
| S3 | Chuẩn bị bộ file build và kiểm tra đường dẫn tài nguyên. | Object key, metadata, quyền truy cập và cache. |

Phần giới thiệu dự án và nhiệm vụ được giữ ở mức tổng quan trong Worklog. Kiến trúc, các bước cấu hình, triển khai và kiểm thử chi tiết sẽ trình bày trong [Workshop kỹ thuật]({{< relref "/5-Workshop/" >}}).
