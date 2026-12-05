---
title: "Worklog Tuần 11"
date: 2026-11-30
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
aliases: ["/1-worklog/week-11/"]
---

Thời gian: 30/11/2026 đến 06/12/2026.


### Mục tiêu tuần 11:

- Hoàn thiện nội dung Workshop FLASHRUSH trong báo cáo cá nhân, tập trung rà soát các phần Lambda, API Gateway và S3 được phân công.
- Tìm hiểu AI, Machine Learning và Generative AI; phân biệt các nhóm dịch vụ AI của AWS theo dữ liệu đầu vào và kết quả cần nhận.
- Học cách sử dụng các dịch vụ xử lý văn bản, giọng nói, hình ảnh và tài liệu qua những bài thực hành nhỏ.
- Tìm hiểu Amazon Bedrock, SageMaker AI, RAG, fine-tuning và agent; biết kiểm tra quyền, quota, chi phí và chất lượng đầu ra trước khi triển khai.

### Các công việc cần triển khai trong tuần này:

Các mốc trong bảng là lịch công việc của tuần; ngày chưa diễn ra không được coi là kết quả đã hoàn thành.

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | Lên văn phòng, điều chỉnh và hoàn thiện nội dung Workshop FLASHRUSH trong báo cáo cá nhân; rà soát phần việc Lambda, API Gateway và S3. | 30/11/2026 | 30/11/2026 | [FLASHRUSH Workshop]({{< relref "/5-Workshop/" >}}), [mã nguồn dự án](https://github.com/kinnynee/FLASHRUSH-Serverless-Flash-Sale) |
| 3 | Lên văn phòng và tìm hiểu AI, ML, Deep Learning và Generative AI; phân loại dịch vụ AWS theo nhu cầu. Thực hành các mẫu Translate, Polly, Comprehend, Rekognition, Transcribe và Textract để quan sát đầu vào, đầu ra. | 01/12/2026 | 01/12/2026 | [AI và ML trên AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html), [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html) |
| 4 | Tìm hiểu luồng âm thanh → văn bản → bản dịch → giọng đọc; đọc cách Transcribe, Translate và Polly phối hợp. Phân biệt phân tích cảm xúc với tạo văn bản; đọc giới hạn của Rekognition và Textract. | 02/12/2026 | 02/12/2026 | [Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html), [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html), [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html) |
| 5 | Tìm hiểu mô hình nền tảng, prompt, token và inference trong Bedrock; đối chiếu vai trò của SageMaker AI. Phân biệt RAG, fine-tuning và agent qua cách sử dụng dữ liệu, trọng số và công cụ. | 03/12/2026 | 03/12/2026 | [Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Knowledge Bases và RAG](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html) |
| 6 | Kiểm tra quyền, quota và Billing; thử gọi Bedrock có giới hạn và gửi case AWS Support khi gặp lỗi truy cập. Chạy các bài RAG, vòng đời ML và agent chỉ đọc trên máy; đánh giá kết quả trước khi cân nhắc fine-tuning. | 04/12/2026 | 04/12/2026 | [Model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), [Quota](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html), [Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html) |
| 7 | Tìm hiểu từng bước của RAG: chuẩn bị tài liệu, chia đoạn, truy xuất và đưa ngữ cảnh cho model. Đọc lại các câu RAG còn bỏ sót, đối chiếu nguồn truy xuất với bằng chứng được chọn; thử câu hỏi thiếu thông tin và kiểm tra cách dẫn nguồn. | 05/12/2026 | 05/12/2026  | [Cách Knowledge Bases hoạt động](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html), [Kiểm thử Knowledge Base](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-test.html) |
| CN | Ôn quy trình ML qua bài Iris: tách train/test, so sánh baseline, đánh giá và lưu model. Đối chiếu điều kiện đưa bài lên SageMaker; xem lại khi nào cần fine-tuning và cách giới hạn công cụ của agent. Kiểm tra các kết quả, lỗi còn lại và cập nhật Worklog. | 06/12/2026 | 06/12/2026  | [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Đánh giá model](https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-model-validation.html), [AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) |

### Kết quả đạt được tuần 11:

Sau khi hoàn thiện phần Workshop, em chuyển sang tìm hiểu AI trên AWS. Em bắt đầu từ việc xác định bài toán cần giải quyết, sau đó chọn dịch vụ, đọc yêu cầu đầu vào và kiểm tra kết quả bằng các mẫu nhỏ. Những bài đã chạy giúp em nhìn rõ hơn sự khác nhau giữa dịch vụ AI chuyên biệt, mô hình tạo sinh và quy trình huấn luyện model.

#### 1. Hoàn thiện phần Workshop được phân công

Em rà soát nội dung Lambda, API Gateway và S3 trong Workshop FLASHRUSH, đồng thời liên kết các bước triển khai với phần kiểm thử, giám sát và dọn tài nguyên. Bộ thông tin Workshop có website hướng dẫn, website ứng dụng, video và repository để người xem mở từng phần.

Nội dung triển khai chi tiết được trình bày tại [FLASHRUSH Workshop]({{< relref "/5-Workshop/" >}}); [Tổng quan Workshop]({{< relref "/5-Workshop/5.1-Workshop-overview/" >}}) có liên kết ứng dụng và video demo.

![Website FLASHRUSH thực tế truy cập qua CloudFront](/images/week-11-ai/flashrush-live.png)

*Ảnh chụp trực tiếp website FLASHRUSH khi kiểm tra lại. Giao diện tải được và hiển thị các trạng thái flash sale; ảnh này đối chiếu sản phẩm của Workshop, không xác nhận riêng quyền sở hữu hay toàn bộ phần triển khai của từng thành viên.*

#### 2. Hiểu các khái niệm AI và cách chọn dịch vụ

Trước khi học từng dịch vụ, em phân biệt các khái niệm thường gặp:

| Khái niệm | Cách hiểu trong bài học |
| --- | --- |
| AI | Nhóm phương pháp giúp máy thực hiện những nhiệm vụ như nhận biết, phân tích hoặc tạo nội dung. |
| Machine Learning | Học quy luật từ dữ liệu để dự đoán hoặc phân loại thay vì viết riêng quy tắc cho mọi trường hợp. |
| Deep Learning | Một hướng của ML sử dụng mạng nơ-ron nhiều tầng. |
| Generative AI | Tạo nội dung mới theo đầu vào, chẳng hạn văn bản, hình ảnh hoặc mã. |
| Training | Dùng dữ liệu để điều chỉnh các tham số của model. |
| Inference | Dùng model đã có để xử lý một yêu cầu mới; không đồng nghĩa huấn luyện lại model. |

Em tập chọn dịch vụ bằng cách hỏi: dữ liệu hiện có là văn bản, âm thanh, hình ảnh hay tài liệu; đầu ra cần là bản dịch, bản chép lời, nhãn, dữ liệu trích xuất hay nội dung mới. Ví dụ, dịch một đoạn văn có thể dùng Translate, còn viết một câu trả lời mới cần xem xét model tạo sinh và cách kiểm tra nguồn.

![Đối chiếu câu hỏi về chức năng Polly và Transcribe](/images/week-11-ai/service-choice.png)

*Hai câu hỏi từ kết quả RAG cục bộ trả đúng ghi chú nguồn về chức năng Polly và Transcribe. Bảng được dựng từ dữ liệu đã lưu để làm rõ cách chọn dịch vụ; đây không phải bài kiểm tra do em tự trả lời hay minh chứng đã nắm toàn bộ AI/ML.*

Nguồn học: [AI và Machine Learning trên AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html).

#### 3. Học các dịch vụ AI chuyên biệt qua đầu vào và đầu ra

| Dịch vụ | Kiến thức đã tìm hiểu | Kết quả từ bài thực hành |
| --- | --- | --- |
| Amazon Translate | Dịch văn bản giữa các ngôn ngữ được hỗ trợ. | Dịch được đoạn thông tin thư viện sang tiếng Anh. |
| Amazon Polly | Chuyển văn bản thành giọng nói; cần chọn giọng, ngôn ngữ và engine. | Tạo được tệp MP3 từ bản tiếng Anh. |
| Amazon Transcribe | Chuyển âm thanh thành văn bản; phân biệt xử lý batch và streaming. | Một job MP3 hoàn thành; đối chiếu giờ mở cửa, số sách và thời hạn mượn. |
| Amazon Comprehend | Phân tích văn bản, ví dụ nhận diện cảm xúc với ngôn ngữ được hỗ trợ. | Hai mẫu tiếng Anh nhận nhãn tích cực/tiêu cực đúng với kỳ vọng của hai mẫu. |
| Amazon Rekognition | Phân tích hình ảnh và trả nhãn kèm độ tin cậy. | Có nhãn nhận diện từ ảnh xe minh họa; một số nhãn chưa phù hợp. |
| Amazon Textract | Trích xuất chữ và dữ liệu từ tài liệu; mỗi tính năng có phạm vi hỗ trợ riêng. | Ba dòng chữ in tiếng Anh trong ảnh mẫu được nhận đúng. |

**Ảnh chụp trực tiếp AWS Console**

Các ảnh dưới đây được chụp từ Billing Console của tài khoản thực hành, mở chi tiết usage tại US East (N. Virginia). Chúng xác nhận các dịch vụ đã ghi nhận sử dụng trong kỳ; kết quả nội dung vẫn cần đối chiếu với phản hồi API đã lưu. Job và tài nguyên lab đã được dọn nên đây không phải ảnh lúc job đang chạy. Số tiền trên Bills còn là ước tính.

![Usage Amazon Translate trên AWS Billing Console](/images/week-11-ai/aws-console-translate-usage.png)

*111 ký tự được ghi nhận cho TranslateText.*

![Usage Amazon Polly trên AWS Billing Console](/images/week-11-ai/aws-console-polly-usage.png)

*104 ký tự được ghi nhận cho SynthesizeSpeech.*

![Usage Amazon Comprehend trên AWS Billing Console](/images/week-11-ai/aws-console-comprehend-usage.png)

*DetectSentiment ghi nhận 6 Unit; đây là đơn vị tính usage, không phải sáu lần gọi API.*

![Usage Amazon Rekognition trên AWS Billing Console](/images/week-11-ai/aws-console-rekognition-usage.png)

*ImagesProcessed ghi nhận 1 ảnh đã xử lý.*

![Usage Amazon Transcribe trên AWS Billing Console](/images/week-11-ai/aws-console-transcribe-usage.png)

*TranscribeAudio ghi nhận 7,811 giây âm thanh.*

![Usage Amazon Textract trên AWS Billing Console](/images/week-11-ai/aws-console-textract-usage.png)

*SyncTextPagesProcessed ghi nhận 1 trang tài liệu.*

![Đối chiếu đầu vào, đầu ra Translate, Polly và Comprehend](/images/week-11-ai/aws-service-comparison.png)

*Bảng đối chiếu từ phản hồi AWS đã lưu: Translate trả bản tiếng Anh, Polly tạo MP3 46.907 byte với giọng Joanna, Comprehend trả nhãn khớp kỳ vọng của hai mẫu. Đây là ảnh bảng kết quả được dựng lại từ dữ liệu gốc, không phải ảnh giao diện Console.*

![Văn bản Amazon Transcribe trả về từ MP3 mẫu](/images/week-11-ai/transcribe-result.png)

*Ảnh chụp bản chép lời đã lưu từ một job Amazon Transcribe hoàn thành trên AWS. Đầu vào là MP3 tiếng Anh do Polly tạo; giữ nguyên cách ghi “1700 hours” trong kết quả.*

![Đối chiếu ba dòng văn bản trong kết quả Amazon Textract](/images/week-11-ai/textract-comparison.png)

*Ảnh chụp bảng đối chiếu từ bài Textract đã chạy trên AWS: cả ba dòng khớp văn bản mẫu. Đây là kết quả được lưu trong báo cáo thực hành, không phải ảnh giao diện Console.*

Từ các bài này, em hiểu cách kết hợp thành luồng âm thanh → Transcribe → văn bản → Translate → bản dịch → Polly → giọng đọc. Mỗi bước cần được kiểm tra trước khi chuyển sang bước sau, nhất là số, tên riêng và thời gian. Một bản chép lời sai có thể làm bản dịch và giọng đọc cuối cùng sai theo.

![Sơ đồ luồng âm thanh qua Transcribe, Translate và Polly](/images/week-11-ai/ai-audio-flow.vi.svg)

*Sơ đồ minh họa cách kết hợp các dịch vụ. Các bài thực hành đã kiểm tra từng dịch vụ riêng; chưa triển khai toàn bộ luồng trong sơ đồ thành một hệ thống tự động.*

Em cũng nhận ra độ tin cậy cao hoặc API trả thành công chưa đủ để kết luận nội dung đúng. Với Rekognition, em giữ lại cả nhãn không phù hợp để so sánh; với Transcribe, em đối chiếu nội dung thay vì chỉ kiểm tra trạng thái job. Các kết quả trên chỉ phản ánh những mẫu nhỏ đã chạy.

Nguồn học: [Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html), [Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html), [Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html), [Rekognition](https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html), [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html).

#### 4. Phân biệt Bedrock, SageMaker AI, RAG, fine-tuning và agent

| Nội dung | Vai trò và cách phân biệt |
| --- | --- |
| Amazon Bedrock | Truy cập các mô hình nền tảng được quản lý; cần chọn model, API, Region và giới hạn đầu ra phù hợp. |
| SageMaker AI | Hỗ trợ quy trình ML như chuẩn bị dữ liệu, huấn luyện, đánh giá và triển khai model. |
| Prompt và token | Prompt chứa yêu cầu/ngữ cảnh gửi model; token là đơn vị xử lý có liên quan đến giới hạn và chi phí. |
| RAG | Truy xuất tài liệu liên quan rồi đưa thông tin đó vào quá trình trả lời; không tự sửa trọng số model. |
| Fine-tuning | Điều chỉnh trọng số của model bằng dữ liệu cho một mục tiêu cụ thể; cần đánh giá trước và sau khi huấn luyện. |
| Agent | Kết hợp model với công cụ và luồng xử lý; phải kiểm tra tham số, quyền và giới hạn hành động. |

Em chạy bài RAG cục bộ trên 10 ghi chú AWS để quan sát hai khâu tìm nguồn và chọn bằng chứng. Sau sửa đổi, bộ câu hỏi đạt 12/16 ca, nhóm câu mới đạt 7/8. Vẫn có câu tìm đúng nguồn nhưng model không chọn bằng chứng, nên em chưa xem đây là hệ thống hỏi đáp hoàn chỉnh.

Với bài ML dùng Iris, em tách dữ liệu train/test, huấn luyện, đánh giá rồi lưu và nạp lại model. Kết quả đạt 91,11% trên 45 mẫu test. Bài này chạy trên máy để hiểu vòng đời ML; chưa phải một SageMaker Training Job trên AWS.

Ở bài agent, model được chọn một công cụ tìm kiếm tài liệu chỉ đọc. Bảy tình huống kiểm thử đạt trong phạm vi chọn công cụ, có nguồn kỳ vọng và từ chối một số yêu cầu ngoài phạm vi. Với fine-tuning, em chọn đánh giá lỗi trước và chưa chỉnh trọng số khi chưa xác định cách làm đó có phù hợp hay không.

![Đối chiếu kết quả kiểm thử RAG, ML Iris và agent cục bộ](/images/week-11-ai/local-evaluation.png)

*Ảnh đối chiếu số ca RAG đạt, độ chính xác và ma trận nhầm lẫn của Iris, cùng kết quả kiểm thử agent. Dữ liệu lấy từ các tệp kết quả trên máy; các nhánh này chưa được triển khai bằng SageMaker hoặc Bedrock Agents trên AWS.*

Nguồn học: [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Knowledge Bases và RAG](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html).

#### 5. Kiểm tra điều kiện sử dụng và chất lượng kết quả

Khi gọi dịch vụ, em tách các vấn đề thành quyền IAM, quyền truy cập model, quota và chi phí. Nova Micro tại Region đã kiểm tra có quota bằng 0. GPT-5.6 Luna có quota dương nhưng lời gọi thực tế trả lỗi 401, báo model chưa khả dụng cho tài khoản. Case AWS Support đã được gửi; phản hồi tự động chưa chấp thuận truy cập tại thời điểm kiểm tra. Chưa có kết quả suy luận Bedrock thành công.

Trong Billing, em đối chiếu usage, credit và trạng thái hóa đơn. Bills tháng 12 còn Pending, hiển thị tổng ước tính 0,00 USD và chưa có invoice cuối kỳ. Em hiểu rằng còn credit không đồng nghĩa mọi khoản phí đã được bù, cũng như số tiền đang hiển thị chưa phải kết luận cuối cùng.

Các đầu ra và kết quả dọn tài nguyên tạm của bài AWS đã được lưu. Qua tuần này, em tập kiểm tra cả kết quả đúng và lỗi, phân biệt bài đã chạy với kiến thức mới tìm hiểu, đồng thời ghi rõ phần cần xác minh thêm trước khi triển khai.

![Quota Amazon Nova Micro trên Service Quotas Console](/images/week-11-ai/aws-console-nova-micro-quota.png)

*Ảnh chụp trực tiếp Service Quotas: quota token/phút áp dụng cho tài khoản là 0, trong khi giá trị mặc định AWS là 4.000.000. Đây là quota on-demand Amazon Nova Micro tại us-east-1, mã L-CFA4FA0D; giá trị mặc định không phải quota thực tế của tài khoản.*

![Đối chiếu lỗi truy cập Bedrock và kết quả tra cứu invoice](/images/week-11-ai/bedrock-billing.png)

*Ảnh bảng đối chiếu phản hồi AWS đã lưu: lời gọi model trả HTTP 401 và chưa có invoice cho kỳ tháng 12 đang kiểm tra. Không có đáp án Bedrock để đánh giá; invoice_count bằng 0 không chứng minh hóa đơn cuối bằng 0 USD. Ảnh này không phải trạng thái Console được đọc mới.*

Nguồn học: [Quyền truy cập model](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), [Quota Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html), [Bills và invoice](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html).
