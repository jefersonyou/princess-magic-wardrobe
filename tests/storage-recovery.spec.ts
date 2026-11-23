import {test,expect} from '@playwright/test';
test('corrupt current outfit recovers its previous saved copy',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('joy-current-look','broken-json');localStorage.setItem('joy-current-look:backup',JSON.stringify(['crown']))});
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 await expect(page.locator('#character')).toHaveAttribute('data-worn','crown');
});
test('saving a new look keeps previous explicit look as backup',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('princess-look-v3',JSON.stringify(['crown'])));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');await page.locator('#save-look').click();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('princess-look-v3:backup')!))).toEqual(['crown']);
});
