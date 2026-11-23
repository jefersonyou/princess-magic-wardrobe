import {test,expect} from '@playwright/test';
test('one finger swipes on item artwork scroll without equipping',async({page,context})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 const art=page.locator('.item-art').nth(4);await art.scrollIntoViewIfNeeded();const r=(await art.boundingBox())!;
 const before=await page.locator('#items').evaluate(e=>e.scrollTop);
 const cdp=await context.newCDPSession(page);const x=r.x+r.width/2,y=r.y+r.height/2;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
 for(let i=1;i<=5;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*12}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 expect(await page.locator('#items').evaluate(e=>e.scrollTop)).toBeGreaterThan(before);
 expect(await page.locator('#character').getAttribute('data-worn')).toBeFalsy();
 await expect(page.locator('.ghost')).toHaveCount(0);
});
