# Duyệt kỹ thuật bản V5 360p

## Lượt mở đầu và Dashboard

- Phần hình từ bản 80 giây xuất hiện suốt 424 khung đầu. 342 khung đầu phát ở 30 fps. 82 khung cuối giữ hình BSDO để hết lời giới thiệu. Kiểm tra nối cảnh ở 14,13–14,65 giây.
- Cảnh Dashboard quét từ 59,8 đến 68,73 giây theo các cụm từ trong lời đọc. Đã kiểm tra toàn cảnh khi đọc “hỗ trợ Sales và Ban lãnh đạo”, bốn KPI khi nói “chỉ số”, thẻ Đạt kế hoạch khi nói “theo dõi”, biểu đồ và đối chiếu vùng khi nói “phân tích”, nhãn quyết định và bảng khi đọc “dựa trên dữ liệu”.
- HyperFrames không báo lỗi. Có 51 phép kiểm tra tương phản và một cảnh báo tràn của lớp trang trí. Các cảnh báo nhịp gồm khoảng giữ có chủ ý, các popup ngắn theo lời và chữ nhỏ trong dữ liệu nền.

## Lượt Shotcraft trước

- Đã đối chiếu bố cục với V4 và video xem trước của mẫu Envato. Đã xem mẫu của chín phần, các điểm nối và mẫu thu nhỏ. Bản mới dùng nền xanh đậm, mép sáng và popup sáng nổi trên giao diện. Bốn cửa sổ gom về tâm trước khi laptop hiện. Laptop ở cảnh 02 chỉ mang tên nền tảng. Hai ảnh tại 18,96 và 19,10 giây giống nhau từng pixel. Đã kiểm tra thẻ Khách hàng A đổi vị trí trước khi hiện lần lượt ba popup.
- HyperFrames lint và trình duyệt không có lỗi. Đã chạy 95 phép kiểm tra tương phản. Ba cảnh báo lint về lớp trang trí dùng z-index âm và một cảnh báo tràn hình ở vệt sáng nền Dashboard. Có 42 cảnh báo thời gian đọc và 6 cảnh báo cỡ chữ từ bộ kiểm tra. Ở 360p, các popup ngắn và chi tiết trong bảng nền là phần khó đọc nhất. Các tiêu điểm dùng chữ lớn riêng theo từng nhịp.
- FFmpeg giải mã trọn 2.446 khung H.264 và tiếng AAC stereo 48 kHz. Đối chiếu dạng sóng cho cả chín đoạn đọc khớp vị trí trong sai số 1 ms. Mức tổng hợp −16,58 LUFS, true peak −1,13 dBTP. Độ tự nhiên và phát âm của giọng tổng hợp cần được duyệt bằng tai.

CRM đã kiểm tra các mốc thẻ cuộc gọi, thăm khách, lịch làm việc, lịch sử, công việc, Follow-up và hồ sơ cuối. Đã kiểm tra các khung sát điểm chuyển từ Customer 360 vào CRM và từ CRM sang Dashboard. Các thẻ lần lượt xuất hiện cùng hoạt động tương ứng bên trái.

Lượt mở đầu mới đã xem liên tiếp các mẫu từ 4,45 đến 10,90 giây để kiểm tra quỹ đạo gom thẻ, vệt sáng nối cảnh và cú tiến gần laptop. Hai mẫu quanh giây 19 tiếp tục giống nhau từng pixel. Dashboard đã kiểm tra thứ tự hiện KPI, biểu đồ và bảng trước khi tiến gần. Không có lỗi tương phản trong lượt kiểm tra màu sáng.

Lượt Shotcraft đã kiểm tra mẫu từ cả chín cảnh. Đoạn 24–33 giây giữ một khung popup qua các nhóm số liệu. Đoạn 38–42 giây kiểm tra thứ tự bấm, thu thẻ và hiện dữ liệu. Đoạn 47–59 giây kiểm tra từng dòng lịch sử CRM. Đoạn Dashboard chỉnh khoảng dưới bảng để hàng cuối nằm trong khung.

Rà độc lập theo checklist Shotcraft đã đối chiếu mốc 18,77–19,40 giây, CRM 50–57 giây, đủ chín đoạn tiếng và các cảnh 360p. Đã sửa hàng cuối Dashboard ở mốc 62,37 và 67,93 giây, căn viền theo khối dữ liệu và đưa nhãn quyết định lên thanh tiêu đề. Nội dung nền nhỏ và các popup ngắn vẫn cần duyệt ở tốc độ xem thực.
