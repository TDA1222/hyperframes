# BSDO V5 · Bản nháp 360p

[Bản nháp MP4](../../../deliverables/BSDO_V5_360p.mp4) dài 81,53 giây, 640 × 360 ở 30 fps. Chín phần theo đúng [bản chép lời trong Word](../storyboard-v5/detail/script-docx.json). Giọng đọc tổng hợp Adam, preset nam miền Nam của VieNeu 3.8.5 / VieNeu-TTS-v3-Turbo. Chín tệp FLAC dùng đúng các đoạn đã đo thời gian cho storyboard.

| Mốc      | Nội dung                      |
| -------- | ----------------------------- |
| 00:00.00 | Dữ liệu phân tán              |
| 00:06.27 | Khung chữ BSDO                |
| 00:14.13 | Sáu phân hệ                   |
| 00:23.20 | Doanh số, sản lượng và chỉ số |
| 00:33.80 | Customer 360                  |
| 00:47.10 | CRM tích hợp                  |
| 00:58.53 | Dashboard tổng quan           |
| 01:10.13 | Bốn giá trị                   |
| 01:15.17 | Khung kết BSDO                |

## Bản chỉnh theo mẫu SaaS

Nền xanh đậm, ánh sáng dọc cạnh kính và chuyển động tập trung từng thao tác lấy cảm hứng từ video xem trước 28 giây. V4 là mốc đối chiếu nhịp vào cảnh và các thẻ theo từng từ khóa. Giao diện thực hiện bằng các thành phần HTML nhìn chính diện theo bố cục Word. [SaaS Product Promo – Unique Ai Website](https://app.envato.com/search/video-templates/14835b27-eaca-4d42-a069-920e128c4dad?itemType=video-templates&term=saas+promo+web).

Bốn cửa sổ gom vào điểm sáng. Laptop hiện từ điểm đó rồi thu về khung BSDO ở tâm sáu phân hệ. Các cảnh tính năng vào thẳng giao diện. Popup doanh số có nhãn nhóm Kết quả, Bộ lọc hoặc Phân tích. Customer 360 nhấn vị trí bấm trước khi chuyển thẻ Khách hàng A về góc. Thứ tự và thời lượng của chín đoạn đọc đi theo storyboard.

## CRM và chuyển cảnh

CRM dùng khung tương tác của V4 trong bố cục chính diện ở V5. Khung lịch sử tích lũy Cuộc gọi, Thăm khách, Lịch làm việc, Công việc và Follow-up. Thẻ bên phải theo lời đọc và kết thúc ở Hồ sơ Khách hàng A. Bộ tạo đọc cảnh 07 của V4 để tái sử dụng lịch sử, nội dung thẻ và icon của dự án.

Lớp viền kính đi trước giao diện, các cảnh tính năng lần lượt trượt từ hai hướng rồi dừng. Trong CRM, mỗi thẻ vào từ phải, hoạt động tương ứng sáng lên trong lịch sử và thẻ đi sang trái khi nhường chỗ. Chuyển động giữ giao diện chính diện. [SaaS Product Promo MOGRT – Universal Website Promo](https://app.envato.com/search/video-templates/c6117653-98f3-4b0b-9431-c7f6c85f3269?itemType=video-templates&term=saas+promo+web).

## Màu sáng và nhịp chuyển động mới

Nền xanh sáng, giao diện trắng và tiêu đề đậm tham chiếu ảnh bìa video trên trang Resident. [Video Resident](https://www.youtube.com/watch?v=jpfFKQh3cTM) · [Trang chính chủ](https://resident.vn/).

Bốn cửa sổ gom theo cung cong khi các vòng sáng quay vào một tâm. Vệt sáng ngang nối từ khung cuối của cảnh 01 sang khung đầu cảnh 02. Cách gom và nối cảnh tham chiếu đoạn 00:19–00:28 của mẫu Envato. Laptop tiến gần theo một chuyển động chung cho màn hình và chân máy. Dashboard mở khung trước, sau đó lần lượt hiện KPI, biểu đồ và bảng theo nhịp trong đoạn 00:06–00:11 của mẫu. [Animated SaaS Product Promo](https://app.envato.com/search/video-templates/340eda1b-01e0-4ce5-89d2-e6b2160d0db9?itemType=video-templates&term=saas+promo+web).

## Lượt dựng Shotcraft

[Thiết kế và bảng cảnh](SHOTCRAFT.md) ghi cách áp dụng các mẫu cảnh vào cả chín phần. Bản này dùng cùng composition HyperFrames với giao diện HTML. Mốc thoại khớp các tệp nguồn V5.

## Mở đầu bản sớm và mốc Dashboard

Hai phần mở dùng hình từ bản 80 giây tại commit `5a6fcbe91`. Tệp `assets/intro-v1.mp4` là 342 khung hình đầu đã hạ xuống 640 × 360, cộng 82 khung giữ hình BSDO. Tệp không có tiếng. Hai đoạn giọng Adam V5 chạy theo mốc gốc. Ảnh giữ lấy từ khung cuối để hòa nhẹ vào sáu phân hệ.

Cửa sổ các tính năng giữ nguyên vị trí và kích thước trong khi đọc. Các thẻ CRM đổi nội dung trong cùng một vùng. Mốc Dashboard nằm trong `dashboardPhrases` của `build.cjs`, tính từ đầu tệp giọng phần 07 và làm tròn theo 30 fps.

| Mốc trên video | Ý trong lời đọc          | Hình tương ứng                         |
| -------------- | ------------------------ | -------------------------------------- |
| 00:59.80       | Dashboard tổng quan      | Hiện khung công cụ                     |
| 01:00.90       | Kết nối chỉ số trọng yếu | Mở bốn KPI                             |
| 01:02.53       | Góc nhìn toàn diện       | Hiện biểu đồ, cơ cấu và bảng khu vực   |
| 01:06.63       | Theo dõi                 | Nhấn mục Đạt kế hoạch                  |
| 01:07.20       | Phân tích                | Nhấn biểu đồ và vùng đối chiếu khu vực |
| 01:07.80       | Ra quyết định            | Hiện nhãn quyết định                   |
| 01:08.73       | Dựa trên dữ liệu         | Nhấn bảng kết quả khu vực              |

## Sửa và xuất lại

- Chạy `git lfs pull` để lấy audio và video. `index.html` là composition gốc. Chín cảnh trong `compositions/` chứa giao diện HTML chỉnh sửa được. `assets/motion.js` điều khiển các chuyển động trên một timeline GSAP cho mỗi cảnh.
- Nếu cập nhật bố cục hoặc timecode trong storyboard, chạy lại bộ tạo sau khi phục vụ thư mục dự án BSDO trên máy. Bộ tạo đọc hình từ bản storyboard HTML và thời lượng chín tệp FLAC. Việc chỉnh trực tiếp các cảnh đã tạo sẽ cần áp lại sau khi chạy bộ tạo.
- Font Noto Sans rút gọn cho tiếng Việt và các hiệu ứng âm thanh kế thừa từ bản V4 và V2. Bản nháp có lời đọc và hiệu ứng ở thao tác chính.

```bash
python -m http.server 5382 --bind 127.0.0.1 --directory projects/bsdo
```

```bash
node projects/bsdo/draft-v5/build.cjs http://127.0.0.1:5382/storyboard-v5/detail/
node packages/cli/dist/cli.js lint projects/bsdo/draft-v5
node packages/cli/dist/cli.js check projects/bsdo/draft-v5
node packages/cli/dist/cli.js render projects/bsdo/draft-v5 --format mp4 --quality draft --crf 20 --fps 30 --output deliverables/BSDO_V5_360p.mp4
```

[Kết quả duyệt kỹ thuật](REVIEW.md)
