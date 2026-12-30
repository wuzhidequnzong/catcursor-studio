/* Original high-craft vinyl die-cut canvas illustrations (3x Retina buffered on 100x100 logical artboard). */
(function(root){'use strict';
const PETS={
  tabby:{name:'Orange Tabby',coat:'#E08743',light:'#FCE0B6',dark:'#9F4C22',eye:'#6F9650',kind:'cat'},
  midnight:{name:'Midnight',coat:'#17161B',light:'#2A2830',dark:'#0D0C10',eye:'#F7BE4F',kind:'cat'},
  tuxedo:{name:'Tuxedo',coat:'#26252B',light:'#4A464E',dark:'#141318',eye:'#A8D672',kind:'cat'},
  calico:{name:'Calico',coat:'#F8EFE0',light:'#FFF9F0',dark:'#8F4B2B',eye:'#C98F3E',kind:'cat'},
  siamese:{name:'Siamese',coat:'#F0E1C6',light:'#FFF5E3',dark:'#5D453F',eye:'#4E92D4',kind:'cat'},
  corgi:{name:'Corgi',coat:'#DE964E',light:'#F8D39B',dark:'#9A5A32',eye:'#432F26',kind:'dog'},
  capybara:{name:'Capybara',coat:'#B2866B',light:'#D4AE92',dark:'#6B4D3B',eye:'#3D2E27',kind:'capy'},
  pixel:{name:'Pixel Cat',coat:'#D68746',light:'#F9D199',dark:'#884E29',eye:'#4F8559',kind:'pixel'},
  paw:{name:'Cat Paw',coat:'#FAECD9',light:'#FFF9F1',dark:'#D6A37E',eye:'#F28B99',kind:'paw'}
};
const S=3,W=124,masks=Object.create(null);
function path(c,fn,fill){c.beginPath();fn();c.fillStyle=fill;c.fill()}
function ellipse(c,x,y,rx,ry,color){path(c,()=>c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,Math.PI*2),color)}
function poly(c,points,color){path(c,()=>{c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.closePath()},color)}
function line(c,points,color,w=2){c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function strokeTail(c,color,w,phase,isDog){
  c.beginPath();
  if(isDog){
    c.moveTo(74,69);c.quadraticCurveTo(88,63+Math.sin(phase*3)*2,86,55);
  }else{
    c.moveTo(68,78);c.bezierCurveTo(86,79,95,70+Math.sin(phase*2.5)*2,90,52+Math.sin(phase*2.5)*2);
  }
  c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function shape(c,p,phase){
  const dog=p.kind==='dog',capy=p.kind==='capy',pix=p.kind==='pixel',paw=p.kind==='paw';
  c.fillStyle='#fff';
  if(paw){
    ellipse(c,50,65,27,25,'#fff');
    for(let i=0;i<4;i++)ellipse(c,27+i*15.3,36-(i===1||i===2?6:0),9.8,13.5,'#fff');
    return;
  }
  if(pix){
    c.fillRect(21,34,58,51);c.fillRect(25,18,16,20);c.fillRect(59,18,16,20);
    c.fillRect(76,58,15,10);c.fillRect(83,46,10,16);
    return;
  }
  // Sweeping organic tail (unified into the single vinyl die-cut silhouette)
  if(!capy)strokeTail(c,'#fff',dog?11:10.5,phase,dog);
  // Plump pear/teardrop seated torso
  path(c,()=>{
    if(capy){
      c.ellipse(50,63,34,25,0,0,Math.PI*2);
    }else if(dog){
      c.ellipse(49,65,33,24,0,0,Math.PI*2);
    }else{
      c.moveTo(22,74);
      c.bezierCurveTo(18,56,28,44,49,44);
      c.bezierCurveTo(70,44,79,56,75,74);
      c.bezierCurveTo(73,85,63,89,49,89);
      c.bezierCurveTo(35,89,24,85,22,74);
      c.closePath();
    }
  },'#fff');
  // Tucked front paws
  ellipse(c,35,84,10.5,6.8,'#fff');ellipse(c,62,84,10.5,6.8,'#fff');
  // Sculpted ears smoothly blended into the head
  if(!capy){
    if(dog){
      path(c,()=>{c.moveTo(21,38);c.quadraticCurveTo(13,12,24,11);c.quadraticCurveTo(36,13,39,32);c.closePath()},'#fff');
      path(c,()=>{c.moveTo(77,38);c.quadraticCurveTo(85,12,74,11);c.quadraticCurveTo(62,13,59,32);c.closePath()},'#fff');
    }else{
      path(c,()=>{c.moveTo(20,40);c.quadraticCurveTo(18,12,24,10);c.quadraticCurveTo(36,16,42,27);c.closePath()},'#fff');
      path(c,()=>{c.moveTo(78,40);c.quadraticCurveTo(80,12,74,10);c.quadraticCurveTo(62,16,56,27);c.closePath()},'#fff');
    }
  }else{
    ellipse(c,28,29,8.5,10,'#fff');ellipse(c,71,29,8.5,10,'#fff');
    ellipse(c,51,14,12.5,11.5,'#fff');
  }
  // Soft rounded head
  ellipse(c,49,42,capy?33:dog?30.5:29.5,capy?25.5:dog?26:26.5,'#fff');
}
function getMask(id,p){
  let mask=masks[id];
  if(!mask){
    mask=document.createElement('canvas');mask.width=W*S;mask.height=W*S;
    let m=mask.getContext('2d');m.scale(S,S);m.translate(12,12);
    shape(m,p,0);
    masks[id]=mask;
  }
  return mask;
}
function draw(c,id='tabby',x=0,y=0,size=100,opt={}){
  let p=PETS[id]||PETS.tabby,phase=opt.time||0,state=opt.state||'follow';
  c.save();c.translate(x,y);
  let bob=state==='hop'?-Math.abs(Math.sin(phase*18))*14:state==='tap'?-3:state==='nap'?5:Math.sin(phase*2.3)*1.1;
  c.translate(0,bob);
  if(state==='dizzy')c.rotate(Math.sin(phase*26)*.11);
  if(state==='tap')c.rotate(-.09);
  if(state==='nap'){c.translate(0,8);c.scale(1.06,.84)}
  c.scale(size/100,size/100);
  if(opt.image){
    c.shadowColor='rgba(48,36,31,.16)';c.shadowBlur=10;c.shadowOffsetY=5;
    ellipse(c,50,49,41,41,'#fff');
    c.shadowColor='transparent';
    c.save();c.beginPath();c.arc(50,49,36,0,Math.PI*2);c.clip();c.drawImage(opt.image,14,13,72,72);c.restore();
    ellipse(c,72,76,12,6.5,'#F7E0D4');
    c.restore();return;
  }
  let mask=getMask(id,p);
  // Pass 1: Unified crisp 3x Retina vinyl die-cut white border + soft drop shadow (zero internal seams!)
  c.save();c.shadowColor='rgba(48,36,31,.16)';c.shadowBlur=9;c.shadowOffsetY=5;
  c.drawImage(mask,-12,-12,W,W);c.restore();
  c.save();
  for(let a=0;a<24;a++){let v=a*Math.PI/12;c.drawImage(mask,-12+Math.cos(v)*3.4,-12+Math.sin(v)*3.4,W,W)}
  c.restore();

  // Pass 2: 3x Retina high-craft coat & face clipped inside the unified silhouette
  const outer=c,layer=document.createElement('canvas');layer.width=W*S;layer.height=W*S;
  c=layer.getContext('2d');c.scale(S,S);c.translate(12,12);
  c.drawImage(mask,-12,-12,W,W);
  c.globalCompositeOperation='source-in';c.fillStyle=p.coat;c.fillRect(-12,-12,W,W);
  c.globalCompositeOperation='source-atop';

  if(p.kind==='paw'){
    ellipse(c,50,65,24,22,p.light);
    for(let i=0;i<4;i++){
      let py=36-(i===1||i===2?6:0);
      ellipse(c,27+i*15.3,py,7.8,10.5,p.light);
      ellipse(c,27+i*15.3,py+1.5,5,6.2,'#F09AA4');
    }
    ellipse(c,50,65,15,12.5,'#F098A2');
    ellipse(c,43,62,4,2.6,'#FAD0D5');
  }else if(p.kind==='pixel'){
    c.fillStyle=p.light;c.fillRect(28,58,42,24);
    c.fillStyle=p.dark;c.fillRect(27,22,8,10);c.fillRect(63,22,8,10);
    c.fillRect(43,34,12,6);c.fillRect(21,47,8,5);c.fillRect(71,47,8,5);
    c.fillStyle='#F5AAB0';c.fillRect(46,53,8,5);
    c.fillStyle=p.eye;c.fillRect(32,43,9,9);c.fillRect(59,43,9,9);
    c.fillStyle='#fff';c.fillRect(34,44,3,3);c.fillRect(61,44,3,3);
    c.fillStyle=p.dark;c.fillRect(32,74,8,8);c.fillRect(60,74,8,8);
  }else{
    const dog=p.kind==='dog',capy=p.kind==='capy';
    // Subtle belly highlight & tail shading
    if(!capy)strokeTail(c,id==='tabby'?p.coat:id==='siamese'?p.dark:p.coat,dog?9:9,phase,dog);
    if(id==='tabby'){
      ellipse(c,49,70,21,17,p.light);
      line(c,[[42,19],[45,28],[49,22],[53,28],[56,19]],p.dark,2.5);
      line(c,[[23,43],[31,45]],p.dark,2.1);line(c,[[22,49],[29,50]],p.dark,1.8);
      line(c,[[67,45],[75,43]],p.dark,2.1);line(c,[[69,50],[76,49]],p.dark,1.8);
      line(c,[[82,72],[88,69]],p.dark,2.6);line(c,[[87,62],[93,60]],p.dark,2.6);
    }else if(id==='midnight'){
      ellipse(c,49,70,18,15,'#232129');
    }else if(id==='tuxedo'){
      ellipse(c,49,70,17,19,'#FFF9F0');ellipse(c,49,56,9,9,'#FFF9F0');
      ellipse(c,35,84,9.5,5.5,'#FFF9F0');ellipse(c,62,84,9.5,5.5,'#FFF9F0');
    }else if(id==='calico'){
      ellipse(c,26,35,16,17,'#D97843');ellipse(c,72,33,15,16,'#4B3B37');
      ellipse(c,32,71,14,11,'#D97843');ellipse(c,68,69,11,9,'#4B3B37');
    }else if(id==='siamese'){
      ellipse(c,49,47,23,15,'#6B5048');
      ellipse(c,35,84,9.5,5.5,p.dark);ellipse(c,62,84,9.5,5.5,p.dark);
    }else if(id==='corgi'){
      ellipse(c,49,64,21,18,'#FFF6E5');ellipse(c,31,56,10,9,'#FFF6E5');ellipse(c,67,56,10,9,'#FFF6E5');
      ellipse(c,49,33,5,13,'#FFF6E5');
    }else if(id==='capybara'){
      ellipse(c,50,62,25,15,'#C69D82');ellipse(c,50,53,16,12,'#D2AC90');
    }
    // Inner ears
    if(p.kind==='cat'){
      let earIn=id==='siamese'?p.dark:id==='midnight'?'#EFA4A8':'#F3B2A8';
      poly(c,[[24,33],[25,16],[37,29]],earIn);poly(c,[[74,33],[73,16],[61,29]],earIn);
    }else if(p.kind==='dog'){
      poly(c,[[22,34],[22,16],[34,30]],'#F7B39C');poly(c,[[76,34],[76,16],[64,30]],'#F7B39C');
    }else if(p.kind==='capy'){
      ellipse(c,28,29,4.5,5.5,p.dark);ellipse(c,71,29,4.5,5.5,p.dark);
    }
    // Expressive glossy eyes (golden arcs on midnight so happy/nap eyes always pop!)
    let eyeInk=id==='midnight'?'#F7BE4F':id==='tuxedo'?'#FFF5E5':p.dark;
    let tx=Math.max(-2.6,Math.min(2.6,(opt.lookX||0)*2.6)),ty=Math.max(-2,Math.min(2,(opt.lookY||0)*2));
    for(const ex of [37,61]){
      if(state==='nap'){
        line(c,[[ex-6,44],[ex,47.5],[ex+6,44]],eyeInk,2.4);
      }else if(state==='happy'){
        c.beginPath();c.arc(ex,46,6.2,Math.PI*1.12,Math.PI*1.88);c.strokeStyle=eyeInk;c.lineWidth=2.8;c.lineCap='round';c.stroke();
      }else if(state==='dizzy'){
        ellipse(c,ex,43,8.5,8.5,'#F9CE63');
        line(c,[[ex,36.5],[ex,49.5]],'#9E531F',2.1);line(c,[[ex-6.5,43],[ex+6.5,43]],'#9E531F',2.1);
      }else if(id==='midnight'){
        // Iconic luminous golden eyes on midnight black fur
        ellipse(c,ex,43,9.2,10.5,'#F7BE4F');
        ellipse(c,ex+tx,43+ty,4.6,7.2,'#17161B');
        ellipse(c,ex-2.2+tx,39.2+ty,2.4,2.8,'#fff');
        ellipse(c,ex+2.4+tx,45.5+ty,1.1,1.3,'#fff');
      }else{
        ellipse(c,ex,43,9.5,11,'#FFFDF8');
        ellipse(c,ex+tx,43+ty,7.2,8.6,p.eye);
        ellipse(c,ex+tx,43+ty,3.9,6.2,'#211D23');
        ellipse(c,ex-2.2+tx,39.2+ty,2.6,3.1,'#fff');
        ellipse(c,ex+2.5+tx,45.8+ty,1.2,1.3,'#fff');
      }
    }
    // Rosy blush cheeks
    ellipse(c,24,54,6.5,3.2,id==='midnight'?'rgba(244,132,140,.42)':'rgba(235,120,115,.36)');
    ellipse(c,74,54,6.5,3.2,id==='midnight'?'rgba(244,132,140,.42)':'rgba(235,120,115,.36)');
    // Cute nose & mouth
    let mouthInk=id==='midnight'?'#7D727A':p.dark;
    ellipse(c,49,54,3.8,2.5,id==='capybara'?'#6B4B3F':'#F08A92');
    line(c,[[49,56],[49,59],[44.5,61]],mouthInk,1.45);
    line(c,[[49,59],[53.5,61]],mouthInk,1.45);
    // Soft whiskers on cats
    if(p.kind==='cat'){
      let wCol=id==='midnight'?'rgba(255,248,238,.28)':'rgba(95,62,45,.28)';
      line(c,[[14,49],[22,51]],wCol,1.1);line(c,[[14,55],[22,55]],wCol,1.1);
      line(c,[[76,51],[84,49]],wCol,1.1);line(c,[[76,55],[84,55]],wCol,1.1);
    }
    // Front paws
    let pawCol=id==='siamese'?p.dark:id==='tuxedo'?'#FFF9F0':id==='midnight'?'#27252E':p.light;
    ellipse(c,35,84,9.5,5.8,pawCol);ellipse(c,62,84,9.5,5.8,pawCol);
    // Raised playful swatting paw with pink toe beans on click/happy
    if(state==='tap'||state==='happy'){
      ellipse(c,72,58,11.5,11.5,pawCol);
      ellipse(c,72,58,5.2,4.5,'#F29AA6');
      for(let i=0;i<3;i++)ellipse(c,66+i*6,50.5,2.3,2.8,'#F29AA6');
    }
    // Capybara tangerine on top of head
    if(id==='capybara'){
      ellipse(c,51,14,10.5,9.5,'#F69B38');
      ellipse(c,48,10,3.6,2.5,'#FFD794');
      ellipse(c,55,4.5,5.5,2.8,'#6A9C58');
    }
  }
  c.restore();
  outer.drawImage(layer,-12,-12,W,W);
  outer.restore();
}
root.CatArt={PETS,draw};
})(typeof window!=='undefined'?window:globalThis);
