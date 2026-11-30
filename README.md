# Báo cáo thực tập FCAJ — Trần Phúc Nguyên

Mã nguồn website báo cáo thực tập được biên soạn bằng Hugo, gồm hai ngôn ngữ: tiếng Việt và tiếng Anh. Tiếng Việt là bản nội dung gốc.

## Nội dung

- Worklog theo tuần.
- Proposal và Workshop kỹ thuật FLASHRUSH.
- Các bài blog và sự kiện tham gia.
- Tự đánh giá, chia sẻ và góp ý.
- Hình ảnh, sơ đồ và tài liệu tải xuống liên quan.

Phạm vi được phân công trong FLASHRUSH: Lambda, API Gateway và S3. Tài liệu dự án chung và kết quả cá nhân được trình bày theo phạm vi trong báo cáo.

## Chạy trên máy

Cài Hugo Extended phiên bản **0.134.3**, sau đó chạy tại thư mục gốc repository:

```sh
hugo server --disableFastRender --port 1314 --baseURL http://localhost:1314/
```

Mở tiếng Việt tại `http://localhost:1314/vi/` hoặc tiếng Anh tại `http://localhost:1314/en/`.

## Cấu trúc

| Thư mục/tệp | Nội dung |
| --- | --- |
| `content/` | Các trang Markdown Việt–Anh |
| `data/profile.toml` | Thông tin sinh viên dùng trên website |
| `static/` | Ảnh, sơ đồ, JavaScript và tài liệu tải xuống |
| `layouts/` | Template và shortcode tùy chỉnh |
| `themes/hugo-theme-learn/` | Theme được lưu trực tiếp, gồm các chỉnh sửa đang sử dụng |
| `config.toml` | Cấu hình Hugo |
| `.github/workflows/hugo.yml` | Tự build và triển khai GitHub Pages khi push lên `main`, hoặc chạy thủ công |

Không cần khởi tạo submodule: mã nguồn theme đã được lưu trong repository. Các thư mục build, cache, hồ sơ nội bộ và công cụ chỉ dùng trên máy được loại trừ bằng `.gitignore`.

## GitHub Pages

Website công khai:

- [Tiếng Việt](https://tranphucnguyen-ai.github.io/fcaj-report-tran-phuc-nguyen/vi/)
- [English](https://tranphucnguyen-ai.github.io/fcaj-report-tran-phuc-nguyen/en/)

GitHub Pages sử dụng nguồn GitHub Actions. Khi push lên nhánh `main`, workflow build bằng Hugo Extended 0.134.3 rồi xuất bản website. Theme được lưu trực tiếp trong repository; không cần submodule hay khóa AWS để triển khai báo cáo.

Để kiểm tra bản build:

```sh
hugo --minify
```

Kết quả sinh trong `public/`; không commit thư mục này vào nhánh nguồn.

## Nguồn tham khảo

- Template: [thienluhoan/fcj-workshop-template](https://github.com/thienluhoan/fcj-workshop-template), commit `c49d6013b9339beee033cfb09bf97e6690180511`.
- Theme: [matcornic/hugo-theme-learn](https://github.com/matcornic/hugo-theme-learn); giữ giấy phép trong thư mục theme.
- Proposal và Workshop kế thừa tài liệu dự án chung FLASHRUSH; nguồn chi tiết và phạm vi kết quả được ghi trong các trang tương ứng.
