# BSDO — bàn giao sang tài khoản/workspace Business

## Trạng thái
- Người dùng đã duyệt storyboard V4 (10 phần, 24 khung).
- CHƯA dựng video theo V4. Code trong baseline-v2 là bản cũ để tận dụng, KHÔNG phải hiện thực của V4.
- Giọng yêu cầu: nam miền Nam, rõ ràng. Chưa tạo được voice. Đã cài thử VieNeu 3.8.5 ở máy trước; chưa tải model. Người dùng báo đã mở Internet và xuất bản môi trường, nhưng chưa kiểm tra kết nối lại trên máy đang dùng.
- File video 80s/1080p và bản 99s/360p trên GitHub là bản CŨ, không đại diện V4.

## Yêu cầu đã chốt
1. BSDO chỉ dùng chữ BSDO / Business Platform. Không dùng biểu tượng logo lá, cột, swoosh, logo tự tạo.
2. Từ ô 05 trở đi: nền desktop và cửa sổ phần mềm, không laptop, khung thiết bị hoặc bàn phím. Ô 02 và 04 trong storyboard có laptop.
3. Mỗi phần có trang tiêu đề trước nội dung, chuyển độc lập bằng cắt/fade ngắn. Không mang vật thể từ phần trước sang phần sau.
4. Sáu thẻ chữ quanh BSDO, không chứa giao diện thu nhỏ.
5. Doanh số phóng to, dừng khoảng 0,5 giây rồi mới đọc và chuyển sang sản lượng.
6. Sơ đồ quản lý có một quản lý phía trên, ba nhân viên dưới; một nhân viên có dấu ✓ và nhận nhiệm vụ.
7. Customer 360: khung xuất hiện trước lời đọc; thẻ khách hàng; click mới mở các thông tin, trang trại/quy mô, lịch sử, sản phẩm, doanh số, sản lượng; popup đúng ý nhu cầu/tiềm năng.
8. CRM: popup cuộc gọi, lịch thăm, công việc và nhắc chăm sóc xuất hiện theo giọng. Có lịch sử tương tác gắn với khách hàng.
9. Dashboard: khung → khối nội dung → biểu đồ → số liệu. Phân tích toàn quốc/khu vực/chi nhánh/khách hàng.
10. Bốn giá trị: Ít thời gian tìm kiếm. Hiểu khách hàng hơn. Chủ động hơn. Hiệu quả hơn.
11. Đo thời lượng voice thực tế và căn chuyển động; KHÔNG ép 80s, 99s hay 118s. Tiêu đề dự kiến 0,8–1,2s, phải căn lại.
12. CHỈ xuất nháp 640x360, 30fps để duyệt hình và giọng. CHỈ xuất 1080p sau khi người dùng đồng ý riêng.
13. Người dùng muốn link GitHub tải MP4 vì tải artifact trực tiếp từng thất bại. Repo hiện dùng TDA1222/hyperframes, nhánh bsdo-video-download. Xác nhận tài khoản Business có quyền GitHub trước khi push; không chia sẻ token.

## Nội dung gói
- approved-v4/: storyboard.json là nguồn trạng thái đã duyệt; Word và bốn bảng hình.
- baseline-v2/: dự án HTML/GSAP cũ và assets để tái sử dụng; phải sửa theo V4 trước khi render.
- tools/build-bsdo-review-v2.py: generator V2 để tham khảo, không chạy đè approved-v4.
- Không có credentials, token, .git, cấu hình đăng nhập hoặc venv trong gói.

## Bắt đầu ở Business
Giải nén vào /workspace. Đọc approved-v4/storyboard.json và Word, kiểm tra repo/hướng dẫn AGENTS.md. Cài Node.js 22+, FFmpeg, Chromium/HyperFrames theo repo. Tiếp tục từ baseline-v2 nhưng giữ bản sao trước khi chỉnh. Lựa chọn/tạo giọng nam miền Nam, đo timestamps, cập nhật 10 phần V4, kiểm tra và xuất 360p có voice. Chưa xuất 1080p.


## Chuyển qua lại Business và Plus bằng GitHub
Nguồn cập nhật chung là thư mục `projects/bsdo/` trên nhánh `bsdo-video-download` của repo `TDA1222/hyperframes`.

Trước khi làm tiếp, đọc `PROJECT_STATE.md` và lấy code mới nhất từ nhánh này. Sau mỗi đợt làm, lưu code chỉnh sửa, giọng đọc đã tạo, timestamps, storyboard và ghi chú kiểm tra vào thư mục dự án, cập nhật `PROJECT_STATE.md`, commit và push cùng nhánh. Chỉ cập nhật công việc liên quan BSDO, không ghi đè thay đổi khác. Nếu người dùng chuyển tài khoản, hướng dẫn bên tài khoản còn lại đọc phiên bản đã push. Không cần đóng gói lại ZIP mỗi lần.

ZIP ở `deliverables/BSDO_Business_Handoff.zip` là ảnh chụp thời điểm bàn giao ban đầu. Thư mục `projects/bsdo/` mới là nơi phải xem trạng thái mới nhất. Quyền truy cập GitHub/Codex của mỗi tài khoản được thiết lập riêng; không chuyển file đăng nhập hoặc token.
