const $=id=>document.getElementById(id),all=q=>document.querySelectorAll(q)
const icons={
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
shelf:'M4 4v16M9 4v16M14 5l5 15',palette:'M12 3a9 9 0 100 18c4 0-1-6 4-6h2c6 0 3-12-6-12M7 12h.5M10 8h.5M15 8h.5',
gear:'M10 2h4l.6 2.4 2 .9L19 4l2 4-2 1.8v4.4l2 1.8-2 4-2.4-1.3-2 .9L14 22h-4l-.6-2.4-2-.9L5 20l-2-4 2-1.8V9.8L3 8l2-4 2.4 1.3 2-.9zM15.5 12a3.5 3.5 0 11-7 0 3.5 3.5 0 117 0',
spark:'M10 4l2.5 7L19 13l-6.5 2L10 22l-2.5-7L1 13l6.5-2zM19 2v6m-3-3h6',vertical:'M6 2h12v20H6zM11 19h2',
clock:'M21 12a9 9 0 11-18 0 9 9 0 1118 0M12 7v5l3 2',repeat:'M3 11V9a3 3 0 013-3h14l-3-3m3 3-3 3M21 13v2a3 3 0 01-3 3H4l3 3m-3-3 3-3',
chevron:'M9 6l6 6-6 6',arrow:'M3 12h17m-6-6 6 6-6 6',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',copy:'M9 9h11v11H9zM15 5H5v10',
monitor:'M2 4h20v13H2zM12 17v4m-4 0h8',x:'M6 6l12 12M18 6L6 18',search:'M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6'}
all('[data-i]').forEach(i=>{if(icons[i.dataset.i])i.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i.dataset.i]+'"/></svg>'})
const text=(id,val)=>{if($(id))$(id).textContent=val},el=(tag,t)=>Object.assign(document.createElement(tag),{textContent:t})
all('[data-close]').forEach(x=>x.onclick=()=>x.closest('dialog').close())
$('settings').onclick=$('destination').onclick=()=>$('modal').showModal()
$('modal').onclose=()=>$('modal').querySelector('audio').pause()
let page='studio',films=[]
function route(){
 page=['library','channel'].includes(location.hash.slice(1))?location.hash.slice(1):'studio'
 all('nav a').forEach(x=>x.classList.toggle('on',x.dataset.page===page))
 $('studio').hidden=page!=='studio';$('videos').hidden=page==='channel';$('channel').hidden=page!=='channel'
 $('find').hidden=page!=='library';$('viewAll').hidden=page!=='studio'
 text('videosTitle',page==='studio'?'Recent episodes':'Library')
 $('search').value='';gallery();scrollTo(0,0)
}
window.onhashchange=route;route()
function preview(f){
 text('title',f.title);text('topic',f.topic.toUpperCase()+'  /  1080p');text('line',f.line);text('question',f.question||'')
 $('playerImg').src='./samples/'+f.id+'/cover.jpg';$('links').replaceChildren()
 for(const [label,file] of [['View script JSON','story.json'],['View post copy','captions.json']]){
  const a=el('a',label);a.href='./samples/'+f.id+'/'+file;a.target='_blank';a.rel='noreferrer';$('links').append(a)
 }
 $('preview').showModal()
}
function gallery(){
 const q=$('search').value.toLowerCase()
 $('grid').replaceChildren()
 const rows=films.filter(f=>(f.title+' '+f.topic).toLowerCase().includes(q))
 $('empty').hidden=!!rows.length;text('empty','No matching episodes.')
 for(const f of rows){
  const b=el('button',''),pic=el('div',''),img=new Image()
  b.className='film';pic.className='thumb';img.alt='';img.src='./samples/'+f.id+'/poster.webp'
  pic.append(img,el('span',Math.floor(f.seconds/60)+':'+String(f.seconds%60).padStart(2,'0')))
  b.append(pic,el('strong',f.title),el('small',f.topic+' · Sample preview'))
  b.onclick=()=>preview(f);$('grid').append(b)
 }
}
$('search').oninput=gallery
fetch('./catalog.json').then(r=>r.json()).then(d=>{films=d.films||[];gallery()}).catch(()=>{})
fetch('./bios.json').then(r=>r.json()).then(kit=>{
  text('handle',kit.handle)
  for(const [name,bio] of Object.entries(kit.bios)){
    const panel=el('article',''),head=el('div',''),copy=el('button','Copy bio')
    panel.className='panel';head.className='row';copy.className='ghost'
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(bio);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy bio',1300)}catch{copy.textContent='Select text'}}
    head.append(el('h2',name),copy);panel.append(head,el('p',bio));$('bios').append(panel)
  }
}).catch(()=>{})
const cp=$('copyline')
if(cp){const line=$('oneliner').textContent.trim()
cp.onclick=async()=>{const s=cp.querySelector('span')
try{await navigator.clipboard.writeText(line);s.textContent='Copied'}
catch{s.textContent='Select & copy'}
setTimeout(()=>s.textContent='Copy',1400)}}
