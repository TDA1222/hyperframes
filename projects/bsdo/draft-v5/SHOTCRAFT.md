# Thiết kế lượt dựng Shotcraft

Tài liệu này ghi lại lượt dựng trước khi khôi phục phần mở từ bản 80 giây đầu tiên. Xem [mốc bản hiện tại](README.md).

BSDO là video giới thiệu nền tảng kết nối dữ liệu kinh doanh, khách hàng và Sales. Lượt này chỉnh cả chín cảnh dựa trên [lời đọc đã chốt](../storyboard-v5/detail/script-docx.json). Bố cục phần mềm dựng bằng HTML từ storyboard, dữ liệu minh họa, giữ góc nhìn chính diện. Bản duyệt 640 × 360 ở 30 fps dùng giọng Adam nam miền Nam.

Bề mặt giao diện trắng, nền xanh dịu, chữ Noto Sans đậm và các nhóm màu xanh BSDO. Mỗi cảnh có một đối tượng ưu tiên. Cửa sổ đứng yên khi có chữ cần đọc. Các động tác dùng gia tốc đầu và giảm tốc để vào đúng vị trí. Các khoảng giữ cuối là một phần của timeline.

| Cảnh             | Khung     | Mẫu cảnh và cách áp dụng                                                                                                                                           |
| ---------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dữ liệu phân tán | 0–187     | `bezier-source-converge-merge`. Bốn đường và bốn cửa sổ gom cùng tâm sau khi các kết nối đứt xuất hiện.                                                            |
| Laptop           | 188–423   | `spotlight-hero-card`. Khung máy mở từ tâm, một vệt sáng lướt qua mặt kính và giữ tên BSDO.                                                                        |
| Sáu phân hệ      | 424–695   | `deck-deal-flyin`. Thẻ xuất phát từ khối BSDO, lần lượt vào các vị trí cố định của lưới chính diện. Sáu icon đứng yên quanh giây 19.                               |
| Kinh doanh       | 696–1013  | Một vùng đọc ổn định cho 11 popup, ngắt nhóm theo kết quả, bộ lọc và phân tích. Đồ thị nhỏ hiện sau nhãn.                                                          |
| Customer 360     | 1014–1412 | Dùng thẻ hồ sơ làm điểm neo. Con trỏ xác nhận, thẻ thu về góc và ba thẻ dữ liệu mở theo thứ tự lời đọc.                                                            |
| CRM              | 1413–1755 | Biến thể chính diện từ `row-embed`. Theo bố cục V4, hoạt động trượt vào khe bên trái, viền khe sáng khi vào đúng chỗ và thẻ mô tả hiển thị ở phải.                 |
| Dashboard        | 1756–2103 | Tham chiếu cách dẫn mắt bằng số liệu từ `chart-live-moves`. Phần triển khai dùng cột hiện lệch nhịp từ chân với các chỉ số và tháng đã có trên giao diện minh họa. |
| Bốn lợi ích      | 2104–2254 | Dashboard giữ ngữ cảnh ở trái. Bốn kết quả lần lượt lấp các ô ở phải.                                                                                              |
| Kết              | 2255–2445 | Tham chiếu điểm tâm của `circle-match-iris`. Vòng mở đồng tâm ở màn kết, sau đó giữ thương hiệu và thông điệp.                                                     |

Tham chiếu video gốc ở hai đoạn 00:06–00:11 và 00:19–00:28 cung cấp nhịp mở cửa sổ rồi tiến gần, và nhịp gom lớp vào một tâm. Tài liệu và các demo cảnh được đối chiếu trong Gallery của skill. [Animated SaaS Product Promo](https://app.envato.com/search/video-templates/340eda1b-01e0-4ce5-89d2-e6b2160d0db9?itemType=video-templates&term=saas+promo+web) · [Gallery Shotcraft](https://vincentwei1021.github.io/video-shotcraft/).
