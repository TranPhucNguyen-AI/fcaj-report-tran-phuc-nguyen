---
title: "Tự đánh giá"
weight: 6
chapter: false
draft: false
pre: "<b>6. </b>"
---

Từ khi bắt đầu thực tập ngày **21/09/2026** đến thời điểm viết nhận xét này, em đã học các kiến thức AWS cơ bản, thực hành những bài nhỏ và tìm hiểu dự án **FLASHRUSH**. Phần việc được phân công của em là **Lambda, API Gateway và S3**. Qua quá trình này, em hiểu rõ hơn cách một yêu cầu đi từ giao diện đến backend và dữ liệu được xử lý như thế nào.

Em tự đánh giá quá trình thực tập ở mức **Khá–Tốt**, trong đó khả năng học hỏi, tính chủ động, tinh thần cầu tiến và ý thức ghi nguồn là những điểm nổi bật. Em đã có tiến bộ trong việc đọc tài liệu, kiểm tra kết quả và giải thích lại kiến thức. Về chuyên môn, em tiếp tục củng cố khả năng tự triển khai và xử lý lỗi khi nhiều dịch vụ kết nối với nhau.

## Đánh giá theo tiêu chí

| STT | Tiêu chí | Nhận xét cụ thể | Tốt | Khá | Trung bình |
| --- | --- | --- | --- | --- | --- |
| 1 | **Kiến thức và kỹ năng chuyên môn** | Em giải thích được vai trò của IAM, S3, API Gateway và Lambda; cần thực hành thêm về phân quyền và tích hợp. | | X | |
| 2 | **Khả năng học hỏi** | Em tổng hợp kiến thức theo tuần, đối chiếu tài liệu AWS và viết lại qua Worklog, blog. | X | | |
| 3 | **Chủ động** | Em chủ động chia nhỏ nội dung học Lambda, API Gateway và S3 theo nhiệm vụ được giao từ Week 8, xác định các phần cần tìm hiểu trước khi tích hợp. | X | | |
| 4 | **Tinh thần trách nhiệm** | Em chú ý kiểm tra lại kết quả và ghi phần còn thiếu; cần theo dõi các đầu việc đến khi hoàn tất. | | X | |
| 5 | **Kỷ luật** | Em đã sắp xếp nội dung học theo tuần, nhưng cần cập nhật ghi chép ngay sau mỗi buổi để tránh dồn việc. | | X | |
| 6 | **Tính cầu tiến** | Em nhìn nhận những điểm cần củng cố ở IAM và kiểm thử tích hợp, đồng thời xác định việc ôn tập và thực hành tiếp theo. | X | | |
| 7 | **Giao tiếp** | Em tập trình bày kiến thức qua bài viết và báo cáo; cần nêu bối cảnh, lỗi và bước đã thử rõ hơn khi hỏi. | | X | |
| 8 | **Hợp tác nhóm** | Em đã xác định phần được giao và các điểm cần phối hợp; chưa có đủ kết quả bàn giao để tự đánh giá cao hơn. | | X | |
| 9 | **Ứng xử chuyên nghiệp** | Khi tổng hợp bài viết, em chú ý ghi tác giả và nguồn, phân biệt tài liệu tham khảo với nội dung và đóng góp của mình. | X | | |
| 10 | **Tư duy giải quyết vấn đề** | Qua bài thực hành, em biết đối chiếu phản hồi HTTP với log và khoanh vùng lỗi; vẫn cần rèn tính độc lập. | | X | |
| 11 | **Đóng góp vào dự án/tổ chức** | Em tập trung tìm hiểu và hệ thống phần Lambda, API Gateway, S3 cho Workshop; cần bổ sung kết quả triển khai cá nhân. | | X | |
| 12 | **Tổng thể** | Em tự đánh giá Tốt về quá trình học và sự tiến bộ, với chuyên môn ở mức Khá và các điểm mạnh về học hỏi, chủ động, cầu tiến; tiếp tục củng cố khả năng triển khai độc lập. | X | | |

Các mức trên là tự nhận xét về quá trình học và phần việc trong báo cáo. Việc tuân thủ giờ giấc, chuyên cần và hiệu quả phối hợp thực tế cần được đối chiếu với dữ liệu điểm danh và nhận xét của người phụ trách.

## Nhìn lại kết quả và đóng góp cá nhân

Tuân thủ đúng giờ vào và ra công ty, không phạm lỗi và đi đủ các ngày được cho phép, đồng thời bản thân tự chuẩn bị trang thiết bị mang theo.

Ở [Week 6]({{< relref "/1-Worklog/1.6-Week6/" >}}), bài API với DynamoDB Local đạt **16/16 kiểm tra** sau khi bổ sung bước chờ có giới hạn lúc Java khởi động. Sang [Week 7]({{< relref "/1-Worklog/1.7-Week7/" >}}), em tìm hiểu cách đối chiếu request ID với log khi API gặp lỗi. Những bài này giúp em hiểu rằng chạy đúng một lần chưa đủ, mà cần kiểm tra cả dữ liệu sai và trường hợp phụ thuộc gặp sự cố. Đây là kết quả thực hành cục bộ, chưa thay thế cho kiểm thử trên AWS.

Từ [Week 8]({{< relref "/1-Worklog/1.8-Week8/" >}}), em đọc handler của Lambda, cách API Gateway định tuyến và xử lý CORS, cùng các file frontend cần lưu trên S3. Phần đóng góp hiện được thể hiện rõ nhất ở việc tìm hiểu và hệ thống nội dung thuộc phạm vi được giao. [Workshop]({{< relref "/5-Workshop/" >}}) sử dụng tài liệu chung của dự án; em chỉ tự nhận phần việc của mình, không nhận toàn bộ kết quả nhóm là đóng góp cá nhân.

## Cần cải thiện

- **Triển khai độc lập:** tự thực hiện lại một luồng API Gateway gọi Lambda trong môi trường được phép; lưu request, response và log để kiểm tra.
- **Nắm chắc phân quyền:** giải thích riêng quyền của người thao tác và execution role; thử trường hợp được phép và bị từ chối trong phạm vi bài thực hành.
- **Phối hợp rõ ràng:** ghi lại endpoint, cấu trúc dữ liệu và cấu hình S3 cần bàn giao; thống nhất với phần giao diện trước khi kiểm thử chung.
- **Theo dõi công việc đều hơn:** cuối mỗi buổi ghi việc đã làm, kết quả và bước tiếp theo; cuối tuần rà lại các mục còn thiếu trước khi cập nhật báo cáo.
