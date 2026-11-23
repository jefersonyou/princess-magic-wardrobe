/** Preserve the last readable value before replacing a save. */
export function writeSave(key:string,value:string):boolean{
 try{
  const previous=localStorage.getItem(key);
  if(previous!==null&&previous!==value){let valid=false;try{JSON.parse(previous);valid=true}catch{}if(valid)localStorage.setItem(key+':backup',previous)}
  localStorage.setItem(key,value);
  if(localStorage.getItem(key)!==value)throw new Error('Save verification failed');
  return true;
 }catch{
  window.dispatchEvent(new CustomEvent('joy-save-error',{detail:{key}}));return false;
 }
}
export function readJSON(key:string):unknown{
 for(const suffix of ['',':backup']){
  try{const raw=localStorage.getItem(key+suffix);if(raw!==null)return JSON.parse(raw)}catch{}
 }
 return null;
}
