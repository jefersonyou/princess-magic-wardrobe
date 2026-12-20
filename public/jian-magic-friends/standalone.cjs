const fs=require('fs'),assets={}
for(let file of fs.readdirSync('assets'))assets[file.split('.')[0]]='data:image/'+file.split('.')[1]+';base64,'+fs.readFileSync('assets/'+file).toString('base64')
for(let i=0;i<9;i++)assets['theme'+i]=assets['theme'+i].replace('image/mp3','audio/mpeg')
let js=fs.readFileSync('game.js','utf8').replace("'assets/theme'+id+'.mp3'","images['theme'+id]").split("if('serviceWorker'")[0].replace("'assets/'+id+'.webp'","images[id]").replace("'assets/'+pic.slice(1)+'.webp'","images[pic.slice(1)]").replace("'url(assets/r'+r+'.webp)'","'url('+images['r'+r]+')'")
fs.writeFileSync('../Jian.html',fs.readFileSync('index.html','utf8').replace(/<link [^>]*>/g,'').replace('<script type=module src=game.js?v=014>',()=>'<script type=module>const images='+JSON.stringify(assets)+';'+js))
