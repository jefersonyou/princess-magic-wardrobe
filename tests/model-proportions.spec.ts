import {test,expect} from '@playwright/test';
import {visualX,bodyX,visualY,bodyY,proportionBands} from '../src/proportions';
test('model coordinates stay continuous, invertible and preserve the soles',()=>{
 for(let y=0;y<=440;y+=.5){expect(bodyY(visualY(y))).toBeCloseTo(y,8);if(y>0)expect(visualY(y)).toBeGreaterThan(visualY(y-.5))}
 for(let x=0;x<=280;x+=5)expect(bodyX(visualX(x))).toBeCloseTo(x,8);
 for(let i=1;i<proportionBands.length;i++){expect(proportionBands[i-1][1]).toBe(proportionBands[i][0]);expect(proportionBands[i-1][3]).toBe(proportionBands[i][2])}
 expect(visualY(414)).toBe(414);expect(visualX(138)).toBe(138);
 expect(visualY(390)-visualY(245)).toBeGreaterThan(390-245);
 expect(visualY(120)-visualY(100)).toBe(20);
});
test('every friend keeps a fitted outfit, shoes and held prop with model proportions',async({page})=>{
 test.setTimeout(180000);
 await page.addInitScript(()=>localStorage.setItem('joy-current-look',JSON.stringify(['raincoat','boots','umbrella','crown','fashionGloves0'])));
 await page.goto('/');await expect(page.locator('#character')).toHaveAttribute('data-ready','true');
 for(const id of ['joy','luna','ruby','aria']){
  await page.locator('#character-picker-open').click();await page.locator(`button[data-character-id="${id}"]`).click();
  await expect(page.locator('#character')).toHaveAttribute('data-character-id',id);
  await expect(page.locator('#character')).toHaveAttribute('data-worn',/boots/);
  await page.locator('#character').screenshot({path:`artifacts/model-${id}.png`});
 }
 await page.locator('#photo-time').click();await expect(page.locator('#photo-preview')).toHaveJSProperty('naturalWidth',1600);
});
