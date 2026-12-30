(() => {
  'use strict';
  if (window.__catCursorCompanion) return;
  window.__catCursorCompanion = true;
  const defaults = {petType:'tabby',count:1,size:100,enabled:true};
  const palette={tabby:['#D78842','#A6572E','#FFF1DB'],tuxedo:['#34343A','#1D1D22','#FFFFFF'],calico:['#F4E8D4','#D98749','#FFFAED'],corgi:['#D89A55','#B87535','#FFF6E5'],capybara:['#AA7754','#81583F','#B98B69']};
  let settings={...defaults},width=innerWidth,height=innerHeight,last=performance.now(),raf=0;
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='position:fixed !important;inset:0 !important;width:100vw !important;height:100vh !important;pointer-events: none !important;z-index: 2147483647 !important;background:transparent !important;display:block !important;';
  const ctx=canvas.getContext('2d');const pointer={x:innerWidth*.5,y:innerHeight*.5};
  const pets=Array.from({length:5},(_,i)=>({x:pointer.x-i*22,y:pointer.y+70+i*10,phase:i*1.8,face:1,lastMove:performance.now(),lastInput:performance.now()}));
  function attach(){if(!canvas.isConnected)(document.documentElement||document.body).appendChild(canvas)}
  function resize(){width=innerWidth;height=innerHeight;const r=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*r);canvas.height=Math.round(height*r);ctx.setTransform(r,0,0,r,0,0)}
  function safeArc(x,y,r,start=0,end=Math.PI*2){ctx.arc(x,y,Math.max(0.5,r),start,end)}
  function oval(x,y,rx,ry,color,outline=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();if(outline){ctx.lineWidth=outline;ctx.strokeStyle='#fff';ctx.stroke()}}
  function triangle(points,color){ctx.beginPath();ctx.moveTo(...points[0]);for(const point of points.slice(1))ctx.lineTo(...point);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#fff';ctx.stroke()}
  function draw(p,time,type,size){const [coat,shade,cream]=palette[type]||palette.tabby,scale=size/76;
    ctx.save();ctx.translate(p.x,p.y);ctx.scale(scale*p.face,scale);const moving=time-p.lastMove<1600,bob=moving?Math.abs(Math.sin(time*.014+p.phase))*4:Math.sin(time*.002+p.phase)*1;oval(0,1,29,6,'rgba(33,23,17,.13)');ctx.translate(0,-bob);
    if(type!=='corgi'&&type!=='capybara'){ctx.beginPath();ctx.moveTo(-18,-24);ctx.bezierCurveTo(-42,-32,-43,-52+Math.sin(time*.006+p.phase)*7,-49,-50);ctx.lineCap='round';ctx.lineWidth=12;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle=coat;ctx.stroke()}
    oval(-13,-9,8,10,coat,3);oval(14,-9,8,10,cream,3);oval(0,-23,25,21,coat,4);oval(6,-20,13,14,cream);
    if(type==='corgi'){triangle([[-22,-49],[-28,-79],[-5,-58]],coat);triangle([[22,-49],[28,-79],[5,-58]],coat)}
    else if(type==='capybara'){oval(-20,-56,7,9,shade,3);oval(20,-56,7,9,shade,3)}
    else {triangle([[-22,-49],[-25,-73],[-4,-58]],coat);triangle([[22,-49],[25,-73],[4,-58]],coat)}
    oval(0,-48,24,19,coat,4);
    if(type==='calico'){oval(-16,-57,8,7,shade);oval(16,-55,7,8,'#474346')}
    if(type==='tuxedo')oval(0,-40,10,9,cream);
    if(type==='tabby'){ctx.strokeStyle=shade;ctx.lineWidth=2;for(const x of [-7,0,7]){ctx.beginPath();ctx.moveTo(x,-66);ctx.lineTo(x*.7,-60);ctx.stroke()}}
    const blink=time-p.lastInput>4000&&Math.sin(time*.002+p.phase)>.989,nap=time-p.lastInput>6500;
    if(blink||nap){ctx.strokeStyle='#382B24';ctx.lineWidth=2;for(const x of [-9,9]){ctx.beginPath();safeArc(x,-49,4,0,Math.PI);ctx.stroke()}}
    else {oval(-9,-49,4,5,type==='tuxedo'?'#EAB953':'#34271D');oval(9,-49,4,5,type==='tuxedo'?'#EAB953':'#34271D');oval(-10,-51,1.4,1.8,'#fff');oval(8,-51,1.4,1.8,'#fff')}
    oval(0,-40,3,2,type==='capybara'?shade:'#D68782');
    if(type==='capybara'){oval(0,-72,8,7,'#E89B2D',2);oval(1,-78,2,2,'#648656')}
    if(nap){ctx.scale(p.face,1);ctx.font='700 12px sans-serif';ctx.fillStyle='#A66E43';ctx.fillText('zZz',24,-67-Math.sin(time*.003)*4)}
    ctx.restore()}
  function frame(time){raf=0;if(!settings.enabled)return;if(!canvas.isConnected)attach();const dt=Math.min(45,time-last);last=time;ctx.clearRect(0,0,width,height);for(let i=0;i<settings.count;i++){const p=pets[i],tx=Math.max(30,Math.min(width-30,pointer.x-40+Math.sin(i*2.5)*i*20)),ty=Math.max(95,Math.min(height-12,pointer.y+62+Math.cos(i*2.3)*i*12)),dx=tx-p.x,dy=ty-p.y,dist=Math.hypot(dx,dy);if(dist>8){const step=Math.min(dist-8,dt*.16);p.x+=dx/dist*step;p.y+=dy/dist*step;p.face=dx>0?1:-1;p.lastMove=time}draw(p,time,settings.petType,settings.size)}raf=requestAnimationFrame(frame)}
  function start(){attach();resize();if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  function apply(data){settings={petType:palette[data.petType]?data.petType:'tabby',count:Math.max(1,Math.min(5,Number(data.count)||1)),size:Math.max(48,Math.min(110,Number(data.size)||100)),enabled:data.enabled!==false};canvas.style.display=settings.enabled?'block':'none';if(settings.enabled)start();else {cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,width,height)}}
  window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;for(const pet of pets)pet.lastInput=performance.now()},{passive:true});window.addEventListener('resize',resize,{passive:true});
  chrome.storage.sync.get(defaults,apply);
  chrome.storage.onChanged.addListener((changes,area)=>{if(area==='sync'){const updated={...settings};for(const [key,change] of Object.entries(changes))updated[key]=change.newValue;apply(updated)}});
})();
