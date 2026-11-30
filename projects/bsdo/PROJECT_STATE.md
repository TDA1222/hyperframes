# PROJECT_STATE — BSDO

## Lượt duyệt hiện tại

- [Storyboard V5 chi tiết theo lời thoại](../../deliverables/BSDO_Storyboard_V5_ChiTiet.pdf) là tài liệu duyệt mới nhất. Gồm 81 khung minh họa trong 10 phần, gồm nhịp 04B. Mỗi khung có timecode vào–ra, lời đọc nguyên văn hoặc khoảng nghỉ, bố cục và chỉ dẫn chuyển động. [Dữ liệu khung](storyboard-v5/detail/frames.json) và [nguồn trình bày](storyboard-v5/detail/index.html) nằm cùng nhánh.
- Mốc cụm lời dựa trên bản đọc Adam nam miền Nam đang dùng. Các điểm chia trong câu lấy từ nhận dạng từ cục bộ, làm mốc tham chiếu khi dựng. Tổng 2.942 frame ở 30 fps. Kiểm tra đã đối chiếu đủ nguyên văn 27 cụm thoại, không hụt khoảng timecode từ đầu đến cuối.

- [Storyboard V5](../../deliverables/BSDO_Storyboard_V5.pdf) bám thứ tự chín hình trong `hinh.docx`, gồm trang bảng màu và chín khung 16:9. [Bảng tổng quan](../../deliverables/BSDO_Storyboard_V5_Overview.jpg) và [nguồn chỉnh sửa](storyboard-v5/index.html) nằm cùng nhánh.
- Bảng màu thương hiệu theo ảnh người dùng gửi gồm xanh chủ đạo `#299342`, xanh đậm `#005812`, xanh chanh `#00E722` và trắng `#EDF4EC`. Chín khung dùng cùng hệ màu cho tiêu đề, sidebar, thẻ, biểu đồ, đường nối và trạng thái. Gradient `#00E722 → #005812` có mẫu trên trang bìa và được dùng ở cảnh giới thiệu, cột nổi bật và cảnh kết. Đỏ đánh dấu điểm đứt kết nối.
- Khung 02 chỉ hiện màn hình BSDO / Business Platform ở giữa, với vòng sáng xanh chanh trên nền xanh đậm. Phần giới thiệu chức năng bắt đầu ở khung 03.
- Nhịp 04B giữ phần đội ngũ trong lời đọc V4. Các mốc trên storyboard là tham chiếu từ bản giọng Adam nam miền Nam đã có. Trạng thái V5 đang chờ duyệt màu và khung hình.

## Bản dựng V4 để đối chiếu

- Nhánh bàn giao chung `bsdo-video-download` tại `TDA1222/hyperframes`.
- Storyboard V4 đã được người dùng duyệt. Đã dựng đủ 10 phần. Bản 360p hiện tại đã chỉnh motion và màu theo góp ý sau lượt duyệt V4. Tệp duyệt gốc trong `approved-v4/` giữ nguyên nội dung tại thời điểm bàn giao.
- [Nguồn bản nháp V4](draft-v4/README.md) chứa composition HTML, chuyển động GSAP, 10 tệp thoại FLAC và mốc từng cụm đọc. Giọng tổng hợp Adam, preset nam miền Nam của VieNeu 3.8.5 / VieNeu-TTS-v3-Turbo.
- [BSDO_V4_360p.mp4](../../deliverables/BSDO_V4_360p.mp4) là bản chờ duyệt hình và giọng. H.264 640 × 360, 30 fps, 2.942 khung hình, dài 98,067 giây. Âm thanh AAC stereo 48 kHz. Dựng theo thời lượng đọc đã đo.
- 0–10 giây mở bằng thẻ dữ liệu rời rạc, gom về giữa rồi hiện màn hình BSDO. Sau đó lần lượt giới thiệu các nhóm chức năng. Sáu icon đứng yên quanh giây 19.
- Đoạn doanh số có 12 popup theo từ khóa, gồm doanh số, sản lượng, KPI và tăng trưởng. Customer 360 thu thẻ Khách hàng A về góc trên trái sau click rồi mở sáu thẻ chi tiết theo thứ tự. Xanh lá sáng là màu chủ đạo, các nhóm dữ liệu dùng thêm xanh dương, tím, cam và hồng. Số liệu và hồ sơ trên màn hình là minh họa.

## Kết quả kiểm tra

- Hyperframes lint qua 11 tệp HTML. Browser check qua 42 mốc bố cục và 41 phép kiểm tra tương phản, với 0 lỗi. Còn 41 cảnh báo thời gian đọc, chủ yếu ở tiêu đề và các popup đổi nhanh theo lời.
- Ba ảnh trình duyệt ở 18,95, 19,00 và 19,20 giây giống nhau từng pixel. Đã kiểm tra đoạn gom thẻ, 12 popup doanh số, thứ tự click rồi thu thẻ và 6 thẻ chi tiết Customer 360.
- FFmpeg giải mã toàn bộ hình và tiếng thành công. Cả 10 đoạn thoại trong bản mix khớp mốc nguồn trong vòng 1 khung hình. Mức tổng hợp −15,5 LUFS, true peak −1,7 dBFS.

## Bước tiếp theo

1. Duyệt storyboard V5 chi tiết theo lời thoại và các mốc hành động trước khi dựng video.
2. Khi V5 được duyệt, dựng bản nháp 360p từ storyboard trên cùng nhánh. Chỉ xuất 1080p khi có đồng ý riêng. Video 80 giây/1080p và 99 giây/360p là các bản cũ.
3. Trước khi đổi tài khoản, lưu source, audio, mốc dựng và kết quả kiểm tra ở đây, rồi commit và push cùng nhánh. Gói ZIP là bản chụp lúc bàn giao ban đầu.
