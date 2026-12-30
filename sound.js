let context;let enabled=false;
export function soundEnabled(){return enabled}
export function toggleSound(){enabled=!enabled;if(enabled){context ||= new (window.AudioContext||window.webkitAudioContext)();context.resume()}return enabled}
function tone(frequency,duration=0.12,volume=.035,type='sine',endFrequency){
  if(!enabled||!context)return;
  const osc=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
  osc.type=type;osc.frequency.setValueAtTime(frequency,now);
  if(endFrequency)osc.frequency.exponentialRampToValueAtTime(endFrequency,now+duration);
  gain.gain.setValueAtTime(0.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.02);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  osc.connect(gain).connect(context.destination);osc.start(now);osc.stop(now+duration+.01);
}
export const pop=()=>tone(510,.10,.022,'sine',770);
export function chirp(){tone(570,.27,.04,'sine',870);setTimeout(()=>tone(790,.19,.022,'sine',610),80)}
export function purr(){tone(110,.4,.018,'triangle',88)}
