import type Phaser from 'phaser';
import {bodyCenterX} from './anatomy';
// Shared model silhouette: a modestly smaller head, natural neck, higher waist,
// longer legs, and unchanged foot height. Every equipped layer uses this map.
export const proportionBands=[[0,100,0,88],[100,120,88,108],[120,245,108,220],[245,390,220,390],[390,440,390,440]] as const;
export const silhouetteWidth=.94;
export function visualX(x:number){return bodyCenterX+(x-bodyCenterX)*silhouetteWidth}
export function bodyX(x:number){return bodyCenterX+(x-bodyCenterX)/silhouetteWidth}
export function visualY(y:number){for(const [a,b,c,d]of proportionBands)if(y<=b)return c+(y-a)*(d-c)/(b-a);return y}
export function bodyY(y:number){for(const [a,b,c,d]of proportionBands)if(y<=d)return a+(y-c)*(b-a)/(d-c);return y}
export function setupProportions(game:Phaser.Game){const buffer=document.createElement('canvas');game.events.on('postrender',()=>{const source=game.canvas;if(buffer.width!==source.width||buffer.height!==source.height){buffer.width=source.width;buffer.height=source.height}const copy=buffer.getContext('2d')!,ctx=source.getContext('2d')!;copy.clearRect(0,0,buffer.width,buffer.height);copy.drawImage(source,0,0);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,source.width,source.height);const scale=source.height/440;for(const [a,b,c,d]of proportionBands)ctx.drawImage(buffer,0,a*scale,source.width,(b-a)*scale,visualX(0)*scale,c*scale,source.width*silhouetteWidth,(d-c)*scale);ctx.restore()})}
// Undo the display map before moving the canonical joints for the runway.
export function canonicalFrame(source:HTMLCanvasElement){const c=document.createElement('canvas');c.width=source.width;c.height=source.height;const ctx=c.getContext('2d')!,scale=c.height/440;for(const [a,b,d,e]of proportionBands)ctx.drawImage(source,visualX(0)*scale,d*scale,c.width*silhouetteWidth,(e-d)*scale,0,a*scale,c.width,(b-a)*scale);return c}
