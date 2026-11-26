export type Furniture={id:string;kind:string;x:number;y:number;scale:number;rotation:number};
export type Room={version:1;theme:string;floor:string;items:Furniture[]};
export const furnitureKinds=['침대','커튼','화장대','거울','의자','러그','인형','조명','꽃병','장식장'] as const;
export function restoreRoom(raw:unknown):Room{
 const r=raw as Partial<Room>|null,seen=new Set<string>();
 const items=Array.isArray(r?.items)?r.items.filter(i=>{
  if(!i||typeof i.id!=='string'||!i.id||seen.has(i.id)||!furnitureKinds.includes(i.kind as typeof furnitureKinds[number])||![i.x,i.y,i.scale,i.rotation].every(Number.isFinite))return false;
  seen.add(i.id);return true;
 }).slice(0,30).map(i=>({...i,x:Math.max(0,Math.min(1,i.x)),y:Math.max(0,Math.min(1,i.y)),scale:Math.max(.3,Math.min(2,i.scale)),rotation:((i.rotation%360)+360)%360})):[];
 return {version:1,floor:['wood','marble','lavender'].includes(r?.floor||'')?r!.floor!:'wood',theme:['pink','lilac','moonlight'].includes(r?.theme||'')?r!.theme!:'pink',items};
}
