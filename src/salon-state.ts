import {readJSON,writeSave} from './storage';
export const hairPalette={original:'기본',black:'블랙',brown:'브라운',gold:'골드',pink:'핑크',purple:'퍼플',blue:'블루',silver:'실버',rainbow:'무지개'};
export type HairColor=keyof typeof hairPalette;
const saved=readJSON('joy-salon-v1') as {color?:string;blush?:string;lip?:string;eye?:string;sparkle?:boolean;mark?:boolean}|null;
export const salon={eye:saved?.eye==='lilac'?'lilac':'',sparkle:saved?.sparkle===true,mark:saved?.mark===true,color:(saved?.color&&saved.color in hairPalette?saved.color:'original') as HairColor,blush:typeof saved?.blush==='string'?saved.blush:'',lip:typeof saved?.lip==='string'?saved.lip:''};
export function saveSalon(){return writeSave('joy-salon-v1',JSON.stringify({version:1,...salon}))}

export function saveSalonLook(){writeSave('princess-look-style-v1',JSON.stringify(salon))}
export function restoreSalonLook(){const s=readJSON('princess-look-style-v1') as typeof salon|null;if(s&&s.color in hairPalette){Object.assign(salon,{color:s.color,blush:s.blush==='pink'||s.blush==='peach'?s.blush:'',lip:s.lip==='pink'||s.lip==='peach'?s.lip:'',eye:s.eye==='lilac'?'lilac':'',sparkle:s.sparkle===true,mark:s.mark===true});saveSalon()}}
