import {test,expect} from '@playwright/test';
for(const viewport of [{width:390,height:844},{width:844,height:390}])test(`expansion dialogs can be used and closed at ${viewport.width}x${viewport.height}`,async({page})=>{
 test.setTimeout(150000);await page.setViewportSize(viewport);await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 for(const [open,dialog,close]of [['pets-open','pet-room','pet-close'],['salon-open','salon-dialog','salon-close'],['room-editor-open','room-editor','room-close'],['gift-shop-open','gift-shop','gift-close'],['magic-mirror-open','magic-mirror','mirror-close']]){
  await page.locator('#'+open).click();await expect(page.locator('#'+dialog)).toBeVisible();
  const b=(await page.locator('#'+dialog).boundingBox())!;expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(viewport.width+1);
  await page.locator('#'+close).click();await expect(page.locator('#'+dialog)).not.toBeVisible();
 }
});
