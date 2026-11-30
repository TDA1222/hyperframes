# PROJECT_STATE — BSDO

## Trạng thái hiện tại

- Nhánh bàn giao chung `bsdo-video-download` tại `TDA1222/hyperframes`.
- Storyboard V4 đã được người dùng duyệt. Đã dựng đủ 10 phần và đối chiếu với 24 khung V4. Tệp duyệt gốc trong `approved-v4/` giữ nguyên nội dung tại thời điểm bàn giao.
- [Nguồn bản nháp V4](draft-v4/README.md) chứa composition HTML, chuyển động GSAP, 10 tệp thoại FLAC và mốc từng cụm đọc. Giọng tổng hợp Adam, preset nam miền Nam của VieNeu 3.8.5 / VieNeu-TTS-v3-Turbo.
- [BSDO_V4_360p.mp4](../../deliverables/BSDO_V4_360p.mp4) là bản chờ duyệt hình và giọng. H.264 640 × 360, 30 fps, 2.942 khung hình, dài 98,067 giây. Âm thanh AAC stereo 48 kHz. Dựng theo thời lượng đọc đã đo.
- Hình chỉ dùng chữ BSDO / Business Platform cho thương hiệu. Laptop xuất hiện trong khung 02 và 04. Từ khung 05, các phần dùng nền desktop và cửa sổ phần mềm. Số liệu và hồ sơ khách hàng trên màn hình là minh họa.

## Kết quả kiểm tra

- Hyperframes lint qua 11 tệp HTML. Browser check qua 27 mốc bố cục và 36 phép kiểm tra tương phản, với 0 lỗi. Còn 26 cảnh báo nhịp đọc, chủ yếu ở tiêu đề 1 giây và các popup đổi theo lời.
- Đã đối chiếu 24 ảnh trích từ MP4 với storyboard. FFmpeg giải mã toàn bộ hình và tiếng thành công. Cả 10 đoạn thoại trong bản mix khớp mốc nguồn trong vòng 1 khung hình. Mức tổng hợp −15,5 LUFS, true peak −1,7 dBFS.

## Bước tiếp theo

1. Người dùng duyệt bản 360p, ưu tiên nhịp đọc, phát âm tên tiếng Anh và thời gian đọc popup CRM/Customer 360.
2. Nếu có góp ý, cập nhật nguồn và dựng lại 360p trên cùng nhánh. Chỉ xuất 1080p khi có đồng ý riêng. Video 80 giây/1080p và 99 giây/360p là các bản cũ.
3. Trước khi đổi tài khoản, lưu source, audio, mốc dựng và kết quả kiểm tra ở đây, rồi commit và push cùng nhánh. Gói ZIP là bản chụp lúc bàn giao ban đầu.
