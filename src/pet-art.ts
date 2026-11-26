import {garments,atlases} from './phase0/rig';
const accessoryImages=new Map<string,HTMLImageElement>();
function accessory(ctx:CanvasRenderingContext2D,id:string,x:number,y:number,w:number,h:number){const g=garments[id];let image=accessoryImages.get(g.atlas);if(!image){image=new Image();image.onload=()=>window.dispatchEvent(new Event('joy-pet-art-ready'));image.src=atlases[g.atlas].url;accessoryImages.set(g.atlas,image)}if(image.naturalWidth)ctx.drawImage(image,...g.frame,x,y,w,h)}
export type PetView={species:string;name:string;accessory:string;companion:boolean};
let atlas:HTMLImageElement|undefined;
export function drawPet(ctx:CanvasRenderingContext2D,pet:PetView,x:number,y:number,size:number){atlas??=new Image();if(!atlas.src){atlas.onload=()=>window.dispatchEvent(new Event('joy-pet-art-ready'));atlas.src=new URL('../public/art/magic-pets.png',import.meta.url).href}if(!atlas.naturalWidth)return;const index=['unicorn','dragon','cat','rabbit','fox','bird'].indexOf(pet.species);ctx.save();ctx.translate(x,y);ctx.drawImage(atlas,(index%3)*atlas.width/3+(index===4?20:0),Math.floor(index/3)*atlas.height/2,atlas.width/3-(index===4?20:0),atlas.height/2,0,0,size,size);ctx.scale(size/260,size/260);ctx.fillStyle='#f1c65f';ctx.strokeStyle='#b98435';ctx.lineWidth=2;
 const headX=[135,160,155,145,150,140][index],headY=[35,28,30,45,38,42][index];
 if(pet.accessory==='왕관')accessory(ctx,'crown',headX-25,headY-18,50,30);
 if(pet.accessory==='작은 모자')accessory(ctx,'explorerHat',headX-35,headY-20,70,42);
 if(pet.accessory==='목걸이')accessory(ctx,'pendant',headX-28,headY+100,56,35);
 if(pet.accessory==='리본')accessory(ctx,'bow',headX-23,headY-5,46,30);
 if(pet.accessory.includes('날개'))accessory(ctx,'fairyWings',headX-70,headY+80,140,130);
 if(pet.accessory==='망토'){ctx.globalAlpha=.65;ctx.fillStyle='#c6a4e8';for(const side of [-1,1]){ctx.beginPath();ctx.ellipse(headX+side*42,headY+130,20,40,side*.45,0,Math.PI*2);ctx.fill();ctx.stroke()}}
 ctx.restore()}
