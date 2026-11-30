from pathlib import Path
import json,zipfile
from docx import Document
from docx.shared import Cm,Pt,RGBColor

P=Path(__file__).resolve().parent
old=json.loads(Path('/workspace/bsdo-review-v3/storyboard.json').read_text())
updates=[
('01–02','DỮ LIỆU PHÂN TÁN','Trang tiêu đề mở đầu riêng. Cắt sang nhân viên làm việc với laptop; các cửa sổ dữ liệu xuất hiện rời rạc, đường kết nối đứt đoạn và dấu X đỏ hiện lần lượt. Kết thúc cảnh, cắt sang trang tiêu đề phần tiếp theo.'),
('03–04','BSDO Business Platform','Trang tiêu đề chỉ có chữ BSDO và Business Platform. Cắt sang hình laptop xuất hiện độc lập, trên màn hình chỉ có tên phần mềm bằng chữ. Không dùng biểu tượng logo. Không mang các cửa sổ từ cảnh dữ liệu phân tán sang cảnh này.'),
('05–06','TỔNG QUAN CÁC PHÂN HỆ','Trang tiêu đề riêng trên nền desktop trắng–xanh lá. Sau đó chữ BSDO ở giữa, sáu thẻ thông tin và biểu tượng chức năng xuất hiện xung quanh theo lời đọc: Doanh số, Sản lượng, Đội ngũ kinh doanh, Khách hàng, CRM, Dashboard. Các thẻ không chứa ảnh giao diện. Không có laptop hoặc khung thiết bị.'),
('07–09','DOANH SỐ & SẢN LƯỢNG','Trang tiêu đề riêng trước khi mở cửa sổ ứng dụng trực tiếp trên nền desktop. Khi đọc “Theo dõi doanh số”, phóng vào phần doanh số, các cột tăng và số liệu hiện. Giữ khoảng 0,5 giây rồi mới đọc và chuyển sang sản lượng. Tiếp theo nhấn KPI, tăng trưởng, bộ lọc, so sánh kết quả và mục tiêu. Chuyển động nằm trong cửa sổ giao diện, không có laptop.'),
('10–11','ĐỘI NGŨ KINH DOANH','Trang tiêu đề riêng. Sau đó mở thẻ nhân viên và kết quả trực tiếp trên nền desktop. Thanh tiến độ chạy, số liệu hiện sau; kéo lùi thành sơ đồ một quản lý ở trên, ba nhân viên bên dưới. Một nhân viên được đánh dấu ✓ và nhận thẻ phân công. Kết thúc bằng cắt gọn, không kéo sơ đồ sang phần Customer 360.'),
('12–16','CUSTOMER 360','Trang tiêu đề riêng. Mở khung Customer 360 trực tiếp trên nền desktop, giữ khoảng 0,5–0,8 giây trước lời đọc. Thẻ khách hàng xuất hiện; con trỏ click mới mở thông tin, trang trại và quy mô, lịch sử mua hàng, sản phẩm sử dụng, doanh số và sản lượng. Popup Tổng quan, Nhu cầu và Tiềm năng lần lượt xuất hiện theo lời đọc. Không có laptop.'),
('17–19','CRM — QUẢN LÝ TƯƠNG TÁC KHÁCH HÀNG','Trang tiêu đề CRM riêng. Sau đó các popup ghi nhận cuộc gọi, thăm khách, cuộc họp, lịch làm việc, công việc và nhắc chăm sóc xuất hiện nối tiếp trên nền desktop. Mỗi thời điểm có một popup chính. Timeline kết nối các hoạt động với hồ sơ khách hàng trong chính phần CRM. Kết thúc bằng cắt sang trang tiêu đề Dashboard.'),
('20–21','DASHBOARD TỔNG QUAN — PHÂN TÍCH ĐA CẤP','Trang tiêu đề riêng. Cửa sổ Dashboard xuất hiện trực tiếp trên nền desktop theo thứ tự: khung, các khối nội dung, cột biểu đồ, đường xu hướng rồi số liệu. Nhấn doanh số, sản lượng, khách hàng, kế hoạch; chuyển cấp Toàn quốc → Khu vực → Chi nhánh → Khách hàng. Không có laptop và không nhận thẻ dữ liệu bay từ phần trước.'),
('22–23','LỢI ÍCH MANG LẠI','Trang tiêu đề riêng. Sau đó bốn thẻ thông điệp xuất hiện theo lời đọc: Ít thời gian tìm kiếm; Hiểu khách hàng hơn; Chủ động hơn; Hiệu quả hơn. Biểu tượng chức năng và chữ lớn trên nền desktop. Kết thúc bằng fade ngắn sang trang kết, không thu các thẻ thành logo.'),
('24','BSDO Business Platform','Trang kết độc lập chỉ dùng chữ BSDO, Business Platform và thông điệp “Kết nối dữ liệu. Thúc đẩy kinh doanh.” Nền desktop trắng–xanh lá; tên phần mềm xuất hiện trước, câu thông điệp hiện theo giọng đọc, giữ thêm khoảng 1,5–2 giây sau lời kết. Không dùng biểu tượng logo, laptop hoặc khung thiết bị.')
]
scenes=[]
for s,(frames,title,visual) in zip(old['scenes'],updates):
 scenes.append({'id':s['id'],'title':s['title'],'title_page':title,'frames':frames,'visual':visual,'voice':s['voice']})
rules=[
'Chỉ dùng chữ BSDO và Business Platform để thể hiện tên phần mềm. Không dùng biểu tượng lá, cột biểu đồ, swoosh hay biểu tượng thương hiệu tự tạo. Biểu tượng chức năng trong các thẻ vẫn được sử dụng.',
'Từ ô 05 trở đi chỉ có nền desktop và cửa sổ phần mềm; không dùng laptop, màn hình vật lý, viền thiết bị, bàn phím hoặc máy tính bảng. Hai hình mở đầu 02 và 04 có thể giữ laptop.',
'Mỗi phần mở đầu bằng trang tiêu đề độc lập, sau đó mới vào nội dung. Trang kết đã là một trang thương hiệu độc lập nên không thêm một trang tên giống hệt phía trước.',
'Giữa các phần dùng cắt gọn hoặc fade ngắn. Không đưa đối tượng từ phần trước sang phần sau; các đường kết nối cần thiết trong sơ đồ hoặc hồ sơ khách hàng vẫn nằm trong chính phần đó.',
'Giữ lời đọc nam miền Nam và các nội dung đã thống nhất. Không đọc thêm các tiêu đề như một câu lời dẫn mới. Trang tiêu đề dự kiến giữ khoảng 0,8–1,2 giây; lời dẫn bắt đầu khi chuyển vào nội dung. Thời lượng cuối cùng đo theo bản thu, chưa chốt tổng giây.',
'Chỉ là kịch bản và hình duyệt. Chưa dựng hoặc render video. Sau khi được đồng ý mới làm bản nháp 360p; 1080p cần được đồng ý riêng. Các bản video cũ được giữ nguyên.',
'Số liệu, tên khách hàng và chi tiết giao diện trong hình là minh họa để duyệt bố cục.'
]
data={'version':'V4','status':'awaiting_user_approval_do_not_render','voice_request':'Nam miền Nam','estimated_seconds':None,'rules':rules,'scenes':scenes}
(P/'storyboard.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
md='# BSDO — Kịch bản và storyboard V4\n\n'+'\n\n'.join(rules)+'\n\n'
for s in scenes:
 md+=f'## Cảnh {s["id"]}. {s["title"]}\n\nKhung {s["frames"]}\n\nTrang tiêu đề: {s["title_page"]}\n\nHình ảnh và chuyển động\n\n{s["visual"]}\n\nGiọng đọc\n\n{s["voice"]}\n\n'
(P/'BSDO_Kich_ban_Storyboard_V4.md').write_text(md)
doc=Document();sec=doc.sections[0]
sec.top_margin=sec.bottom_margin=Cm(1.7);sec.left_margin=sec.right_margin=Cm(1.9)
normal=doc.styles['Normal'];normal.font.name='Arial';normal.font.size=Pt(10)
normal.paragraph_format.space_after=Pt(7)
for name in ['Title','Heading 1','Heading 2']:
 doc.styles[name].font.name='Arial';doc.styles[name].font.color.rgb=RGBColor.from_string('125B38')
doc.add_heading('BSDO Business Platform',0);doc.add_heading('Kịch bản và storyboard V4',1)
for rule in rules:doc.add_paragraph(rule)
for i,s in enumerate(scenes):
 if i%2==0:doc.add_page_break()
 doc.add_heading(f'Cảnh {s["id"]}. {s["title"]}',1)
 doc.add_paragraph(f'Khung {s["frames"]} · Trang tiêu đề “{s["title_page"]}”')
 doc.add_heading('Hình ảnh và chuyển động',2);doc.add_paragraph(s['visual'])
 doc.add_heading('Giọng đọc',2);doc.add_paragraph(s['voice'])
for n,(a,b) in enumerate([(1,6),(7,12),(13,18),(19,24)],1):
 path=P/'storyboard'/f'Bang_{n:02}_Khung_{a:02}-{b:02}.png'
 doc.add_page_break();doc.add_heading(f'Bảng {n} · Khung {a:02}–{b:02}',1)
 doc.add_picture(str(path),width=Cm(16))
target=P/'BSDO_Kich_ban_Storyboard_V4.docx';doc.save(target)
with zipfile.ZipFile(target) as z:
 assert len([n for n in z.namelist() if n.startswith('word/media/')])==4
 xml=z.read('word/document.xml').decode()
 assert all(s['voice'] in xml for s in scenes)
print('Verified V4: 10 scenes, 24 keyframes, 4 image sheets. Script and images only; no video render.')
