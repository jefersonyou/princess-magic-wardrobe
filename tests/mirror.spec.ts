import {test,expect} from '@playwright/test';
test('mirror preserves equipped outfit and exports a photo',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('joy-current-look',JSON.stringify(['dress','crown','shoes'])));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 const before=await page.locator('#character').getAttribute('data-worn');await page.locator('#magic-mirror-open').click();await expect(page.locator('#magic-mirror')).toBeVisible();
 await page.locator('#mirror-effect').selectOption('snow');await page.locator('#mirror-pose').selectOption('bow');
 const download=page.waitForEvent('download');await page.locator('#mirror-photo').click();expect((await download).suggestedFilename()).toBe('joy-magic-mirror.png');
 await page.locator('#mirror-close').click();await expect(page.locator('#magic-mirror')).not.toBeVisible();await expect(page.locator('#character')).toHaveAttribute('data-worn',before!);
});
