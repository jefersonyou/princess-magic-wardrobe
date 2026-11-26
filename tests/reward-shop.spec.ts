import {test,expect} from '@playwright/test';
import {purchase} from '../src/reward-shop';
import {restoreWallet} from '../src/rewards';
test('gift purchase spends exact balance once and keeps permanent unlock',()=>{const base={...restoreWallet(null),stars:20,gems:3};const bought=purchase(base,'pet:star-wings')!;expect(bought.stars).toBe(0);expect(bought.unlocked).toContain('pet:star-wings');expect(purchase(bought,'pet:star-wings')).toBeNull();const room=purchase(bought,'room:moonlight')!;expect(room.gems).toBe(0);expect(room.unlocked).toHaveLength(2);expect(purchase(restoreWallet(null),'room:moonlight')).toBeNull()});
