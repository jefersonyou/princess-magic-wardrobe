import {garments} from './phase0/rig';
type Node={sceneId:string;dialogue:string;english:string;choices?:{label:string;nextSceneId:string}[];requiredItems:string[];nextSceneId?:string;rewards?:{stars:number;gems:number}};
type Region={storyId:string;name:string;nodes:Node[]};
const definitions=[
 ['winter','겨울 궁전','얼음 요정','눈꽃을 찾기','여왕을 만나기','winterCoat','collectionShoes4','The palace is cold. Put on your warm clothes.'],
 ['ocean','바닷속 왕국','진주 인어','산호 길로 가기','조개 친구 돕기','collectionDress9','collectionShoes5','Let us find the pearl. Put on your sea shoes.'],
 ['forest','마법의 숲','숲속 요정','보석의 빛 따라가기','발자국 따라가기','picnic','boots','Walk through the forest. Put on your boots.'],
 ['cloud','구름 왕국','구름 새','햇빛 길 선택','바람 길 선택','collectionDress7','fairyWings','Look at the sky. Let us visit the cloud garden.'],
 ['moon','달빛 성','달의 공주','무도회 준비','별빛 친구 맞이','starlight','crown','The moon is bright. Dress for the royal ball.'],
 ['unicorn','유니콘 계곡','아기 유니콘','무지개 꽃 찾기','다리 보석 찾기','collectionDress11','bow','Help the unicorn. Let us repair the rainbow bridge.']
];
export const regions:Region[]=definitions.map(([storyId,name,friend,a,b,itemA,itemB,english])=>({storyId,name,nodes:[
 {sceneId:'start',dialogue:`${friend}가 도움을 기다려요. 어떤 길로 갈까요?`,english:'Which way shall we go?',requiredItems:[],choices:[{label:a,nextSceneId:'path-a'},{label:b,nextSceneId:'path-b'}]},
 ...['a','b'].map((route,i):Node=>({sceneId:'path-'+route,dialogue:`${i===0?a:b}를 선택했어요. ${garments[i===0?itemA:itemB].name}을 입고 준비해요.`,english:english+' Put on the '+garments[i===0?itemA:itemB].english.toLowerCase()+'.',requiredItems:[i===0?itemA:itemB],nextSceneId:'together'})),
 {sceneId:'together',dialogue:`${friend}와 만났어요! ${garments[itemA].name}와 ${garments[itemB].name}으로 마지막 준비를 해요.`,english:'We can help together!',requiredItems:[itemA,itemB],nextSceneId:'finish'},
 {sceneId:'finish',dialogue:`${name}에 마법이 돌아왔어요. 친구와 함께 해냈어요!`,english:'You did it! Thank you for helping.',requiredItems:[],rewards:{stars:10,gems:3}}
]}));
