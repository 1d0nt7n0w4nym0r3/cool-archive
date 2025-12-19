function timeSince(d){
if(!d)return'0 seconds';
const p=new Date(d),n=new Date();
let s=Math.max(0,Math.floor((n-p)/1000));
const u=[['decade',315360000],['year',31536000],['month',2592000],['week',604800],['day',86400],['hour',3600],['minute',60],['second',1]];
for(const[a,b]of u){const v=s/b;if(v>=1){if(a==='second')return Math.floor(v)+' seconds';const x=v.toFixed(1).replace(/\.0$/,'');return x+' '+a+(x==='1'?'':'s')}}
return'0 seconds'}

fetch('sites.json').then(r=>r.json()).then(data=>{
const res=document.getElementById('results');
function render(){
res.innerHTML='';
data.forEach(s=>{
if(document.getElementById('f-empty').checked&&!s.is_empty)return;
if(document.getElementById('f-strange').checked&&!s.is_strange)return;
if(document.getElementById('f-ancient').checked&&!s.is_ancient)return;
const d=document.createElement('div');
d.className='site';
if(s.is_empty)d.classList.add('empty');
if(s.is_strange)d.classList.add('strange');
if(s.is_ancient)d.classList.add('ancient');
d.innerHTML=`<div class="time">${timeSince(s.last_updated)}</div><strong>Archived web artifact</strong><div class="tags">${s.is_empty?'[EMPTY]':''}${s.is_strange?'[STRANGE]':''}${s.is_ancient?'[ANCIENT]':''}</div>First seen: ${s.first_seen}<br>Last seen: ${s.last_updated}<br>Original URL: ${s.url||'couldn\'t find'}<br>${s.only_wayback?'Only accessible via Wayback Machine':''}`;
res.appendChild(d)})}
document.querySelectorAll('input').forEach(i=>i.onchange=render);
render()}).catch(()=>{document.getElementById('results').innerText='This archive requires hosting or a local server.'});
