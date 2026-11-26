import {bodyCenterX,feet} from './anatomy';
import {canonicalFrame,visualY} from './proportions';
import type {Wrist} from './glove-fit';
import Phaser from 'phaser';
export const showDuration=9.2;
export type WalkPose={wrists:readonly[Wrist,Wrist];held:boolean;pants:boolean;outfit:boolean};
const make=()=>{const c=document.createElement('canvas');c.width=840;c.height=1320;return c};
export class WalkRig {
 private original=make();private torso=make();private frame=make();private arms=[make(),make()];
 private image:Phaser.GameObjects.Image;private texture:Phaser.Textures.CanvasTexture;private elapsed=0;private phase='';private pose!:WalkPose;active=false;
 constructor(private scene:Phaser.Scene,private finish:()=>void,private getPose:()=>WalkPose){this.texture=scene.textures.addCanvas('walking-frame',this.frame)!;this.image=scene.add.image(0,0,'walking-frame').setOrigin(0).setDisplaySize(280,440).setDepth(200).setVisible(false)}
 private announce(phase:string){if(phase===this.phase)return;this.phase=phase;const host=document.querySelector<HTMLElement>('#character')!;host.dataset.showPhase=phase;window.dispatchEvent(new CustomEvent('joy-show-phase',{detail:phase}))}
 start(source:HTMLCanvasElement){
  this.pose=this.getPose();const ctx=this.original.getContext('2d')!;ctx.clearRect(0,0,840,1320);ctx.drawImage(canonicalFrame(source),0,0,840,1320);
  const tc=this.torso.getContext('2d')!;tc.clearRect(0,0,840,1320);tc.drawImage(this.original,0,0);tc.save();tc.scale(3,3);tc.globalCompositeOperation='destination-out';tc.fillRect(90,this.pose.pants?244:this.pose.outfit?316:286,105,196);tc.restore();
  for(const side of [0,1])this.prepareArm(side);
  this.elapsed=0;this.phase='';this.active=true;this.image.setVisible(true);this.announce('approach');this.draw(0);
 }
 private prepareArm(side:number){
  const arm=this.arms[side],ac=arm.getContext('2d')!;ac.clearRect(0,0,840,1320);if(side===1&&this.pose.held)return;
  const wrist=this.pose.wrists[side],shoulder=side?164:112,elbow={x:(shoulder+wrist.x)/2,y:(138+wrist.y)/2},end={x:wrist.x+wrist.dx*wrist.length,y:wrist.y+wrist.dy*wrist.length};
  const mask=make(),mc=mask.getContext('2d')!;mc.scale(3,3);mc.lineCap='round';mc.lineJoin='round';mc.strokeStyle='#fff';mc.beginPath();mc.lineWidth=35;mc.moveTo(shoulder,137);mc.lineTo(elbow.x,elbow.y);mc.stroke();mc.beginPath();mc.lineWidth=27;mc.moveTo(elbow.x,elbow.y);mc.lineTo(wrist.x,wrist.y);mc.lineTo(end.x,end.y);mc.stroke();
  ac.drawImage(this.original,0,0);ac.globalCompositeOperation='destination-in';ac.drawImage(mask,0,0);ac.globalCompositeOperation='source-over';
  const tc=this.torso.getContext('2d')!;tc.save();tc.globalCompositeOperation='destination-out';tc.drawImage(mask,0,0);tc.restore();
  // Keep the inner shoulder seam in front of the rotating sleeve.
  tc.save();tc.scale(3,3);tc.beginPath();tc.rect(side?145:107,115,25,40);tc.clip();tc.drawImage(this.original,0,0,280,440);tc.restore();
 }
 stop(){if(!this.active)return;this.active=false;this.image.setVisible(false).setPosition(0,0).setDisplaySize(280,440);const host=document.querySelector<HTMLElement>('#character')!;for(const key of ['--walk-shadow-x','--walk-shadow-y','--walk-shadow-scale'])host.style.removeProperty(key);this.announce('finished');this.finish()}
 update(delta:number){if(!this.active)return;this.elapsed+=delta;const t=this.elapsed/1000;if(t>=showDuration){this.stop();return}this.draw(t)}
 private draw(t:number){
  const walking=t<6.3,progress=Math.min(t/6.3,1),amplitude=walking?Math.min(t/.45,1):Math.max(0,1-(t-6.3)/.45),cycle=t*Math.PI*1.9,sway=Math.sin(cycle)*amplitude;
  this.announce(walking?'approach':'pose');const ctx=this.frame.getContext('2d')!;ctx.clearRect(0,0,840,1320);ctx.save();ctx.scale(3,3);ctx.translate(Math.sin(cycle)*.65*amplitude,-Math.abs(sway)*.45);
  const cut=this.pose.pants?244:this.pose.outfit?316:286,knee=this.pose.pants?324:355,step=(side:number)=>Math.sin(cycle+(side?Math.PI:0))*amplitude;
  const drawLeg=(side:number)=>{const stride=step(side),hip=feet[side],inward=(side?1:-1)*.074*amplitude;ctx.save();ctx.translate(hip,244);ctx.rotate(inward+stride*.024);ctx.translate(-hip,-244);
   ctx.save();ctx.beginPath();ctx.rect(side?138:90,cut,side?52:48,knee-cut+2);ctx.clip();ctx.drawImage(this.original,0,0,280,440);ctx.restore();
   ctx.translate(hip,knee);ctx.rotate(Math.max(0,-stride)*(side?-.065:.065));ctx.translate(-hip,-knee);ctx.translate(0,-Math.max(0,-stride)*6);ctx.save();ctx.beginPath();ctx.rect(side?138:88,knee-1,side?56:51,440-knee+1);ctx.clip();ctx.drawImage(this.original,0,0,280,440);ctx.restore();ctx.restore()};
  const drawArm=(side:number)=>{if(side===1&&this.pose.held)return;const shoulder=side?164:112,rest=(side?1:-1)*.34*amplitude,swing=Math.sin(cycle+(side?0:Math.PI))*.085*amplitude;ctx.save();ctx.translate(shoulder,137);ctx.rotate(rest+swing);ctx.translate(-shoulder,-137);ctx.drawImage(this.arms[side],0,0,280,440);ctx.restore()};
  const front=step(0)>0?0:1;drawLeg(1-front);drawLeg(front);drawArm(front);
  ctx.save();ctx.translate(bodyCenterX,176);ctx.rotate(Math.sin(cycle)*.005*amplitude);ctx.translate(-bodyCenterX,-176);ctx.drawImage(this.torso,0,0,280,440);ctx.restore();drawArm(1-front);
  // A calm finish pose keeps the selected outfit readable for photo time.
  ctx.restore();this.texture.refresh();const host=document.querySelector<HTMLElement>('#character')!,foot=Number(host.dataset.canonicalFoot||414),scale=.63+.37*progress,targetFoot=foot-118*(1-progress);
  const poseTurn=walking?0:Math.sin(Math.min(1,(t-6.3)/2.9)*Math.PI*2)*.012;
  this.image.setDisplaySize(280*scale,440*scale).setPosition(bodyCenterX*(1-scale),targetFoot-foot*scale).setAngle(poseTurn*180/Math.PI);
  const rect=this.scene.game.canvas.getBoundingClientRect(),unit=rect.height/440;host.style.setProperty('--walk-shadow-y',(visualY(targetFoot)-visualY(foot))*unit+'px');host.style.setProperty('--walk-shadow-scale',String(scale));host.dataset.walkPhase=sway.toFixed(3);host.dataset.walkProgress=progress.toFixed(3);
 }
}
