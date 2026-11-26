import {test,expect} from '@playwright/test';
test('opening expedition from runway returns to wardrobe; leaving stops expedition input lock',async({page})=>{
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#expedition-open').click();await page.getByRole('button',{name:'겨울 궁전',exact:true}).click();
 await page.getByRole('button',{name:'눈꽃을 찾기',exact:true}).click();
 await page.locator('[data-location="runway"]').click();await expect(page.locator('#expedition-panel')).toBeHidden();
 await page.locator('[data-location="room"]').click();
 await expect(page.locator('[data-item="crown"]')).toBeEnabled();
 await page.locator('#expedition-open').click();await page.getByRole('button',{name:'겨울 궁전',exact:true}).click();
 await expect(page.locator('body')).toHaveAttribute('data-location','room');await expect(page.locator('#expedition-panel')).toBeVisible();
});
