const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
try{
const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:820}})
p.setDefaultTimeout(4500)
p.on('pageerror',console.log)
await p.addInitScript(()=>{const A=Audio;window.Audio=class extends A{constructor(){super();window.song=this}}})
await p.goto(process.env.GAME_URL)
const state=()=>p.evaluate(()=>JSON.parse(localStorage['jian-v1']))
const song=async i=>{await p.waitForFunction(i=>song.src.endsWith('theme'+i+'.mp3')&&!song.paused&&song.currentTime>.05,i);console.log('Playing',i)}
await p.tap('canvas');await song(0)
for(let i=1;i<=7;i++){
 await p.tap('#next');await song(i)
 if(i===3){
 for(let j=0;j<40;j++){
 await p.locator('section button').nth(j+1).tap()
 assert.equal((await state()).friends[0].dress,j)
 }
 for(let j=0;j<8;j++){
 await p.locator('section button').first().tap()
 await p.locator('dialog button').nth(j).tap()
 assert.equal((await state()).friends[0].shoe,j)
 }
 assert.equal((await state()).stars,1)
 console.log('wardrobe pass')
 }
 if(i===5){await p.getByText('잠자기').tap();await song(8);await p.getByText('일어나기').tap();await song(5)}
}
await p.tap('#bgm');assert(await p.evaluate(()=>song.paused))
await p.reload();assert.equal((await state()).music,false)
await p.tap('#bgm');await song(7)
console.log('PASS')
}finally{await b.close()}
})()
