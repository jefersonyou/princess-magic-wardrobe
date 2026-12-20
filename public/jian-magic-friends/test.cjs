const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
let browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
try{
let p=await browser.newPage({viewport:{width:390,height:844}}),errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(4000)
await p.goto('http://localhost:8181/jian-magic-friends/')
await p.waitForTimeout(500)
await p.screenshot({path:'/tmp/game.png'})
const click=s=>p.locator(s).first().click(),next=()=>click('#next'),data=()=>p.evaluate(()=>JSON.parse(localStorage['jian-v1']))
await next();await click('section button');assert.equal((await data()).stars,3)
await p.locator('section button').first().dragTo(p.locator('canvas'));assert.equal((await data()).stars,6)
await next();await click('section button');assert.equal((await data()).friends[0].stats[1],78)
await p.mouse.move(190,350);await p.mouse.down();await p.mouse.move(220,380);await p.mouse.up();assert((await data()).friends[0].stats[1]>78)
await next();await click('section button:nth-child(5)');await click('section button');await click('dialog button:nth-of-type(2)')
await click('#friend');await click('dialog button:nth-of-type(2)')
await p.waitForTimeout(300);await p.screenshot({path:'/tmp/game2.png'})
await p.reload();assert.equal((await data()).id,1);assert.equal((await data()).friends[0].shoe,1);assert.equal((await data()).friends[0].dress,3)
for(let i=1;i<=8;i++){await next();assert.equal((await data()).room,i%8)}
for(let [width,height] of [[320,568],[844,390],[768,1024],[1024,768],[1366,768]]){await p.setViewportSize({width,height});assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth&&document.querySelector('canvas').clientHeight>130))}
await p.evaluate(async()=>{await navigator.serviceWorker.ready})
await p.context().setOffline(true);await p.reload();await next();assert.equal((await data()).room,1);assert.deepEqual(errors,[]);console.log('PASS')
}finally{await browser.close()}
})()
