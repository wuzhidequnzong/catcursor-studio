const defaults={petType:'tabby',count:1,size:100,enabled:true};
const types=['tabby','tuxedo','calico','corgi','capybara'];
const count=document.getElementById('count');
for(let i=1;i<=5;i++){const button=document.createElement('button');button.type='button';button.textContent=String(i);button.dataset.count=String(i);button.addEventListener('click',()=>save({count:i}));count.appendChild(button)}
let state={...defaults};
function render(){document.getElementById('enabled').checked=state.enabled;document.getElementById('size').value=state.size;for(const b of document.querySelectorAll('[data-type]')){const on=b.dataset.type===state.petType;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on)}for(const b of document.querySelectorAll('[data-count]')){const on=Number(b.dataset.count)===state.count;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on)}}
function save(patch){state={...state,...patch};chrome.storage.sync.set(patch);render()}
chrome.storage.sync.get(defaults,values=>{state=values;render()});
for(const b of document.querySelectorAll('[data-type]'))b.addEventListener('click',()=>{if(types.includes(b.dataset.type))save({petType:b.dataset.type})});
document.getElementById('enabled').addEventListener('change',e=>save({enabled:e.target.checked}));
document.getElementById('size').addEventListener('input',e=>save({size:Number(e.target.value)}));
