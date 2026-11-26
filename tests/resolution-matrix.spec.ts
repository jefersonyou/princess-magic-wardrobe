import {test,expect} from '@playwright/test';
test('all requested screen sizes and rotations keep canvas and wardrobe reachable',async({page})=>{
 test.setTimeout(120000);await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 for(const [w,h]of [[375,667],[390,844],[430,932],[768,1024],[820,1180],[1024,1366],[1280,800],[1920,1080]])for(const [width,height]of [[w,h],[h,w]]){
 await page.setViewportSize({width,height});await expect.poll(()=>page.evaluate(()=>{const c=document.querySelector('#character canvas')!.getBoundingClientRect(),host=document.querySelector('#character')!.getBoundingClientRect(),list=document.querySelector('#items')!.getBoundingClientRect();return c.top>=host.top-1&&c.bottom<=host.bottom+1&&c.left>=host.left-1&&c.right<=host.right+1&&list.height>60&&list.bottom<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1})).toBe(true);
 }
});
