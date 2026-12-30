export const TYPES = Object.freeze({
  tabby: {name:'Tabby', coat:'#D78842', shade:'#A6572E', chest:'#FFF1DB', eye:'#37281E', nose:'#D27570'},
  tuxedo: {name:'Tuxedo', coat:'#34343A', shade:'#1D1D22', chest:'#FFFFFF', eye:'#EAB953', nose:'#D99198'},
  calico: {name:'Calico', coat:'#F4E8D4', shade:'#D98749', chest:'#FFFAED', eye:'#45372C', nose:'#DA8B91'},
  corgi: {name:'Corgi', coat:'#D89A55', shade:'#B87535', chest:'#FFF6E5', eye:'#34271D', nose:'#34271D'},
  capybara: {name:'Capybara', coat:'#AA7754', shade:'#81583F', chest:'#B98B69', eye:'#382B24', nose:'#493126'}
});
export const TOYS = Object.freeze(['pointer','laser','yarn']);
export const MAX_PETS = 10;
export function decayLaserTrail(trail,dt){
  for(const spot of trail)spot.life-=dt*.0025;
  return trail.filter(spot=>spot.life>0);
}
export function nextState(pet, distance, now) {
  if (now < pet.petUntil) return 'pet';
  const stillFor=now-(pet.lastInput??pet.lastMove);
  if (stillFor >= 6500) return 'nap';
  if (stillFor >= 4000) return 'sit';
  if (distance < 58) return 'pounce';
  return 'walk';
}
export function addPet(pets, type, x, y) {
  if (pets.length >= MAX_PETS) return false;
  pets.push({id:Math.random(),type,x,y,vx:0,vy:0,face:1,state:'walk',lastMove:performance.now(),lastInput:performance.now(),petUntil:0,phase:Math.random()*6.28,photo:null});
  return true;
}
const TAU=Math.PI*2;
function ellipse(ctx,x,y,rx,ry,color,stroke=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=color;ctx.fill();if(stroke){ctx.lineWidth=stroke;ctx.strokeStyle='#fff';ctx.stroke()}}
function path(ctx,points,color,stroke=0){ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.lineJoin='round';ctx.lineWidth=stroke;ctx.strokeStyle='#fff';ctx.stroke()}}
function line(ctx,x1,y1,x2,y2,color,width=2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke()}
export function drawPet(ctx,pet,time,scale=1){
  const d=TYPES[pet.type] || TYPES.tabby;
  const moving=pet.state==='walk'; const sleepy=pet.state==='sit'||pet.state==='nap';
  const bounce=moving?Math.abs(Math.sin(time*.012+pet.phase))*5:pet.state==='pet'?Math.abs(Math.sin(time*.016))*7:pet.state==='pounce'?5:Math.sin(time*.002+pet.phase)*1.5;
  ctx.save();ctx.translate(pet.x,pet.y);ctx.scale(scale*pet.face,scale);
  ellipse(ctx,0,5,37,9,'rgba(78,50,27,.14)');ctx.translate(0,-bounce);
  // Tail, with a thick white die-cut outline behind the colored stroke.
  if(pet.type!=='corgi'&&pet.type!=='capybara'){
    const wag=Math.sin(time*.006+pet.phase)*8;
    ctx.beginPath();ctx.moveTo(-23,-33);ctx.bezierCurveTo(-56,-48,-47+wag,-75,-57+wag,-68);
    ctx.lineCap='round';ctx.lineWidth=17;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=11;ctx.strokeStyle=d.coat;ctx.stroke();
    if(pet.type==='tabby'){line(ctx,-47+wag,-67,-57+wag,-68,d.shade,4)}
  } else if(pet.type==='corgi') ellipse(ctx,-30,-39,10,9,d.chest,4);
  const step=moving?Math.sin(time*.014+pet.phase)*5:0;
  ellipse(ctx,-18,-10+step,11,13,d.coat,4);ellipse(ctx,18,-10-step,11,13,d.coat,4);
  ellipse(ctx,0,-30,34,29,d.coat,6);
  if(pet.type==='calico'){ellipse(ctx,-18,-43,15,12,d.shade);ellipse(ctx,19,-26,11,10,'#454147')}
  if(pet.type==='tabby'){line(ctx,-23,-35,-17,-29,d.shade,3);line(ctx,24,-34,17,-29,d.shade,3)}
  ellipse(ctx,7,-24,17,18,d.chest);
  if(pet.type==='corgi'){
    path(ctx,[[-27,-67],[-37,-106],[-10,-82]],d.coat,5);path(ctx,[[27,-67],[37,-106],[10,-82]],d.coat,5);
    path(ctx,[[-25,-77],[-30,-96],[-14,-81]],'#EFB2A5');path(ctx,[[25,-77],[30,-96],[14,-81]],'#EFB2A5');
  } else if(pet.type==='capybara'){
    ellipse(ctx,-26,-75,10,12,d.shade,4);ellipse(ctx,26,-75,10,12,d.shade,4);
  } else {
    path(ctx,[[-29,-66],[-32,-101],[-7,-78]],d.coat,5);path(ctx,[[29,-66],[32,-101],[7,-78]],d.coat,5);
    path(ctx,[[-25,-78],[-27,-92],[-14,-80]],'#E9A3A0');path(ctx,[[25,-78],[27,-92],[14,-80]],'#E9A3A0');
  }
  ellipse(ctx,0,-64,31,26,d.coat,6);
  if(pet.type==='calico'){ellipse(ctx,-20,-76,13,12,'#454147');ellipse(ctx,20,-78,12,11,d.shade)}
  if(pet.type==='tabby'){line(ctx,-9,-87,-5,-79,d.shade,3);line(ctx,0,-89,0,-80,d.shade,3);line(ctx,9,-87,5,-79,d.shade,3)}
  if(pet.type==='tuxedo') ellipse(ctx,0,-51,14,13,d.chest);
  if(pet.photo){
    ctx.save();ctx.beginPath();ctx.arc(0,-64,24,0,TAU);ctx.clip();ctx.drawImage(pet.photo,-24,-88,48,48);ctx.restore();ctx.beginPath();ctx.arc(0,-64,24,0,TAU);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();
  } else {
    const blink=time-(pet.lastInput??pet.lastMove)>4000&&Math.sin(time*.0022+pet.phase)>0.985;
    for(const ex of [-12,12]){
      if(sleepy||pet.state==='pet'||blink){ctx.beginPath();ctx.arc(ex,-66,5,0.12,Math.PI-.12);ctx.strokeStyle=d.eye;ctx.lineWidth=2.5;ctx.stroke()}
      else {ellipse(ctx,ex+Math.max(-2,Math.min(2,(pet.lookX||0)*.015)),-67+Math.max(-1,Math.min(1,(pet.lookY||0)*.01)),5.5,7,d.eye);ellipse(ctx,ex-1.8,-70,2,2.5,'#fff');ellipse(ctx,ex+1.5,-64,1,1.2,'#fff')}
    }
    if(pet.type==='capybara') ellipse(ctx,0,-52,13,8,d.shade);
    path(ctx,[[-4,-56],[4,-56],[0,-52]],d.nose);
    if(pet.type!=='corgi'&&pet.type!=='capybara'){
      const twitch=Math.sin(time*.008+pet.phase)*2;
      for(const s of [-1,1]){line(ctx,s*8,-52,s*(27+twitch),-55,d.shade,1.5);line(ctx,s*8,-49,s*(26+twitch),-46,d.shade,1.5)}
    }
  }
  if(pet.type==='capybara'){
    ellipse(ctx,0,-95,11,9,'#ECA03B',2);ellipse(ctx,1,-102,3,2,'#638B56');
  }
  if(pet.state==='pounce'||(pet.welcomeUntil&&time<pet.welcomeUntil)){
    ellipse(ctx,25,-38+Math.sin(time*.02)*7,10,8,d.coat,3);
  }
  if(pet.state==='nap'){
    ctx.save();ctx.scale(pet.face,1);ctx.font='700 15px "Plus Jakarta Sans", sans-serif';ctx.fillStyle='#A66E43';ctx.fillText('zZz',31,-99-Math.sin(time*.003)*6);ctx.restore();
  }
  if(pet.state==='pet'){
    ctx.save();ctx.scale(pet.face,1);ctx.font='22px "Plus Jakarta Sans", sans-serif';ctx.fillStyle='#1B7A5A';for(let i=0;i<3;i++)ctx.fillText('♥',-25+i*22,-105-((time*.05+i*18)%45));ctx.restore();
  }
  ctx.restore();
}
export function updatePet(pet,target,now,dt,speed=1){
  const dx=target.x-pet.x,dy=target.y-pet.y,dist=Math.hypot(dx,dy);
  pet.state=nextState(pet,dist,now);
  if(pet.state==='walk' || (pet.state==='pounce' && dist>33)){
    const move=Math.min(dist-30,dt*.16*speed);
    if(move>0){pet.x+=dx/dist*move;pet.y+=dy/dist*move;pet.face=dx>=0?1:-1;pet.lastMove=now;}
  }
  return dist;
}
