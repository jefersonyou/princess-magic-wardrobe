const $=s=>document.querySelector(s), canvas=$('canvas'),ctx=canvas.getContext('2d'),area=$('article'),bar=$('section'),modal=$('dialog')
const rooms='거실 주방 욕실 드레스룸 미용실 침실 정원 패션쇼'.split(' '), icons=['🛋️','🍳','🛁','👗','💇🏻‍♀️','🛏️','🌷','🎪']
const foods=Array.from('🍓🫐🍫🍋🍇🍒🍎🍰🥪🍕🍙🥛🧃🍌🍉🍞🥕🍪🍩🍦')
const outfits='세일러 물놀이 잠옷 공주 발레 겨울 멜빵 봄꽃 체크 토끼 비옷 벚꽃 요정 딸기 별빛 바다 마법사 기사 숲속 인어 용 천사 우주 의사 요리사 경찰 소방관 탐험가 웨딩 여름꽃 축제 등불 빵집 산타 고양이 토끼옷 판다 딸기꽃 레몬 눈꽃'.split(' ')
const names='딸기 블루베리 초콜릿 레몬 라벤더 체리'.split(' '),key='jian-v1'
let state=JSON.parse(localStorage.getItem(key))||{version:1,room:0,id:0,stars:0,heart:0,owned:[],sound:true,music:true,friends:names.map((name,i)=>({name,dress:[0,15,6,7,12,13][i],shoe:i,hair:i||6,color:0,hat:0,stats:[65,72,80,85,0]}))}
let f,r,action='',start=0,asleep=false,dark=false,blanket=false,pyjama=false,tool=0,hits=0,audio,food='',art={},epoch=0
function save(){localStorage.setItem(key,JSON.stringify(state));$('#score').textContent='⭐ '+state.stars+'  💗 '+state.heart;$('#friend').textContent='🍓 '+f.name.slice(0,6)+' ▾'}
function tone(hz=650,music=false){
if(!audio||!(music?state.music:state.sound))return
let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz;o.connect(g).connect(audio.destination);g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.6);o.start();o.stop(audio.currentTime+.62)}
document.addEventListener('pointerdown',()=>{audio??=new AudioContext();audio.resume()})
const theme=new Audio()
theme.loop=true
theme.volume=.65
let track=-1,unlocked=false
function soundtrack(){
  const id=asleep?8:r
  const enabled=state.music
  $('#bgm').textContent=enabled?'🎵':'🔇'
  $('#bgm').setAttribute('aria-label',enabled?'음악 끄기':'음악 켜기')
  if(!enabled||document.hidden||!unlocked){theme.pause();return}
  if(track!==id){
    track=id
    theme.src='assets/theme'+id+'.mp3'
  }
  if(theme.paused)theme.play().catch(err=>{
    if(err.name!=='AbortError'&&id===track)$('#bgm').textContent='🔇'
  })
}
function toggleMusic(){state.music=!state.music;save();soundtrack()}
$('#bgm').onclick=toggleMusic
document.addEventListener('click',()=>{unlocked=true;soundtrack()})
document.addEventListener('visibilitychange',soundtrack)
const say=t=>$('output').textContent=t
function pop(symbol){for(let i=0;i<6;i++){let p=document.createElement('i');p.textContent=symbol;p.style.cssText='left:'+(20+Math.random()*60)+'%;top:'+(32+Math.random()*55)+'%';area.append(p);setTimeout(()=>p.remove(),1050)}}
function play(a,msg,s='💗',points=1){action=a;start=performance.now();say(msg);pop(s);tone();state.stars+=points;state.heart++;f.stats[2]=Math.min(100,f.stats[2]+4);f.stats[4]++;save()}
const cache={}
function load(id){return cache[id]??=new Promise(resolve=>{let i=new Image();i.onload=()=>resolve(i);i.src='assets/'+id+'.webp'})}
const ornaments='리본띠 진주띠 고양이 꽃띠 하트왕관 눈꽃왕관 장미화관 달왕관 딸기핀 나비핀 별핀 벚꽃핀 산타모자 루돌프 방울핀 사탕핀'.split(' ')
const isBand=id=>id<8||id===12||id===13
const anchors=[
  [0,-301,293,105,-164],[0,-302,290,109,-167],[0,-310,307,107,-170],
  [-14,-320,304,112,-169],[0,-326,314,115,-173],[0,-323,310,113,-176],[0,-273,267,97,-151]
]
function trinkets(){
  const legacy={'👑':4,'🎀':8,'🌼':11,'💎':9}[f.hat]
  if(legacy!==undefined){f[legacy<8?'band':'clip']=legacy;f.hat=0}
  return [f.band,f.clip].map((id,k)=>Number.isInteger(id)&&id>=0&&id<ornaments.length&&isBand(id)===(k===0)?id:null)
}
function chooseOrnaments(){
  const add=dialog('머리띠와 핀을 함께 골라 봐!')
  const grid=document.createElement('div')
  grid.className='jewels';modal.append(grid)
  ornaments.forEach((label,id)=>{
    const key=isBand(id)?'band':'clip'
    const button=btn(grid,label,()=>{equip(key,f[key]===id?null:id);modal.close()},'@pin'+id)
    button.setAttribute('aria-pressed',String(f[key]===id))
  })
  if(f.clip!=null)add('핀 반대쪽',()=>equip('leftPin',!f.leftPin))
  add('모두 빼기',()=>{f.clip=null;equip('band',null)})
  add('닫기')
}
function adorn(){
  if(asleep)return
  const [cx,top,width,pinX,pinY]=anchors[art.style]
  ctx.save()
  ctx.filter='none'
  ctx.shadowColor='rgba(81,27,64,.34)'
  ctx.shadowBlur=4;ctx.shadowOffsetY=4
  if(art.band){
    const i=art.ids[0]
    if(i===12){
      const w=width*1.07
      ctx.drawImage(art.band,cx-w*.40,top-85,w,188)
    }else if(i===13){
      ctx.drawImage(art.band,cx-width*.64,top-76,width*1.28,256)
    }else if(i<4){
      const w=width+(i===0?16:0), h=[189,198,222,201][i]
      const y=top+[4,-1,-31,-14][i]
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(-230,-410);ctx.lineTo(230,-410)
      ctx.lineTo(230,-180);ctx.quadraticCurveTo(cx,-102,-230,-180)
      ctx.closePath();ctx.clip()
      ctx.drawImage(art.band,cx-w/2+(i===0?9:0),y,w,h)
      ctx.restore()
    }else{
      const w=width*[.63,.66,.91,.72][i-4]
      const h=w*art.band.height/art.band.width*.9
      ctx.drawImage(art.band,cx-w/2,Math.max(-373,top+68-h),w,h)
    }
  }
  if(art.clip){
    const side=(f.leftPin?-1:1)*([0,12].includes(art.ids[0])?-1:1)
    const w=[98,89,86,91,0,0,86,70][art.ids[1]-8],h=w*art.clip.height/art.clip.width
    ctx.translate((pinX-([0,1,2,3,13].includes(art.ids[0])?12:0))*side,pinY+4)
    ctx.rotate(side*.38)
    ctx.drawImage(art.clip,-w/2,-h/2,w,h)
  }
  ctx.restore()
}
async function dress(){
const ids=trinkets(),style=f.hair
let n=++epoch, outfit=r===2?1:pyjama?2:f.dress
let [head,body,shoe,bg]=await Promise.all([f.hair===6?'long':'h'+f.hair,'d'+outfit,'worn'+(pyjama?6:f.shoe),'r'+r].map(load))
const [band,clip]=await Promise.all(ids.map(i=>i===null?null:load('pin'+i)))
if(n===epoch)art={head,body,shoe,bg,outfit,band,clip,ids,style}
}
const centers=[[248,354],[225,347],[232,344],[310,350],[235,339],[233,334]]
function frame(t){
if(!art.head)return
let {head,body,shoe}=art,dt=t-start,a=dt<1250?action:'',wave=Math.sin(t/480),long=art.style===6
ctx.clearRect(0,0,700,900);ctx.save();ctx.translate(350,850)
if(!asleep&&art.ids[0]>=12)ctx.scale(.94,.94)
if(a==='춤')ctx.rotate(Math.sin(dt/100)*.16)
if(a==='점프')ctx.translate(0,-125*Math.abs(Math.sin(dt/199)))
ctx.translate(-350,-850)
// Both shoes share the same ankle and sole landmarks. Keep a small gap at the toes.
for(const side of [-1,1]){
  ctx.save()
  const spread=({9:8,22:22,23:15,26:18,27:14})[art.outfit]??2
  ctx.translate(350+side*spread,622)
  ctx.rotate(side*((spread-2)/245-.015))
  ctx.drawImage(shoe,side<0?0:150,0,150,400,side<0?-87:0,0,87,234)
  ctx.restore()
}
let y=385+wave*3
ctx.drawImage(body,190,y,320,284)
ctx.save();ctx.translate(350,y)
ctx.rotate(asleep?0:a==='인사'?Math.sin(dt/145)*.15:wave*.012)
ctx.filter='hue-rotate('+f.color+'deg)'
if(long)ctx.drawImage(head,-284,-320,562,750)
else{let [x,b]=centers[art.style];ctx.drawImage(head,-x,-b+10)}
adorn()
ctx.restore()
if(asleep||t%4200<135||a==='웃음'){
let gap=long?52:59
for(let side of [-1,1]){
let x=350+gap*side,h=y-(long?76:77)
let skin=ctx.createRadialGradient(x,h,23,x,h,43)
skin.addColorStop(0,'#ffe7dc')
skin.addColorStop(.56,'#ffe5db')
skin.addColorStop(1,'rgba(255,225,215,0)')
ctx.fillStyle=skin;ctx.fillRect(x-43,h-43,86,86)
let blush=ctx.createRadialGradient(x+side*9,h+24,0,x+side*9,h+24,20)
blush.addColorStop(0,'#ffa39e99');blush.addColorStop(1,'#ffa39e00')
ctx.fillStyle=blush;ctx.fillRect(x-32,h+4,64,40)
ctx.strokeStyle='#572d41';ctx.lineCap='round';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-27,h);ctx.quadraticCurveTo(x,h+(a==='웃음'?-22:21),x+27,h);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+side*23,h+2);ctx.lineTo(x+side*29,h+5);ctx.stroke()
}}
ctx.textAlign='center';ctx.font='72px sans-serif'
if(asleep){
let h=y-(long?26:27)
ctx.fillStyle='#ffebdf';ctx.beginPath();ctx.ellipse(350,h,25,19,0,0,7);ctx.fill()
ctx.strokeStyle='#954f53';ctx.lineWidth=3;ctx.lineCap='round'
ctx.beginPath();ctx.moveTo(339,h);ctx.quadraticCurveTo(350,h+8,361,h);ctx.stroke()
}

if(a==='eat'){ctx.save();ctx.translate(350,y-27);let scale=1-Math.floor(dt/420)*.31;ctx.scale(scale,scale);ctx.fillText(food,0,22);ctx.restore()}
ctx.restore()

}
setInterval(()=>{if(!document.hidden)frame(performance.now())},40)
function btn(parent,label,fn,pic){
let el=document.createElement('button')
if(pic){let item=document.createElement(pic.startsWith('@')?'img':'b');if(item.tagName==='IMG')item.src='assets/'+pic.slice(1)+'.webp';else item.textContent=pic;el.append(item)}
el.append(label);el.onclick=fn;parent.append(el);return el}
function dialog(title){modal.replaceChildren();let h=document.createElement('h3');h.textContent=title;modal.append(h);modal.showModal();return (label,fn,pic)=>btn(modal,label,()=>{modal.close();fn?.()},pic)}
function menu(){let add=dialog('어디로 갈까?');rooms.forEach((s,i)=>add(s,()=>go(i),'@r'+i));add('닫기')}
$('#map').onclick=menu;$('#prev').onclick=()=>go((r+7)%8);$('#next').onclick=()=>go((r+1)%8)
$('#friend').onclick=()=>{
let add=dialog(f.name+'의 하루');['배부름','청결','행복','에너지','친밀도'].forEach((s,i)=>modal.append(s+' '+f.stats[i]+' '))
modal.append(document.createElement('hr'))
state.friends.forEach((v,i)=>add(v.name,()=>{state.id=i;go(0)},'@h'+i))
add('이름 변경',()=>{let v=prompt('새 이름',f.name)?.trim();if(v){f.name=v.slice(0,6);save()}});add('닫기')}
function download(url,name){let a=document.createElement('a');a.href=url;a.download=name;a.click()}
$('#config').onclick=()=>{
let add=dialog('지안이의 마법 친구')
for(let [k,l] of [['sound','효과음'],['music','음악']])add(l+(state[k]?' 끄기':' 켜기'),()=>{if(k==='music')return toggleMusic();state[k]=!state[k];save();tone()})
add('백업 저장',()=>download(URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'})),'jian.json'))
add('불러오기',()=>$('input').click());add('닫기')}
$('input').onchange=async e=>{try{let v=JSON.parse(await e.target.files[0].text())
if(v.version!==1||!rooms[v.room]||!Array.isArray(v.owned)||!v.friends[v.id]||v.friends.length!==6||!v.friends.every(x=>typeof x.name==='string'&&x.stats.length===5&&outfits[x.dress]&&x.hair>=0&&x.hair<=6&&x.shoe>=0&&x.shoe<=7))throw Error()
if(confirm('현재 기록을 바꿀까요?')){state=v;go(v.room)}}catch{say('백업 파일을 확인해 줘!')}e.target.value=''}
function photo(){
let pic=document.createElement('canvas');pic.width=800;pic.height=1000;let p=pic.getContext('2d');p.drawImage(art.bg,0,0,800,1000);p.drawImage(canvas,50,40);download(pic.toDataURL(),'friend.png')}
function markOutfit(){
  Array.from(bar.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===f.dress+1)))
}
function equip(k,v){
f[k]=v;if(k==='dress')markOutfit();save();dress();pop('✨');say('나한테 잘 어울려?');tone()}
function eat(i){food=foods[i];f.stats[0]=Math.min(100,f.stats[0]+12);play('eat',state.id===i?'제일 좋아하는 간식이야!':'냠냠, 맛있어!',food,state.id===i?3:1)}
function wash(){f.stats[1]=Math.min(100,f.stats[1]+6);play('씻기',['뽀득뽀득!','머리에 거품이 뽀글!','시원해!','보송보송!','치카치카!','찰랑찰랑!'][tool],['🫧','🫧','💦','✨','🫧','🌬️'][tool])}
const star=$('#target')
star.onclick=()=>{if(++hits===5){star.hidden=true;play('점프','별 다섯 개를 찾았어!','⭐',5)}else{tone(440+hits*80);star.style.left=Math.random()*72+8+'%';star.style.top=Math.random()*60+18+'%';say(hits+' / 5')}}
const bedImage=load('bed').then(im=>area.style.setProperty('--bed','url('+im.src+')'))
function bedding(){
area.classList.toggle('rest',asleep||blanket)
area.classList.toggle('covered',blanket)
if(r===5){
bar.children[2].lastChild.textContent=blanket?'이불 걷기':'이불'
bar.children[3].lastChild.textContent=asleep?'일어나기':'잠자기'
}
}
function go(i){
r=state.room=i;f=state.friends[state.id];action='';asleep=dark=blanket=pyjama=false;star.hidden=true
soundtrack()
area.classList.remove("rest","covered")
area.style.backgroundImage='url(assets/r'+r+'.webp)';area.style.filter='';$('#map').textContent=icons[i]+' '+rooms[i]+' ▴'
save();dress();say(['같이 놀자!','입으로 간식을 옮겨 줘!','도구를 고르고 문질러 줘!','모두 무료야! 옷을 골라 봐!','머리를 꾸며 줘!','잘 시간이야~','별을 찾아볼까?','오늘의 주인공은 나!'][i])
bar.replaceChildren();bar.scrollLeft=0
let add=(pic,label,fn)=>btn(bar,label,fn,pic)
if(!i||i===7){
add("@i0",'하트',()=>play('웃음','사랑해!'));add("@i1",'춤추기',()=>play('춤','랄랄라~','🎵'));add("@i2",'인사',()=>play('인사','안녕!','👋'));add("@i3",'사진',photo)}
if(i===1)foods.forEach((s,j)=>{let el=add(s,['딸기','블루베리','초콜릿','레몬','포도','체리','사과','케이크','샌드위치','피자','주먹밥','우유','주스','바나나','수박','빵','당근','쿠키','도넛','아이스크림'][j],()=>eat(j));el.dataset.food=j})
if(i===2)['🧼','🧴','🚿','🧺','🪥','💨'].forEach((s,j)=>add(s,['비누','샴푸','샤워','수건','양치','드라이'][j],()=>{tool=j;wash()}))
if(i===3){
add('👟','신발',()=>{let pick=dialog('신발장');'구두 운동화 황금빛 샌들 장화 발레 토끼 부츠'.split(' ').forEach((l,j)=>pick(l,()=>equip('shoe',j),'@s'+j));pick('닫기')})
outfits.forEach((l,j)=>add('@d'+j,l,()=>equip('dress',j)))
markOutfit()}
if(i===4){
add('🎨','색깔',()=>equip('color',(f.color+45)%360));add('@pin4','장식',chooseOrnaments)
;[6,0,1,2,3,4,5].forEach(j=>add('@h'+(j%6),['양갈래','생머리','단발','묶음','웨이브','땋기','긴 꼬리'][j],()=>equip('hair',j)))}
if(i===5){
add('👚','잠옷',()=>{pyjama=!pyjama;dress()});add('💡','조명',()=>area.style.filter=(dark=!dark)?'brightness(.52)':'');add('🛏️','이불',()=>{
blanket=!blanket
bedding()
say(blanket?'포근해~':asleep?'새근새근…':'이불을 걷었어!')
})
add('🌙','잠자기',()=>{
asleep=!asleep; soundtrack()
blanket=asleep
if(asleep){f.stats[3]=100;play('잠','잘 자~','💤')}
else{dark=false;area.style.filter='';say('잘 잤어!')}
bedding()
})}
if(i===6){add('⭐','별 찾기',()=>{hits=0;star.hidden=false;star.style.left='24%';star.style.top='32%';say('별을 다섯 번 눌러 봐!')});add('🐾','점프',()=>play('점프','폴짝!'));add("@i3",'사진',photo)}
}
canvas.onclick=()=>{if(!asleep)r===2?wash():play('웃음','간지러워!')}
let last=0
canvas.onpointermove=e=>{if(r===2&&e.buttons&&Date.now()-last>450){last=Date.now();wash()}}
let drag
bar.onpointerdown=e=>{let el=e.target.closest('button');if(!el||[3,4].includes(r)&&e.pointerType==='touch')return;drag={el,x:e.clientX,y:e.clientY,left:bar.scrollLeft};el.setPointerCapture(e.pointerId)}
bar.onpointermove=e=>{if(!drag)return
let dx=e.clientX-drag.x,dy=e.clientY-drag.y
if(r===1&&(drag.feed||dy<-25&&-dy>Math.abs(dx))){drag.feed=true;let g=$('#ghost');g.textContent=foods[drag.el.dataset.food];g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}
else if(Math.abs(dx)>7){drag.scroll=true;bar.scrollLeft=drag.left-dx}}
bar.onpointerup=bar.onpointercancel=e=>{if(!drag)return
if(drag.feed||drag.scroll){drag.el.addEventListener('click',block,{capture:true,once:true});function block(e){e.stopPropagation();e.preventDefault()}let source=drag.el;setTimeout(()=>source.removeEventListener('click',block,true),250)}
if(drag.feed&&e.type==='pointerup'){let b=canvas.getBoundingClientRect();if(Math.abs(e.clientX-b.x-b.width/2)<b.width*.28&&Math.abs(e.clientY-b.y-b.height*.4)<b.height*.22)eat(+drag.el.dataset.food)}
$('#ghost').textContent='';drag=null}
setInterval(()=>{if(!document.hidden&&!asleep){for(let j of [0,1,3])f.stats[j]=Math.max(10,f.stats[j]-2);save()}},60000)
go(state.room)
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(reg=>{reg.onupdatefound=()=>{let worker=reg.installing;worker.onstatechange=()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller&&confirm('새 버전을 사용할까요?'))worker.postMessage('update')}};navigator.serviceWorker.oncontrollerchange=()=>location.reload()})
