(function(root){'use strict';
class PetEngine{
 constructor(){this.state='follow';this.until=0;this.lastMove=performance.now();this.lastX=null;this.lastDirection=0;this.flips=[];this.time=0}
 set(state,now=performance.now(),ms=0){this.state=state;this.until=now+ms;return state}
 move(x,now=performance.now()) {let dt=Math.max(1,now-(this.lastSample||now));let dx=this.lastX===null?0:x-this.lastX;let dir=Math.sign(dx);if(dir&&this.lastDirection&&dir!==this.lastDirection&&Math.abs(dx)/dt>.38){this.flips.push(now);this.flips=this.flips.filter(t=>now-t<=550);if(this.flips.length>=4){this.set('dizzy',now,1600);this.flips=[]}}if(dir&&Math.abs(dx)/dt>.38)this.lastDirection=dir;this.lastX=x;this.lastSample=now;this.lastMove=now;if(this.state==='nap')this.set('follow',now);return this.state}
 click(onPet=false,now=performance.now()){this.lastMove=now;this.set(onPet?'happy':'tap',now,onPet?850:650);return this.state}
 wheel(now=performance.now()){this.lastMove=now;this.set('hop',now,850);return this.state}
 tick(now=performance.now()){this.time=now/1000;if(this.until&&now>=this.until){this.state='follow';this.until=0}if(now-this.lastMove>=2000&&this.state==='follow')this.set('nap',now);return this.state}
}
root.PetEngine=PetEngine;
})(typeof window!=='undefined'?window:globalThis);
