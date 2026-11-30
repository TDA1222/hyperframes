/* Source screenshots are repainted in layers. Each frame is a pure function of scene time. */
window.BSDOScreen = (() => {
  const cache = new Map();
  const ease = value => {
    const p = Math.min(1, Math.max(0, value));
    return 1 - Math.pow(1 - p, 3);
  };
  const sources = {};
  const metadata = {
    18: { chart:[400,444,535,176], bars:[410,44.4,24,12], ring:[1165,519,100], numbers:[[408,233,180,39,'#edf9f3'],[705,233,190,39,'#eef7fe'],[988,233,105,39,'#fff6ed'],[1268,233,105,39,'#f6f2ff']] },
    20: { chart:[406,365,740,209], bars:[425,74.1,39,10], ring:[1328,435,95], numbers:[[348,209,240,39,'#edf7ff'],[667,209,230,39,'#eef9f5'],[980,209,200,39,'#fff7ea'],[1288,209,220,39,'#f4f0ff'],[1611,209,160,39,'#fff0f2']] },
    22: { chart:[868,375,535,190], bars:[882,60.8,33,9], ring:[1563,458,100], numbers:[[398,214,220,40,'#f0faf4'],[702,214,220,40,'#edf7ff'],[1004,214,150,40,'#fff8ee'],[1302,214,160,40,'#f5efff'],[1615,214,145,40,'#fff1f1']] },
    17: { chart:[400,380,625,199], bars:[422,69.1,40,9], numbers:[[385,215,190,40,'#eaf6ff'],[683,215,210,40,'#eef9f3'],[1020,215,120,40,'#fff7ed']] },
    10: { chart:[402,447,680,158], bars:[418,75.7,41,9], ring:[1355,520,108], numbers:[[420,301,145,40,'#f1faff'],[752,301,220,40,'#fff8ef'],[1101,301,110,40,'#eef9f2']] },
    6: { chart:[386,450,425,130], line:true, ring:[1157,524,88], numbers:[[427,301,140,42,'#f1faff'],[717,301,190,42,'#fff8ee'],[1002,301,110,42,'#f1faff']] },
    11: { numbers:[[393,311,95,40,'#f0fbf5'],[758,311,160,40,'#f1faff'],[1111,311,170,40,'#f7f0ff']] },
    13: { numbers:[[410,288,85,40,'#eef9ff'],[725,288,210,40,'#fff7e7'],[1041,288,210,40,'#eff9ed']] }
  };

  function load(page) {
    if (sources[page]) return sources[page];
    const image = new Image();
    const ready = new Promise((resolve,reject) => {
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Cannot load demo screen ${page}`));
    });
    image.src = `assets/demo-${String(page).padStart(2,'0')}.png`;
    sources[page] = { image,ready };
    return sources[page];
  }

  function sourceRect(ctx,image,rect) {
    const [x,y,w,h] = rect;
    ctx.drawImage(image,x,y,w,h,x,y,w,h);
  }

  function revealSection(ctx,image,rect,progress) {
    if(progress>=1)return;
    const [x,y,w,h]=rect;
    ctx.fillStyle='#fbfdff';ctx.fillRect(x,y,w,h);
    if(progress<=0)return;
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h*progress);ctx.clip();
    sourceRect(ctx,image,rect);ctx.restore();
  }

  function paintForm(ctx,time) {
    ctx.font='18px BSDOSans';ctx.textBaseline='top';
    const field=(x,y,w,h,text)=>{ctx.fillStyle='#fcfdff';ctx.fillRect(x,y,w,h);ctx.fillStyle='#173d32';ctx.fillText(text,x+3,y+2);};
    if(time>=4.1)field(1498,338,220,22,'Thăm trại');
    if(time>=4.8)field(1498,469,220,22,'Trực tiếp');
    if(time>=5.25){
      ctx.fillStyle='#fcfdff';ctx.fillRect(1498,597,250,65);ctx.fillStyle='#173d32';
      const text='Thăm trại, trao đổi kế hoạch mua hàng quý 4.';
      const count=Math.min(text.length,Math.floor((time-5.25)*35));
      const first=text.slice(0,Math.min(28,count));
      const second=count>28?text.slice(28,count):'';
      ctx.fillText(first,1501,600);if(second)ctx.fillText(second,1501,625);
    }
    if(time>=6.7)field(1498,710,210,22,'Theo dõi');
  }

  function draw(canvas,page,time) {
    const source=load(page);
    if(!source.image.complete||!source.image.naturalWidth)return;
    const age=Math.max(0,time);
    const finalTime=page===11?8.3:3.7;
    const key=age>=finalTime?'final':age.toFixed(3);
    if(cache.get(canvas)===key)return;
    cache.set(canvas,key);
    const ctx=canvas.getContext('2d');
    const image=source.image;
    ctx.clearRect(0,0,1920,1080);ctx.drawImage(image,0,0,1920,1080);
    if(age>=3.7){if(page===11)paintForm(ctx,age);return;}
    const sections=[[310,145,1520,180],[310,330,730,320],[1040,330,790,320],[310,650,760,405],[1070,650,760,405]];
    sections.forEach((rect,index)=>revealSection(ctx,image,rect,ease((age-.1-index*.13)/.75)));
    const meta=metadata[page];
    if(!meta)return;
    if(meta.chart&&age>.9) {
      const [x,y,w,h]=meta.chart;
      ctx.fillStyle='#fcfdff';ctx.fillRect(x,y,w,h);
      ctx.strokeStyle='#e8eff0';ctx.lineWidth=1;
      for(let row=0;row<=4;row++){
        const gy=y+row*h/4;ctx.beginPath();ctx.moveTo(x,gy);ctx.lineTo(x+w,gy);ctx.stroke();
      }
      if(meta.line) {
        const progress=ease((age-1)/1.65);
        ctx.save();ctx.beginPath();ctx.rect(x,y,w*progress,h);ctx.clip();sourceRect(ctx,image,meta.chart);ctx.restore();
      } else {
        const [first,step,width,count]=meta.bars;
        for(let i=0;i<count;i++){
          const p=ease((age-1-i*.075)/.8);
          if(p<=0)continue;
          const bx=first+step*i;
          ctx.save();ctx.beginPath();ctx.rect(bx,y+h*(1-p),width,h*p);ctx.clip();sourceRect(ctx,image,meta.chart);ctx.restore();
        }
        const lineProgress=ease((age-2.15)/.8);
        if(lineProgress>0){
          ctx.save();ctx.beginPath();ctx.rect(x,y,w*lineProgress,h);ctx.clip();sourceRect(ctx,image,meta.chart);ctx.restore();
        }
      }
    }
    if(meta.ring&&age>1) {
      const [cx,cy,radius]=meta.ring;
      const p=ease((age-1.15)/1.3);
      if(p<1){
        ctx.fillStyle='#fcfdff';ctx.beginPath();ctx.arc(cx,cy,radius+3,0,Math.PI*2);ctx.fill();
        if(p>0){ctx.save();ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,radius+4,-Math.PI/2,-Math.PI/2+Math.PI*2*p);ctx.closePath();ctx.clip();ctx.drawImage(image,0,0,1920,1080);ctx.restore();}
      }
    }
    (meta.numbers||[]).forEach((item,index)=>{
      const [x,y,w,h,color]=item;
      const p=ease((age-.65-index*.16)/.9);
      if(p<1){ctx.fillStyle=color;ctx.globalAlpha=1-p;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}
    });
  }

  return {load,draw};
})();
