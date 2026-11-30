from pathlib import Path
import json, shutil, html

P=Path('/workspace/bsdo-review-360p-v2')

CSS=r'''
@font-face{font-family:BSDO;src:url('fonts/NotoSans-Regular.ttf');font-weight:400}
@font-face{font-family:BSDO;src:url('fonts/NotoSans-Bold.ttf');font-weight:700}
*{box-sizing:border-box}html,body{margin:0;width:640px;height:360px;overflow:hidden;font-family:BSDO,sans-serif;color:#113e31}h1,h2,h3,p{margin:0}svg{overflow:visible}
.stage{position:absolute;left:0;top:0;width:1280px;height:720px;transform:scale(.5);transform-origin:0 0;overflow:hidden;background:radial-gradient(ellipse at 67% 24%,#145c46 0%,transparent 49%),radial-gradient(ellipse at 15% 96%,#0e503e 0%,transparent 48%),linear-gradient(130deg,#041e1b,#07352b 58%,#061e1c);perspective:1600px}
.ground{position:absolute;left:-100px;top:544px;width:1480px;height:250px;background:linear-gradient(180deg,#329e6633,#0b2d2100);border-top:1px solid #8eeecb33;transform:rotate(-4deg);box-shadow:0 -12px 70px #34cf8d12}
.arc{position:absolute;left:-260px;top:-740px;width:1600px;height:1250px;border:2px solid #8be1b51a;border-radius:50%;box-shadow:0 35px 0 #92f7bc05,0 70px 0 #92f7bc04;transform:rotate(-23deg)}
.world{position:absolute;inset:0;transform-origin:50% 50%;perspective:1800px}
.glass{position:absolute;border:2px solid #c5f8e2c9;border-radius:24px;background:linear-gradient(125deg,#e3fff039,#9ee6c61c 48%,#7bc5a026);box-shadow:inset 0 0 0 1px #ddfff055,inset 2px 2px 3px #ffffff6b,3px 4px 0 #8ec9b158,6px 8px 0 #498a7366,15px 23px 0 #001d1726,24px 34px 50px #0007;color:#f2fff7;overflow:hidden}
.glass:after{content:'';pointer-events:none;position:absolute;inset:0;border-radius:22px;background:linear-gradient(119deg,#fff2,transparent 32%,transparent 67%,#fff1);border-top:1px solid #fff9}
.surface{position:absolute;border-radius:18px;background:linear-gradient(130deg,#fff,#edf6f1);color:#123c30;padding:26px;border:1px solid #fff;box-shadow:0 10px 26px #001c1826}
.glass .surface{inset:12px}
.chrome{height:34px;display:flex;align-items:center;gap:7px;padding:0 17px;background:#dbf9ed14;border-bottom:1px solid #d6ffec55}
.chrome i{width:6px;height:6px;border-radius:50%;background:#c3e9d4}
.chrome i:nth-child(2){background:#7fc7a6}.chrome i:nth-child(3){background:#36b283}
.pane{position:absolute;inset:44px 12px 12px;background:#f1f7f4;border-radius:13px;padding:24px;color:#163f32;overflow:hidden}
.label{font-size:26px;font-weight:700;line-height:1.35}.muted{color:#597569;font-size:20px;line-height:1.5}.ink-light{color:#dbf7e7}.big{font-size:64px;line-height:1.2;font-weight:700;letter-spacing:-2px}.metric{font-size:50px;font-weight:700;letter-spacing:-1.4px;white-space:nowrap}.up{color:#167343;font-size:22px;font-weight:700}.pill{display:inline-flex;padding:9px 15px;border-radius:12px;background:#e1f2e8;color:#145c3d;font-size:19px;align-items:center;gap:10px;border:1px solid #c5e0d1}
.avatar{position:relative;width:72px;height:80px;border-radius:16px;background:linear-gradient(135deg,#d7efe2,#9ecab5);flex-shrink:0;overflow:hidden}
.avatar:before{content:'';position:absolute;left:25px;top:13px;width:23px;height:25px;border-radius:50%;background:#27614d}
.avatar:after{content:'';position:absolute;left:13px;top:44px;width:47px;height:40px;border-radius:28px 28px 4px 4px;background:#27614d}
.row{display:flex;align-items:center;gap:18px}.rule{height:1px;background:#ccdfd4;margin:16px 0}
.mini-row{display:flex;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid #d7e6de;font-size:20px}
.bars{height:230px;display:flex;gap:24px;align-items:flex-end;border-bottom:2px solid #adc8b8;background:repeating-linear-gradient(to top,transparent 0,transparent 55px,#c2d9cb70 56px,#c2d9cb70 57px);padding:12px 20px 0}
.bar-wrap{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;position:relative}
.bar{width:100%;border-radius:6px 6px 0 0;transform-origin:bottom;background:linear-gradient(90deg,#269b65,#73d294);box-shadow:4px 0 0 #16674044}
.bar-label{position:absolute;top:calc(100% + 12px);left:0;right:0;text-align:center;font-size:18px;color:#456556}
.brand{position:absolute;text-align:center;color:#f4fff8;left:280px;top:230px;width:720px;letter-spacing:-5px;font-size:140px;font-weight:700;line-height:1.1;text-shadow:0 4px 26px #59f1a42b}
.brand small{display:block;font-size:32px;font-weight:400;letter-spacing:2px;line-height:1.8}.brand-line{height:3px;width:112px;background:#72e6a5;margin:24px auto;box-shadow:0 0 20px #67efa5aa}
.cursor{position:absolute;width:52px;height:66px;z-index:20;filter:drop-shadow(3px 5px 2px #0006)}
.click-ring{position:absolute;width:66px;height:66px;border:4px solid #36b66e;border-radius:50%;z-index:19;opacity:0}
.icon{display:inline-flex;width:50px;height:50px;flex-shrink:0;color:#b7f2d1}.icon svg{width:100%;height:100%}.icon.dark{color:#166244}.icon-bg{padding:12px;width:76px;height:76px;border-radius:18px;background:#e0f2e7}
.feature{display:flex;align-items:center;gap:18px;padding:20px 24px;font-size:25px;font-weight:700;line-height:1.35}
.feature .icon{width:43px;height:43px}
.connector{fill:none;stroke:#c6f5dc;stroke-width:2;stroke-linecap:round}.line-green{stroke:#66e695;stroke-width:3}
.progress{height:17px;border-radius:12px;background:#d2e6d9;overflow:hidden;margin-top:15px}.progress span{display:block;width:82%;height:100%;background:linear-gradient(90deg,#177b4c,#68cd87);border-radius:12px;transform-origin:left}
.check{position:absolute;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:#1c9c53;color:white;font-weight:700;font-size:32px;box-shadow:0 0 18px #6dee9444}
.popup{padding:25px 30px}.popup .label{margin-bottom:14px}.popup-head{display:flex;align-items:center;gap:17px;margin-bottom:18px}.popup-head .label{margin:0}.popup .icon{color:#17643f;width:36px;height:36px}
.timeline-row{display:flex;gap:20px;padding:15px 0;font-size:21px}.timeline-dot{width:15px;height:15px;background:#29a96a;border-radius:50%;box-shadow:0 0 0 6px #d6f2e2;flex-shrink:0;margin-top:7px}
.calendar{display:grid;grid-template-columns:repeat(7,1fr);gap:9px;text-align:center;font-size:19px}.day{padding:7px;border-radius:8px}.selected{background:#21874f;color:#fff}.week{color:#496655;font-size:17px}
.legend{display:flex;justify-content:space-between;font-size:19px;color:#436454;margin-top:24px}.filter{padding:11px 17px;background:#eef5f0;border:1px solid #d0e1d7;border-radius:10px;font-size:19px;white-space:nowrap}.filter.active{background:#176a45;color:white;border-color:#176a45}
.safe-svg{position:absolute;inset:0;width:1280px;height:720px;pointer-events:none}
.screenshot{position:absolute;overflow:hidden;border-radius:16px;background:white}
.screenshot canvas{position:absolute;left:0;top:0;width:100%;height:100%}
.value-card{display:flex;align-items:center;justify-content:center;text-align:center;padding:25px;font-size:38px;font-weight:700;line-height:1.45}
'''
(P/'assets/review.css').write_text(CSS)

icons={
'chart':'<path d="M8 42V28h7v14zm14 0V18h7v24zm14 0V8h7v34"/>',
'box':'<path d="m25 5 19 10v21L25 46 6 36V15Z M6 15l19 11 19-11M25 26v20M15 10l19 11"/>',
'people':'<circle cx="25" cy="14" r="8"/><path d="M10 45V35a15 15 0 0 1 30 0v10M4 18a6 6 0 0 0 0 12m42-12a6 6 0 0 1 0 12"/>',
'person':'<circle cx="25" cy="14" r="9"/><path d="M8 46V37a17 17 0 0 1 34 0v9Z"/>',
'phone':'<path d="M11 6 5 12c0 15 18 33 33 33l7-7-11-10-6 6c-6-3-10-7-13-13l6-6Z"/>',
'calendar':'<rect x="5" y="10" width="40" height="35" rx="5"/><path d="M5 21h40M15 4v12M35 4v12M14 29h5v5h-5zm13 0h5v5h-5z"/>',
'task':'<rect x="9" y="8" width="34" height="38" rx="5"/><path d="M18 4h16v9H18Z M16 29l6 6 13-14"/>',
'bell':'<path d="M8 36h34l-5-7V19a12 12 0 0 0-24 0v10ZM20 43a6 6 0 0 0 10 0M25 3v4"/>',
'history':'<path d="M6 24a19 19 0 1 1 5 15M5 10v14h14M25 14v13l8 5"/>',
'dashboard':'<rect x="5" y="7" width="40" height="31" rx="4"/><path d="M17 46h16M25 38v8M12 30V21h5v9m6 0V15h5v15m6 0V11h5v19"/>',
'trend':'<path d="M5 42V8m0 34h41M12 32l10-10 9 5 14-18M34 9h11v11"/>',
'link':'<path d="m20 32-5 5a9 9 0 0 1-13-13l12-12a9 9 0 0 1 13 0m3 6 5-5a9 9 0 0 1 13 13L36 38a9 9 0 0 1-13 0M16 34l18-18"/>',
'target':'<circle cx="25" cy="25" r="19"/><circle cx="25" cy="25" r="11"/><path d="m25 25 20-20M35 5h10v10"/>',
}
def icon(name,cls=''):
 return f'<span class="icon {cls}"><svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{icons.get(name,icons["chart"])}</svg></span>'
def card(id,x,y,w,h,body,cls='glass',extra=''):
 return f'<div id="{id}" class="{cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px" {extra}>{body}</div>'
def glasswindow(id,x,y,w,h,body):
 return card(id,x,y,w,h,'<div class="chrome"><i></i><i></i><i></i></div><div class="pane">'+body+'</div>')
def bars(prefix,vals,height=220):
 return f'<div class="bars" style="height:{height}px">'+''.join(f'<div class="bar-wrap"><div id="{prefix}-{i}" class="bar" style="height:{v}%"></div><span class="bar-label">T{i+1}</span></div>' for i,v in enumerate(vals))+'</div>'
def cursor(id,x,y):
 return f'<svg id="{id}" class="cursor" style="left:{x}px;top:{y}px" viewBox="0 0 50 65"><path d="M5 3 43 35 27 38 21 57 5 3Z" fill="white" stroke="#07372b" stroke-width="3" stroke-linejoin="round"/></svg>'
def line(id,d,green=False):
 return f'<path id="{id}" class="connector {"line-green" if green else ""}" d="{d}" pathLength="1"/>'
def rows(items):
 return ''.join(f'<div class="mini-row"><span>{a}</span><b>{b}</b></div>' for a,b in items)
def avatar():return '<div class="avatar"></div>'

scenes=[]
def add(name,duration,body,script):
 scenes.append((name,duration))
 root=f'''<template><style>#root{{position:absolute;inset:0;overflow:hidden}}</style><div id="root" data-composition-id="{name}" data-width="640" data-height="360" data-duration="{duration}"><div class="stage"><div class="arc" aria-hidden="true" data-layout-ignore></div><div class="ground" aria-hidden="true" data-layout-ignore></div><div id="{name}-world" class="world">{body}</div></div></div><script>(function(){{const tl=gsap.timeline({{paused:true}});tl.to({{t:0}},{{t:{duration},duration:{duration},ease:'none'}},0);{script}\nwindow.__timelines=window.__timelines||{{}};window.__timelines['{name}']=tl;}})();</script></template>'''
 (P/f'compositions/{name}.html').write_text(root)

# 1 — The approved scattered-data idea, now in the dark glass material.
b=glasswindow('s1-sheet',105,240,435,315,'<h2 class="label">Bảng dữ liệu</h2>'+rows([('Sản phẩm','Doanh số'),('Thức ăn','120 triệu'),('Con giống','86 triệu'),('Thức ăn','142 triệu')]))
b+=glasswindow('s1-people',440,75,385,255,'<h2 class="label">Khách hàng</h2>'+rows([('KH001','Khách hàng A'),('KH002','Khách hàng B'),('KH003','Khách hàng C')]))
b+=glasswindow('s1-report',805,250,350,280,'<h2 class="label">Báo cáo kinh doanh</h2>'+bars('s1-bar',[32,53,46,70,85],125))
b+=card('s1-history',505,500,340,145,icon('history')+'<div><div class="label">Lịch sử mua hàng</div><div class="muted ink-light">Đơn hàng · Sản phẩm</div></div>','glass feature')
b+='<svg class="safe-svg">'+line('s1-l1','M330 400Q450 400 640 330')+line('s1-l2','M630 210 640 330')+line('s1-l3','M985 390Q850 390 640 330')+line('s1-l4','M675 560 640 330')+'</svg>'
b+='<div id="s1-brand" class="brand" data-hold>BSDO<small>Business Platform</small><div class="brand-line"></div></div>'
s="""
gsap.set('#s1-sheet',{rotationY:10,rotationZ:-4});gsap.set('#s1-people',{rotationY:-10,rotationZ:3});gsap.set('#s1-report',{rotationY:-12,rotationZ:4});gsap.set('#s1-history',{rotationZ:-3});
tl.fromTo('#s1-world',{scale:1.44,x:195,y:-70},{scale:1,x:0,y:0,duration:3.7,ease:'power3.inOut'},0);
tl.fromTo('#s1-people,#s1-report,#s1-history',{opacity:0,y:45},{opacity:1,y:0,duration:.8,stagger:.32,ease:'power3.out'},.5);
tl.fromTo('#s1-bar-0,#s1-bar-1,#s1-bar-2,#s1-bar-3,#s1-bar-4',{scaleY:0},{scaleY:1,duration:1.1,stagger:.15,ease:'power3.out'},1.5);
tl.to('#s1-sheet',{y:-12,duration:1.4,ease:'sine.inOut'},4.2);tl.to('#s1-report',{y:12,duration:1.4,ease:'sine.inOut'},4.5);
tl.fromTo('#s1-l1,#s1-l2,#s1-l3,#s1-l4',{opacity:0,strokeDasharray:1,strokeDashoffset:1},{opacity:1,strokeDashoffset:0,duration:1.3,stagger:.12,ease:'power2.inOut'},6.1);
tl.to('#s1-sheet',{x:345,y:-55,scale:.13,opacity:0,duration:1.3,ease:'power3.in'},7.5);
tl.to('#s1-people',{x:25,y:140,scale:.13,opacity:0,duration:1.3,ease:'power3.in'},7.65);
tl.to('#s1-report',{x:-350,y:-60,scale:.13,opacity:0,duration:1.3,ease:'power3.in'},7.8);
tl.to('#s1-history',{x:-25,y:-220,scale:.13,opacity:0,duration:1.3,ease:'power3.in'},7.9);
tl.to('#s1-l1,#s1-l2,#s1-l3,#s1-l4',{opacity:0,duration:.6},8.6);
tl.fromTo('#s1-brand',{opacity:0,scale:.68,y:35},{opacity:1,scale:1,y:0,duration:1.2,ease:'power3.out'},8.7);
tl.to('#s1-brand',{scale:.66,y:-15,duration:1,ease:'power3.inOut'},13.7);
"""
add('s1',15,b,s)

# 2 — Information cards only, no UI thumbnails.
labels=[('Doanh số','chart',220,105),('Sản lượng','box',750,105),('Đội ngũ kinh doanh','people',105,310),('Khách hàng','person',865,310),('CRM','link',220,520),('Dashboard','dashboard',750,520)]
b='<div id="s2-brand" class="brand" style="left:440px;top:298px;width:400px;font-size:92px">BSDO</div><svg class="safe-svg">'
for i,(_,_,x,y) in enumerate(labels):b+=line(f's2-l{i}',f'M640 355 {x+150} {y+50}')
b+='</svg>'
for i,(t,ic,x,y) in enumerate(labels):b+=card(f's2-f{i}',x,y,310,105,icon(ic)+f'<span>{t}</span>','glass feature')
s="tl.fromTo('#s2-brand',{scale:1.13},{scale:1,duration:.7,ease:'power3.out'},0);"
for i in range(6):
 t=.25+i*.68
 s+=f"tl.fromTo('#s2-f{i}',{{opacity:0,y:35,scale:.8}},{{opacity:1,y:0,scale:1,duration:.58,ease:'back.out(1.1)'}},{t});tl.fromTo('#s2-l{i}',{{opacity:0,strokeDasharray:1,strokeDashoffset:1}},{{opacity:1,strokeDashoffset:0,duration:.6}},{t+.2});"
s+="tl.to('#s2-l0,#s2-l1,#s2-l2,#s2-l3,#s2-l4,#s2-l5',{stroke:'#7ceeb0',duration:.7},5.9);tl.to('#s2-f0',{scale:1.12,duration:.4},7.3);tl.to('#s2-world',{scale:1.32,x:230,y:110,opacity:0,duration:.55,ease:'power3.in'},8.45);"
add('s2',9,b,s)

# 3 — Actual demo screenshot canvases: masks reveal real chart columns and numbers.
def livecanvas(id,page,x,y,w,h):
 return f'<div id="{id}" class="glass" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"><div class="chrome"><i></i><i></i><i></i></div><div class="screenshot" style="left:12px;top:43px;right:12px;bottom:12px"><canvas id="{id}-canvas" width="1920" height="1080" data-page="{page}"></canvas></div></div>'
b=livecanvas('s3-sales',22,100,78,1080,600)+livecanvas('s3-volume',20,100,78,1080,600)
b+=card('s3-revenue',730,105,400,180,'<div class="label">Doanh số</div><div id="s3-revnum" class="metric">4.850 tỷ VND</div><div class="up">▲ 8,3% so với cùng kỳ</div>','surface')
b+=card('s3-volmetric',710,105,420,180,'<div class="label">Sản lượng</div><div class="metric" style="font-size:43px">1.245.600 tấn</div><div class="up">▲ 8,5% so với cùng kỳ</div>','surface')
b+=card('s3-kpi',750,400,330,150,icon('target','dark')+'<div><div class="label">KPI</div><div class="metric">96%</div></div>','surface row')
b+=card('s3-growth',750,400,330,150,icon('trend','dark')+'<div><div class="label">Tăng trưởng</div><div class="metric">+8,3%</div></div>','surface row')
b+=card('s3-filters',260,90,760,66,''.join(f'<span id="s3-filter{i}" class="filter">{v}</span>' for i,v in enumerate(['Thời gian','Khu vực','Sản phẩm','Khách hàng'])),'surface row')
b+=card('s3-compare',175,190,930,390,'<h2 class="label">So sánh kết quả kinh doanh</h2><div style="display:flex;gap:40px;margin-top:28px"><div style="width:48%"><div class="muted">Kỳ trước</div>'+bars('s3-a',[36,45,50,59,65],185)+'</div><div style="width:48%"><div class="muted">Kỳ này</div>'+bars('s3-b',[40,50,55,65,80],185)+'</div></div>','surface')
b+=card('s3-goal',450,585,650,95,icon('target','dark')+'<div><div class="label">Mục tiêu cần tập trung</div><div class="muted">Khu vực · Sản phẩm · Khách hàng</div></div>','surface row')
s="""
const clock={time:0};const sales=document.getElementById('s3-sales-canvas'),vol=document.getElementById('s3-volume-canvas');
function paint(){window.BSDOScreen.draw(sales,22,clock.time);window.BSDOScreen.draw(vol,20,Math.max(0,clock.time-3.2));}
tl.to(clock,{time:15,duration:15,ease:'none',onUpdate:paint},0);
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.s3=Promise.all([BSDOScreen.load(22).ready,BSDOScreen.load(20).ready]).then(paint);
tl.fromTo('#s3-sales',{opacity:0,scale:.85},{opacity:1,scale:1,duration:.7,ease:'power3.out'},0);
tl.fromTo('#s3-revenue',{opacity:0,y:25},{opacity:1,y:0,duration:.5},.4);
tl.to('#s3-sales-canvas',{scale:1.8,transformOrigin:'60% 45%',duration:.65,ease:'power3.inOut'},.75);
tl.to('#s3-sales,#s3-revenue',{opacity:0,x:-100,duration:.5},3.2);
tl.fromTo('#s3-volume',{opacity:0,x:120,scale:1.05},{opacity:1,x:0,scale:1,duration:.65,ease:'power3.out'},3.2);
tl.fromTo('#s3-volmetric',{opacity:0,x:80},{opacity:1,x:0,duration:.55},3.45);tl.to('#s3-volume-canvas',{scale:1.4,transformOrigin:'43% 45%',duration:.65,ease:'power3.inOut'},3.7);
tl.fromTo('#s3-kpi',{opacity:0,scale:.85,y:25},{opacity:1,scale:1,y:0,duration:.5},4.75);
tl.to('#s3-kpi',{opacity:0,y:-20,duration:.3},5.75);
tl.fromTo('#s3-growth',{opacity:0,y:25},{opacity:1,y:0,duration:.5},5.8);
tl.to('#s3-growth,#s3-volmetric',{opacity:0,y:-20,duration:.35},6.8);
tl.fromTo('#s3-filters',{opacity:0,y:-25},{opacity:1,y:0,duration:.5},6.95);
"""
for i in range(4):s+=f"tl.to('#s3-filter{i}',{{backgroundColor:'#176a45',color:'#fff',duration:.22}},{7.1+i*.55});"
s+="tl.to('#s3-volume,#s3-filters',{opacity:0,duration:.4},9.7);tl.fromTo('#s3-compare',{opacity:0,scale:.92,y:30},{opacity:1,scale:1,y:0,duration:.65,ease:'power3.out'},9.8);"
for p in ['a','b']:
 s+=f"tl.fromTo('#s3-{p}-0,#s3-{p}-1,#s3-{p}-2,#s3-{p}-3,#s3-{p}-4',{{scaleY:0}},{{scaleY:1,duration:.8,stagger:.1,ease:'power3.out'}},10.25);"
s+="tl.fromTo('#s3-goal',{opacity:0,y:40},{opacity:1,y:0,duration:.65,ease:'power3.out'},12.35);tl.to('#s3-world',{opacity:0,y:-35,duration:.45},14.55);"
add('s3',15,b,s)

# 4 — A clear manager > three subordinates hierarchy, check and assignment.
b=glasswindow('s4-detail',260,130,760,465,'<div class="row">'+avatar()+'<div><div class="label">Nhân viên A</div><div class="muted">Khu vực phụ trách · Miền Nam</div></div></div><div class="rule"></div>'+rows([('Khách hàng phụ trách','24'),('Công việc hoàn thành','18 / 22')])+'<div class="label" style="margin-top:24px">Tiến độ công việc</div><div class="progress"><span id="s4-progress"></span></div><div id="s4-result" class="up" style="margin-top:14px">82% · Chủ động theo dõi kết quả</div>')
b+='<svg class="safe-svg">'+line('s4-tree','M640 250V330M280 330H1000M280 330V410M640 330V410M1000 330V410')+'</svg>'
b+=card('s4-manager',470,100,340,150,avatar()+'<div class="label">Quản lý</div>','glass feature')
for i,x in enumerate([130,490,850]):
 b+=card(f's4-emp{i}',x,410,300,135,avatar()+f'<div class="label">Nhân viên {chr(66+i) if i<2 else "A"}</div>','glass feature')
b+=card('s4-check',1090,385,56,56,'✓','check')
b+=card('s4-assignment',720,275,370,95,icon('task','dark')+'<div><div class="label">Phân công chăm sóc</div><div class="muted">Khách hàng A</div></div>','surface row')
s="""
tl.fromTo('#s4-detail',{opacity:0,scale:.9,y:35},{opacity:1,scale:1,y:0,duration:.65,ease:'power3.out'},0);
tl.fromTo('#s4-progress',{scaleX:0},{scaleX:1,duration:1.4,ease:'power3.out'},2.4);
tl.fromTo('#s4-result',{opacity:0,y:12},{opacity:1,y:0,duration:.5},3.85);
tl.to('#s4-detail',{scale:.72,y:60,opacity:0,duration:.7,ease:'power3.inOut'},5.7);
tl.fromTo('#s4-manager',{opacity:0,y:-40,scale:.9},{opacity:1,y:0,scale:1,duration:.7,ease:'power3.out'},6.1);
tl.fromTo('#s4-tree',{opacity:0,strokeDasharray:1,strokeDashoffset:1},{opacity:1,strokeDashoffset:0,duration:1.1},6.4);
tl.fromTo('#s4-emp0,#s4-emp1,#s4-emp2',{opacity:0,y:35,scale:.9},{opacity:1,y:0,scale:1,duration:.6,stagger:.2,ease:'power3.out'},6.9);
tl.to('#s4-emp2',{borderColor:'#71ec94',boxShadow:'0 0 0 3px #58d47b,0 0 40px #4cc87655',duration:.4},8.7);
tl.fromTo('#s4-check',{opacity:0,scale:.25},{opacity:1,scale:1,duration:.5,ease:'back.out(1.7)'},8.9);
tl.fromTo('#s4-assignment',{opacity:0,x:-160,y:-80,scale:.8},{opacity:1,x:0,y:0,scale:1,duration:.9,ease:'power3.out'},9.8);
tl.to('#s4-world',{opacity:0,x:-45,duration:.45},11.55);
"""
add('s4',12,b,s)

# 5 — Establish the Customer 360 window first, then click, expansion and summaries.
b=glasswindow('s5-frame',100,65,1080,600,'<h2 class="label" style="font-size:35px">Customer 360</h2><div class="rule"></div>')
b+=card('s5-customer',440,285,400,145,avatar()+'<div><div class="label">Khách hàng A</div><div class="muted">KH00123 · Đại lý & Trang trại</div></div>','surface row')
b+=cursor('s5-cursor',1070,560)+'<div id="s5-ring" class="click-ring" style="left:740px;top:340px"></div>'
b+='<svg class="safe-svg">'+line('s5-lines','M640 350 340 250M640 350 950 250M640 350 340 520M640 350 950 520')+'</svg>'
b+=card('s5-info',150,160,340,180,'<div class="label">Thông tin khách hàng</div>'+rows([('Loại hình','Đại lý'),('Khu vực','Đồng Nai')]),'surface')
b+=card('s5-history',790,160,340,180,'<div class="label">Lịch sử mua hàng</div>'+rows([('Thức ăn heo','95 tấn'),('Con giống','Đơn hàng gần nhất')]),'surface')
b+=card('s5-sales',150,415,340,180,'<div class="label">Doanh số</div><div class="metric">12,4 tỷ VND</div><div class="up">▲ 5,1% so với cùng kỳ</div>','surface')
b+=card('s5-volume',790,415,340,180,'<div class="label">Sản lượng</div><div class="metric">2.947 tấn</div><div class="up">▲ 2,8% so với cùng kỳ</div>','surface')
b+=card('s5-overview',390,220,500,285,'<div class="popup-head">'+icon('person')+'<div class="label">Tổng quan khách hàng</div></div>'+rows([('Mua hàng','Đều đặn'),('Hợp tác','Lâu dài'),('Lịch sử','Được kết nối')]),'surface popup',extra='data-layout-allow-occlusion data-layout-allow-overlap')
b+=card('s5-needs',175,205,560,310,'<div class="popup-head">'+icon('box')+'<div class="label">Nhu cầu khách hàng</div></div><div class="label" style="font-size:24px">Sản phẩm thường mua</div><div class="muted">Thức ăn heo · Con giống</div><div class="rule"></div><div class="label" style="font-size:24px">Ghi chú chăm sóc</div><div class="muted">Duy trì nguồn cung ổn định</div>','surface popup',extra='data-layout-allow-occlusion data-layout-allow-overlap')
b+=card('s5-potential',735,220,390,295,'<div class="popup-head">'+icon('trend')+'<div class="label">Tiềm năng phát triển</div></div><svg width="300" height="110" viewBox="0 0 300 110"><path id="s5-trend" d="M5 100 55 88 100 79 145 62 195 52 245 30 290 8" fill="none" stroke="#208d50" stroke-width="5" pathLength="1"/><path d="m270 8 20 0 0 20" fill="none" stroke="#208d50" stroke-width="5"/></svg><div class="muted">Kế hoạch mở rộng trang trại</div>','surface popup')
s="""
tl.fromTo('#s5-frame',{opacity:0,y:35,scale:.94},{opacity:1,y:0,scale:1,duration:.65,ease:'power3.out'},0);
tl.fromTo('#s5-customer',{opacity:0,y:35,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:'power3.out'},.85);
tl.fromTo('#s5-cursor',{opacity:0},{opacity:1,duration:.2},1.3);tl.to('#s5-cursor',{x:-300,y:-195,duration:.8,ease:'power2.inOut'},1.4);
tl.set('#s5-ring',{opacity:.9,scale:.3},2.2);tl.to('#s5-ring',{opacity:0,scale:1.6,duration:.5},2.2);tl.to('#s5-customer',{scale:.86,duration:.5,ease:'power3.inOut'},2.2);
tl.fromTo('#s5-lines',{opacity:0,strokeDasharray:1,strokeDashoffset:1},{opacity:1,strokeDashoffset:0,duration:1},2.3);
tl.fromTo('#s5-info,#s5-history,#s5-sales,#s5-volume',{opacity:0,scale:.65},{opacity:1,scale:1,duration:.65,stagger:.4,ease:'power3.out'},2.45);
tl.to('#s5-cursor',{opacity:0,duration:.25},3.1);
tl.to('#s5-info,#s5-history,#s5-sales,#s5-volume,#s5-customer,#s5-lines',{opacity:0,duration:.45},6.5);
tl.fromTo('#s5-overview',{opacity:0,y:35,scale:.87},{opacity:1,y:0,scale:1,duration:.6,ease:'power3.out'},6.6);
tl.to('#s5-overview',{opacity:0,y:-25,duration:.35},8.6);
tl.fromTo('#s5-needs',{opacity:0,x:-60,scale:.9},{opacity:1,x:0,scale:1,duration:.65,ease:'power3.out'},8.85);
tl.fromTo('#s5-potential',{opacity:0,x:60,scale:.85},{opacity:1,x:0,scale:1,duration:.65,ease:'power3.out'},11.1);
tl.fromTo('#s5-trend',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:1.1,ease:'power2.out'},11.6);
tl.to('#s5-world',{opacity:0,y:-35,duration:.4},13.6);
"""
add('s5',14,b,s)

# 6 — One dominant CRM popup per spoken action.
b=card('s6-client',475,65,330,95,avatar()+'<div><div class="label">Khách hàng A</div><div class="muted ink-light">Hồ sơ khách hàng</div></div>','glass feature')
b+='<svg class="safe-svg">'+line('s6-connection','M640 160V235')+'</svg>'
b+=card('s6-call',365,205,550,360,'<div class="popup-head">'+icon('phone')+'<div class="label">Quản lý cuộc gọi</div></div><div class="rule"></div><div class="label">Khách hàng A</div><div class="muted">Ghi nhận cuộc gọi</div><div class="rule"></div><div class="muted">Cập nhật nhu cầu mua hàng</div><div class="pill" style="margin-top:22px">✓ Đã ghi nhận</div>','surface popup')
days=''.join(f'<span class="day {"selected" if i==15 else ""}">{i}</span>' for i in range(1,29))
b+=card('s6-visit',365,180,550,410,'<div class="popup-head">'+icon('calendar')+'<div class="label">Lịch thăm khách hàng</div></div><div class="muted" style="margin-bottom:12px">Tháng 12 · 09:00</div><div class="calendar">'+''.join(f'<span class="week">{x}</span>' for x in ['T2','T3','T4','T5','T6','T7','CN'])+days+'</div>','surface popup')
b+=card('s6-history',340,205,600,365,'<div class="popup-head">'+icon('history')+'<div class="label">Lịch sử tương tác</div></div>'+''.join(f'<div id="s6-event{i}" class="timeline-row"><span class="timeline-dot"></span><div><b>{a}</b><div class="muted">{v}</div></div></div>' for i,(a,v) in enumerate([('Cuộc gọi','Cập nhật nhu cầu khách hàng'),('Thăm khách hàng','Trao đổi kế hoạch hợp tác'),('Cuộc hẹn','Theo dõi bước chăm sóc tiếp theo')])),'surface popup')
b+=card('s6-task',350,235,580,280,'<div class="popup-head">'+icon('task')+'<div class="label">Theo dõi công việc</div></div><div class="label" style="font-size:25px">Chăm sóc khách hàng A</div><div class="progress"><span id="s6-progress"></span></div><div class="pill" style="margin-top:22px">Đang thực hiện</div>','surface popup')
b+=card('s6-reminder',350,235,580,280,'<div class="popup-head">'+icon('bell')+'<div class="label">Nhắc lịch chăm sóc</div></div><div class="metric" style="font-size:43px">09:00 · Ngày 15/12</div><div class="rule"></div><div class="muted">Liên hệ khách hàng A</div>','surface popup')
s="tl.fromTo('#s6-client',{opacity:0,y:-20},{opacity:1,y:0,duration:.5},0);tl.fromTo('#s6-connection',{opacity:0,strokeDasharray:1,strokeDashoffset:1},{opacity:1,strokeDashoffset:0,duration:.6},.2);"
seq=[('call',.35,2.5),('visit',2.5,4.3),('history',4.3,7),('task',7,9),('reminder',9,11.3)]
for name,t,end in seq:
 s+=f"tl.fromTo('#s6-{name}',{{opacity:0,y:40,scale:.9}},{{opacity:1,y:0,scale:1,duration:.55,ease:'power3.out'}},{t});tl.to('#s6-{name}',{{opacity:0,x:-80,scale:.85,duration:.4,ease:'power2.in'}},{end});"
s+="tl.fromTo('#s6-event0,#s6-event1,#s6-event2',{opacity:0,x:30},{opacity:1,x:0,duration:.35,stagger:.4},4.75);tl.fromTo('#s6-progress',{scaleX:0},{scaleX:1,duration:.8},7.5);tl.to('#s6-client',{scale:1.32,y:160,duration:.85,ease:'power3.inOut'},11.35);tl.to('#s6-connection',{opacity:0,duration:.3},11.5);tl.to('#s6-world',{opacity:0,scale:.85,duration:.45},12.55);"
add('s6',13,b,s)

# 7 — Authentic BSDO demo dashboard, reused seekable chart animation.
b=livecanvas('s7-dashboard',22,75,65,1130,610)
b+=card('s7-revenue',120,150,300,180,'<div class="label">Doanh số</div><div id="s7-num0" class="metric">4.850 tỷ</div><div class="up">▲ 8,3%</div>','surface')
b+=card('s7-volume',450,150,380,180,'<div class="label">Sản lượng</div><div id="s7-num1" class="metric">312.450 tấn</div><div class="up">▲ 12,5%</div>','surface')
b+=card('s7-customers',860,150,300,180,'<div class="label">Khách hàng</div><div id="s7-num2" class="metric">1.245</div><div class="up">▲ 5,6%</div>','surface')
b+=card('s7-scope',380,80,520,80,'<span class="filter">Toàn quốc</span><span id="s7-north" class="filter">Miền Bắc</span><span class="filter">Miền Nam</span>','surface row')
b+=cursor('s7-cursor',1130,550)
s="""
const clock={time:0};const canvas=document.getElementById('s7-dashboard-canvas');function paint(){BSDOScreen.draw(canvas,22,clock.time);}
tl.to(clock,{time:11,duration:11,ease:'none',onUpdate:paint},0);window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.s7=BSDOScreen.load(22).ready.then(paint);
tl.fromTo('#s7-dashboard',{opacity:0,scale:.82,y:40},{opacity:1,scale:1,y:0,duration:.9,ease:'power3.out'},0);
tl.fromTo('#s7-revenue,#s7-volume,#s7-customers',{opacity:0,y:35,scale:.85},{opacity:1,y:0,scale:1,duration:.6,stagger:.35,ease:'power3.out'},1.6);
tl.fromTo('#s7-num0,#s7-num1,#s7-num2',{opacity:0,y:15},{opacity:1,y:0,duration:.6,stagger:.35},2.8);
tl.to('#s7-revenue,#s7-volume,#s7-customers',{opacity:0,y:-25,duration:.5,stagger:.12},4.4);
tl.fromTo('#s7-scope',{opacity:0,y:-30},{opacity:1,y:0,duration:.55},5.1);
tl.fromTo('#s7-cursor',{opacity:0},{opacity:1,duration:.2},5.4);tl.to('#s7-cursor',{x:-520,y:-440,duration:.85,ease:'power2.inOut'},5.5);
tl.to('#s7-north',{backgroundColor:'#176a45',color:'#fff',duration:.3},6.35);
tl.to('#s7-dashboard',{scale:1.12,x:-70,y:5,duration:.8,ease:'power3.inOut'},6.5);
tl.to('#s7-scope,#s7-cursor',{opacity:0,duration:.4},7.7);
tl.to('#s7-dashboard',{scale:.9,x:0,y:0,duration:1.1,ease:'power3.inOut'},8);
tl.to('#s7-world',{opacity:0,scale:.85,duration:.5},10.5);
"""
add('s7',11,b,s)

# 8 — Three readable spoken benefits, then convergence.
b=''
for i,(t,ic,x) in enumerate([('Hiểu khách<br>hàng hơn.','person',100),('Chủ động<br>hơn.','task',465),('Hiệu quả<br>hơn.','trend',830)]):
 b+=card(f's8-v{i}',x,230,350,265,'<div style="text-align:center">'+icon(ic)+f'<div style="margin-top:22px">{t}</div></div>','glass value-card')
s=''
for i in range(3):s+=f"tl.fromTo('#s8-v{i}',{{opacity:0,y:55,scale:.8}},{{opacity:1,y:0,scale:1,duration:.5,ease:'power3.out'}},{i*1.05});"
s+="tl.to('#s8-v0',{x:365,scale:.25,opacity:0,duration:.5},3.5);tl.to('#s8-v1',{scale:.25,opacity:0,duration:.5},3.5);tl.to('#s8-v2',{x:-365,scale:.25,opacity:0,duration:.5},3.5);"
add('s8',4,b,s)

b='<div id="s9-brand" class="brand" style="top:210px">BSDO<small>Business Platform</small><div id="s9-line" class="brand-line"></div><p id="s9-tag" style="font-size:34px;font-weight:400;letter-spacing:0;line-height:1.6;margin-top:34px">Kết nối dữ liệu. Thúc đẩy kinh doanh.</p></div>'
s="tl.fromTo('#s9-brand',{opacity:0,scale:.75,y:30},{opacity:1,scale:1,y:0,duration:1,ease:'power3.out'},0);tl.fromTo('#s9-line',{scaleX:0},{scaleX:1,duration:.65,ease:'power3.out'},.8);tl.fromTo('#s9-tag',{opacity:0,y:20},{opacity:1,y:0,duration:.65,ease:'power3.out'},1.7);"
add('s9',6,b,s)

hosts=[];start=0
for name,d in scenes:
 hosts.append(f'<div id="{name}" class="clip" data-composition-id="{name}" data-composition-src="compositions/{name}.html" data-width="640" data-height="360" data-start="{start}" data-duration="{d}" data-track-index="0" data-track-kind="graphics"></div>')
 start+=d
# Bundled action sounds only; voice is a separate pending deliverable.
for i,(t,asset,d) in enumerate([(6.1,'whoosh-short',.55),(8.7,'chime',1.5),(15.25,'pop',.3),(16.6,'pop',.3),(18.0,'pop',.3),(24,'whoosh-short',.55),(27.2,'whoosh-short',.55),(47.9,'chime',1.1),(48.8,'click-soft',.2),(53.2,'click-soft',.2),(53.45,'pop',.3),(54.25,'pop',.3),(59.85,'pop',.3),(62.1,'pop',.3),(65.35,'pop',.3),(67.5,'pop',.3),(69.3,'pop',.3),(72,'pop',.3),(74,'chime',1.1),(84.35,'click-soft',.2),(93,'chime',1.5)]):
 hosts.append(f'<audio id="sfx-{i}" class="clip" src="assets/{asset}.mp3" data-start="{t}" data-duration="{d}" data-track-index="2" data-track-kind="audio" data-volume="0.16" data-audio-role="sfx"></audio>')
root='<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>BSDO · Bản duyệt 360p</title><link rel="stylesheet" href="assets/review.css"><script src="assets/gsap.min.js"></script><script src="assets/screen-animation.js"></script></head><body><div id="main" data-composition-id="main" data-width="640" data-height="360" data-duration="'+str(start)+'" data-start="0" data-fps="30">'+''.join(hosts)+'</div><script>window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true}).to({t:0},{t:'+str(start)+',duration:'+str(start)+',ease:"none"});</script></body></html>'
(P/'index.html').write_text(root)
(P/'timeline.json').write_text(json.dumps([{'scene':n,'duration':d} for n,d in scenes],ensure_ascii=False,indent=2))
(P/'SPEC.md').write_text('''# BSDO review v2

Review output ONLY 640x360 at 30 fps. Do not render 1080p until explicit user approval. Prior 1080p project preserved untouched. Native vector UI and glass frames authored at 1280x720 design scale and scaled .5 in the 360p composition. 99-second initial edit, to be retimed to measured Southern male narration.

Nine scenes match the approved storyboard. Scene 2: six label-only cards around BSDO. Scene 3: revenue camera push, 0.5-second visual dwell, volume, filters, comparison. Scenes 3/7 reuse animated actual demo screenshot canvases from the existing project. Scene 4: one manager, three subordinates, employee A checked, assigned task. Scene 5: establish empty Customer 360, then card/click/expanded data/needs/potential. Scene 6: one dominant CRM popup at a time. Source UI reproduced from demo PDF; diagram and summary cards are explanatory animation, not unverified live product actions. Wordmark is provisional approved text treatment. No big editorial headings in the video. Narration script based on uploaded BSDO Word document.

Avoid: generated video clips; credit-consuming remote render; unapproved 1080p export; generic slideshow with frozen images; tiny text-only feature lists; decorative cyberpunk neon.
''')
print(f'Created {len(scenes)} scenes, {start}s, 640x360, 30fps')
