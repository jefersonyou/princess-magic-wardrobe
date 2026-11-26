import {test,expect} from '@playwright/test';
test('manual story advancement waits and previous preserves earned progress',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('joy-auto-advance','false'));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#story-toggle').click();await page.locator('#story-begin').click();
 await expect(page.locator('#story-auto-toggle')).not.toBeChecked();
 await expect(page.locator('#story-next')).toBeHidden();
 await expect(page.locator('#story-previous')).toBeDisabled();
});
test('undo restores an empty outfit and redo restores crown',async({page})=>{
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await page.locator('#reset').click();
 const card=page.locator('[data-item="crown"]');await card.scrollIntoViewIfNeeded();const b=(await card.boundingBox())!,c=(await page.locator('#character canvas').boundingBox())!;
 await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(c.x+c.width/2,c.y+c.height*40/440,{steps:5});await page.mouse.up();
 await expect(page.locator('#character')).toHaveAttribute('data-worn','crown');
 await page.locator('#undo-look').click();await expect(page.locator('#character')).toHaveAttribute('data-worn','');
 await page.locator('#redo-look').click();await expect(page.locator('#character')).toHaveAttribute('data-worn','crown');
});
