import {test,expect,type Page} from '@playwright/test';
async function wear(page:Page,id:string){
 const card=page.locator(`[data-item="${id}"]`);await card.scrollIntoViewIfNeeded();
 const b=(await card.locator('.item-art').boundingBox())!,c=(await page.locator('#character canvas').boundingBox())!;
 await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();
 const [x,y]=(await page.locator('#character').getAttribute('data-drop-anchor'))!.split(',').map(Number);
 await page.mouse.move(c.x+x*c.width/280,c.y+y*c.height/440,{steps:5});await page.mouse.up();
}
test('manual next requires wearing the target and previous removes future items',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('joy-auto-advance','false'));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#story-toggle').click();await page.locator('#story-begin').click();
 await wear(page,'dress');await expect(page.locator('#story-next')).toBeVisible();
 await page.waitForTimeout(1800);await expect(page.locator('#story-panel')).toHaveAttribute('data-step','0');
 await page.locator('#story-next').click();await expect(page.locator('#story-panel')).toHaveAttribute('data-step','1');
 await page.locator('#story-previous').click();await expect(page.locator('#story-panel')).toHaveAttribute('data-step','0');
 await expect(page.locator('#character')).toHaveAttribute('data-worn','');
 await expect(page.locator('#story-next')).toBeHidden();
});
test('leaving story cancels pending automatic advancement',async({page})=>{
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#story-toggle').click();await page.locator('#story-begin').click();
 await wear(page,'dress');await page.locator('#story-toggle').click();
 await page.waitForTimeout(1800);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('joy-story-v2')!).step)).toBe(0);
});
