# BSDO V4 · Bản nháp có lời đọc

Storyboard V4 đã duyệt nằm trong [approved-v4](../approved-v4/storyboard.json). Bản dựng gồm 10 phần. Motion đã cập nhật theo lượt duyệt sau V4, với mở đầu liên tục từ dữ liệu rời rạc sang màn hình BSDO. Font, GSAP và ba hiệu ứng âm thanh lấy từ V2. Số liệu, khách hàng và giao diện trên màn hình dùng dữ liệu minh họa.

## Mốc xem nhanh

| Thời điểm | Phần                  | Khung V4 |
| --------- | --------------------- | -------- |
| 00:00.00  | Dữ liệu phân tán      | 01–02    |
| 00:06.13  | Giải pháp BSDO        | 03–04    |
| 00:14.27  | Sáu phân hệ kết nối   | 05–06    |
| 00:22.80  | Doanh số và sản lượng | 07–09    |
| 00:34.70  | Đội ngũ và quản lý    | 10–11    |
| 00:43.17  | Customer 360          | 12–16    |
| 00:58.37  | CRM                   | 17–19    |
| 01:11.43  | Dashboard             | 20–21    |
| 01:25.77  | Bốn giá trị           | 22–23    |
| 01:31.63  | Thương hiệu kết thúc  | 24       |

## Tham khảo chuyển động

- Cách hướng nhiều lớp về cùng tâm và phân biệt lớp bằng màu sáng. [Webflow · A New Era of No Code](https://www.ordinaryfolk.co/project/webflow-a-new-era-of-no-code), [Webflow Ecommerce](https://www.ordinaryfolk.co/project/webflow-ecommerce), [Webflow · Welcome to the Age of No Code](https://www.ordinaryfolk.co/project/webflow-welcome-to-the-age-of-no-code)
- Cách giữ khung giao diện làm điểm tựa trong khi từng lớp nội dung xuất hiện theo thao tác. [Framer](https://www.framer.com/), [Slack Channels](https://a.slack-edge.com/5cb5052/marketing/img/homepage/revamped-25/hero/hp-channels.mp4), [Slack Workflows](https://a.slack-edge.com/5cb5052/marketing/img/homepage/revamped-25/hero/hp-workflows.mp4)

## Chỉnh sửa và xuất lại 360p

- Cài Git LFS và chạy `git lfs pull` để lấy MP4, audio và font trên bản checkout mới.
- Sửa bố cục và nội dung trong `compositions/` và `assets/style.css`. Sửa chuyển động trong `assets/motion.js`.
- `assets/voice/` có 10 tệp FLAC. `voice-timings.json` lưu thời điểm và độ dài từng cụm đọc trong tệp tương ứng. `assets/cues.js` và `timeline.json` đưa các mốc này vào hình. Các mốc từ chính cho đoạn doanh số và Customer 360 được căn thêm bằng nhận dạng lời đọc cục bộ. Các phần khác bám theo mốc cụm đọc.
- Voice dùng VieNeu 3.8.5, model [VieNeu-TTS-v3-Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), preset **Adam** (nam miền Nam, giọng tự nhiên). `narration-cues.json` giữ nguyên lời V4. Bộ tạo voice phiên âm một số tên tiếng Anh và chữ viết tắt cho máy đọc.
- Khi cần tạo lại audio, cài `vieneu==3.8.5` trong môi trường Python riêng rồi chạy `python generate-voice.py --cache /đường/dẫn/cache` trong thư mục này. Lần đầu cần tải checkpoint và codec.
- Chạy `python build-timeline.py` trong thư mục này sau khi thay đổi mốc voice. Các lệnh sau chạy từ thư mục gốc của repo đã build.

```bash
node packages/cli/dist/cli.js lint projects/bsdo/draft-v4
node packages/cli/dist/cli.js check projects/bsdo/draft-v4
node packages/cli/dist/cli.js render projects/bsdo/draft-v4 --format mp4 --quality draft --crf 20 --fps 30 --workers 3 --output deliverables/BSDO_V4_360p.mp4
```

[Bản nháp 360p](../../../deliverables/BSDO_V4_360p.mp4) dùng 640 × 360, 30 fps. Mốc duyệt tiếp theo là hình, nhịp và giọng đọc. Xuất 1080p cần xác nhận riêng của người dùng.
