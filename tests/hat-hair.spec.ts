import {test,expect} from '@playwright/test';
test('explorer hat and high buns preserve equipped IDs and render together',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('joy-current-look',JSON.stringify(['hairTwinBuns','explorerHat']));localStorage.setItem('joy-story-v2',JSON.stringify({stage:0,step:0,cleared:[],unlocked:['explorerHat']}))});
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');await expect(page.locator('#character')).toHaveAttribute('data-worn',/hairTwinBuns/);await expect(page.locator('#character')).toHaveAttribute('data-worn',/explorerHat/);await page.locator('#character').screenshot({path:'artifacts/hat-hair-corrected.png'});
});
