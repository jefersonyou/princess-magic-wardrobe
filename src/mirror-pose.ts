import {visualX,visualY,silhouetteWidth} from './proportions';
import type {Wrist} from './glove-fit';
export type MirrorRig={wrists:readonly[Wrist,Wrist];held:boolean};
/** Bend only the free forearm: keep the shoulder and neckline attached to the torso. */
export function makeWave(source:HTMLCanvasElement,rig:MirrorRig){
 const frame=document.createElement('canvas'),arm=document.createElement('canvas'),torso=document.createElement('canvas'),mask=document.createElement('canvas');
 for(const c of [frame,arm,torso,mask]){c.width=560;c.height=880}
 const wrist=rig.wrists[0],ex=visualX((112+wrist.x)/2),ey=visualY((137+wrist.y)/2);
 const mc=mask.getContext('2d')!;mc.scale(2,2);mc.lineCap='round';mc.lineJoin='round';mc.strokeStyle='white';mc.lineWidth=27*silhouetteWidth;
 mc.beginPath();mc.moveTo(ex,ey);mc.lineTo(visualX(wrist.x),visualY(wrist.y));mc.lineTo(visualX(wrist.x+wrist.dx*wrist.length),visualY(wrist.y+wrist.dy*wrist.length));mc.stroke();
 const ac=arm.getContext('2d')!,tc=torso.getContext('2d')!;
 ac.drawImage(source,0,0,560,880);ac.globalCompositeOperation='destination-in';ac.drawImage(mask,0,0);
 tc.drawImage(source,0,0,560,880);tc.globalCompositeOperation='destination-out';tc.drawImage(mask,0,0);tc.globalCompositeOperation='source-over';
 // Retain the original elbow cap to join the stationary upper arm to the bent forearm.
 tc.save();tc.beginPath();tc.arc(ex*2,ey*2,28*silhouetteWidth,0,Math.PI*2);tc.clip();tc.drawImage(source,0,0,560,880);tc.restore();
 return(t:number)=>{const ctx=frame.getContext('2d')!;ctx.clearRect(0,0,560,880);ctx.drawImage(torso,0,0);ctx.save();ctx.translate(ex*2,ey*2);ctx.rotate(2.15+Math.sin(t*5)*.1);ctx.translate(-ex*2,-ey*2);ctx.drawImage(arm,0,0);ctx.restore();return frame};
}
