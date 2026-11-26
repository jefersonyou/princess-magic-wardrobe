import {test,expect} from '@playwright/test';
import {judgeLook,showThemes} from '../src/show-judging';
import {claimReward,restoreWallet} from '../src/rewards';
test('same outfit receives same score and all themes have full-score outfits',()=>{for(const t of showThemes){expect(judgeLook(t.preferred,t.id).stars).toBe(5);expect(judgeLook([...t.preferred,...t.preferred],t.id)).toEqual(judgeLook(t.preferred,t.id));expect(judgeLook([],t.id).stars).toBe(1)}});
test('reward ledger prevents repeat grants after restore',()=>{const first=claimReward(restoreWallet(null),'show:royal',15,1);const restored=restoreWallet(JSON.parse(JSON.stringify(first)));expect(claimReward(restored,'show:royal',15,1)).toEqual(first);expect(claimReward(restored,'bad',-1,0)).toEqual(first)});
