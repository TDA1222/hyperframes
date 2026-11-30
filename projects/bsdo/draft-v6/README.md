# BSDO V6 · Bản dựng mới

[Bản 360p](../../../deliverables/BSDO_V6_360p.mp4) · [Storyboard có ảnh từng nhịp](../../../deliverables/BSDO_Storyboard_V6.pdf) · [Phân cảnh và lời đọc](STORYBOARD.md)

Toàn bộ hình, bố cục và chuyển động được dựng mới từ chín đoạn lời trong `hinh.docx`. Các màn Báo cáo Sản lượng, Customer 360, CRM và Sales Workspace dùng HTML, CSS và SVG chính diện theo nội dung mẫu. Số liệu, tên khách hàng và hoạt động trên màn hình là minh họa. Video có thời lượng 84,13 giây, 640 × 360 ở 30 fps, với giọng đọc tổng hợp Adam nam miền Nam đã dùng cho cùng kịch bản.

Ba chặng hình gồm dữ liệu rời rạc hội tụ vào nền tảng, thao tác trên phần mềm và lợi ích trong công việc. Nền xanh đậm tạo tương phản cho đầu và cuối. Nền ngà xanh làm rõ giao diện ở phần giữa. Bốn màu thương hiệu là `#299342`, `#005812`, `#00E722` và `#EDF4EC`. Lục lam, tím và cam nhạt nhận diện các nhóm khác nhau.

| Mốc         | Hình và chuyển động                                                                             | Mẫu Shotcraft                                                                                                                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0,00–14,13  | Các ô dữ liệu rời có dấu ngắt, lượn vào tâm rồi hiện laptop với logo                            | Easing theo từng pha để các ô giảm tốc trước khi qua màn hình                                                                                                                                                                    |
| 14,13–23,20 | Sáu phân hệ lần lượt hiện. Icon đứng yên quanh 19 giây, sau đó sáu đường kết nối được vẽ từ tâm | [integration-hub-map](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/ui-entrance/integration-hub-map)                                                                                                         |
| 23,20–34,90 | Chữ chứa biểu đồ mở Báo cáo Sản lượng. 11 popup hiện theo từ khóa đọc                           | [text-as-mask](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/opening/text-as-mask)                                                                                                                           |
| 34,90–48,20 | Click hồ sơ, nổi thẻ bằng bóng đổ, thu nhỏ lên góc trái, mở ba nhóm thông tin theo lời          | contact-shadow-lift trong [element-body-moves](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/ui-entrance/element-body-moves)                                                                                 |
| 48,20–59,63 | CRM đặt lịch sử bên trái, thao tác bên phải. Mỗi hoạt động vào một dòng đúng vị trí             | [row-embed](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/ui-entrance/row-embed)                                                                                                                             |
| 59,63–71,23 | Các lớp KPI, biểu đồ và bảng tách ở câu “góc nhìn toàn diện”; khép lại trước “theo dõi”         | Exploded View trong [space-camera-moves](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/camera/space-camera-moves)                                                                                            |
| 71,23–76,27 | Bốn thẻ lợi ích lần lượt chạy viền và sáng lên theo từng câu                                    | Bento Light-Up trong [wall-reveal-moves](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/ui-entrance/wall-reveal-moves)                                                                                        |
| 76,27–84,13 | Các thẻ xoay cạnh, chụm lại. Vòng sáng nở. Từ khóa đi ra phía rìa quanh logo BSDO               | [card-flock-tumble](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/transition/card-flock-tumble) và [flying-words](https://github.com/Vincentwei1021/video-shotcraft/tree/main/demos/typography/flying-words) |

## Tạo lại bản nháp

Chạy từ thư mục gốc của repo. `build.cjs` tạo composition, mốc dựng và bảng storyboard. Script lấy lời và mốc thoại đã căn từ kịch bản, đồng thời chép giọng, font và GSAP từ assets có sẵn trong repo. Chỉnh mô tả hình trong `storyboard.json`, chỉnh giao diện trong `build.cjs` và `assets/design.css`.

```bash
node projects/bsdo/draft-v6/build.cjs
node_modules/.bin/oxfmt projects/bsdo/draft-v6/{index.html,assets/plan.js}
node packages/cli/dist/cli.js render projects/bsdo/draft-v6 \
  --video-frame-format png --format mp4 --quality draft --crf 20 --fps 30 \
  --output /tmp/bsdo-v6.mp4
python projects/bsdo/draft-v6/storyboard_pdf.py /tmp/bsdo-v6.mp4 deliverables/BSDO_Storyboard_V6.pdf
```

Cần FFmpeg và Python có ReportLab để tạo storyboard PDF từ những khung trích trong bản nháp.
