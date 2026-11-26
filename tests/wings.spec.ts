import {test,expect} from '@playwright/test';
test('new wings coexist with dresses on every friend',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('joy-current-look',JSON.stringify(['dress','fairyWings','shoes'])));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 for(const id of ['joy','luna','ruby','aria']){
  await page.locator('#character-picker-open').click();await page.locator(`button[data-character-id="${id}"]`).click();
  await expect(page.locator('#character')).toHaveAttribute('data-worn',/dress/);await expect(page.locator('#character')).toHaveAttribute('data-worn',/fairyWings/);
  await page.locator('#character').screenshot({path:`artifacts/wings-${id}.png`});
 }
});
