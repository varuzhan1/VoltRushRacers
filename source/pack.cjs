process.chdir(__dirname);
require('fs').mkdirSync('dist',{recursive:true});
const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
const script=f=>'<script>'+read(f).replaceAll('</script>','<\\/script>')+'</script>';
let html=read('www/index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('www/style.css')+'\n'+read('web/theme.css')+read('web/finish.css')+'</style>').replace('</main>','<div id="desc"></div></main>').replace('<div id="left">','<button id="power" data-key="e">E</button><div id="left">').replace('<section hidden id="panel">','<section hidden id="sheet"><div><h2 id="choose"></h2><button id="close">ЗАКРЫТЬ ×</button></div><div id="grid"></div></section><section hidden id="panel">').replace('<script src="three.min.js"></script><script src="game.js"></script>',()=>script('www/three.min.js')+script('web/league.js')+'<!-- '+read('www/THREE-LICENSE.txt')+' -->');
fs.writeFileSync('dist/VoltRush.html',html);


