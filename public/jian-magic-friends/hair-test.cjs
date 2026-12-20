const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
try{
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
p.setDefaultTimeout(4000)
let errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(process.env.GAME_URL)
const state=()=>p.evaluate(()=>JSON.parse(localStorage['jian-v1']).friends[0])
await p.tap('#map');await p.getByText('드레스룸').tap();await p.getByText('산타',{exact:true}).tap()
await p.tap('#map');await p.getByText('미용실').tap()
async function choose(i){await p.getByText('장식',{exact:true}).tap();await p.locator('.jewels button').nth(i).tap()}
for(let i=0;i<2;i++){
await choose(12+i);await choose(14+i);await p.waitForTimeout(1100)
assert.equal((await state()).band,12+i);assert.equal((await state()).clip,14+i)
await p.screenshot({path:"/tmp/santa"+i+".png"})
}
for(let j=0;j<8;j++){
await p.locator('section button').nth(2+j%7).tap()
await choose(j);await choose(8+j%4)
assert.equal((await state()).band,j)
assert.equal((await state()).clip,8+j%4)
await p.waitForTimeout(1050)
await p.screenshot({path:'/tmp/hair'+j+'.png',clip:{x:39,y:115,width:312,height:240}})
}
await p.reload()
assert.equal((await state()).band,7)
await p.getByText('장식',{exact:true}).tap();await p.getByText('핀 반대쪽').tap()
assert((await state()).leftPin)
await p.getByText('장식',{exact:true}).tap();await p.getByText('모두 빼기').tap()
assert.equal((await state()).clip,null)
assert.equal((await state()).band,null)
assert.deepEqual(errors,[])
console.log('PASS')
}finally{await b.close()}
})()
