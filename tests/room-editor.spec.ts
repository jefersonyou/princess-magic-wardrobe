import {test,expect} from '@playwright/test';
import {restoreRoom} from '../src/room-state';
for(const viewport of [{width:390,height:844},{width:1194,height:834}])test(`furniture drag matches visible canvas at ${viewport.width}`,async({page})=>{
 await page.setViewportSize(viewport);await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#room-editor-open').click();await page.locator('#furniture-add').click();
 const c=page.locator('#room-canvas');await c.scrollIntoViewIfNeeded();const b=(await c.boundingBox())!;
 expect(b.width/b.height).toBeCloseTo(10/7,2);
 await page.mouse.move(b.x+b.width*.2,b.y+b.height*.65);await page.mouse.down();
 await page.mouse.move(b.x+b.width*.7,b.y+b.height*.75,{steps:8});await page.mouse.up();
 const item=await page.evaluate(()=>JSON.parse(localStorage.getItem('joy-room-v1')!).items[0]);
 expect(item.x).toBeCloseTo(.7,2);expect(item.y).toBeCloseTo(.75,2);
});
test('room coordinates are validated before restoring',()=>{const r=restoreRoom({items:[{id:'a',kind:'침대',x:5,y:-3,scale:10,rotation:-15},{id:'bad',kind:'침대',x:null}]});expect(r.items).toHaveLength(1);expect(r.items[0]).toMatchObject({x:1,y:0,scale:2,rotation:345})});
test('furniture transforms persist and rooms remain separate',async({page})=>{await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');await page.locator('#room-editor-open').click();await page.locator('#furniture-add').click();await page.locator('#furniture-rotate').click();await page.locator('#furniture-larger').click();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('joy-room-v1')!).items[0].rotation)).toBe(15);await page.locator('#room-space').selectOption('pets');await page.locator('#furniture-kind').selectOption({label:'의자'});await page.locator('#furniture-add').click();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('joy-room-v1:pets')!).items[0].kind)).toBe('의자');await page.locator('#room-close').click();await expect(page.locator('#room-editor')).not.toBeVisible()});
