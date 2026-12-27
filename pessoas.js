// PESSOAS ANDANDO ACACIO MODS
setTimeout(function(){
 try{
  if(typeof worker==='undefined')return;
  const cores=[0xff3b30,0x007aff,0x34c759,0xffcc00,0xaf52de,0xff9500,0x00c7be,0xff2d55];
  const pessoas=[];
  // começa onde o jogador inicia o jogo
  let inicioX=0,inicioZ=0;
  try{inicioX=px;inicioZ=pz}catch(e){}
  for(let i=0;i<16;i++){
   const npc=worker.clone(true);
   npc.visible=true;
   const cor=cores[i%cores.length];
   npc.traverse(function(o){
    if(o.isMesh&&o.material){
     o.material=o.material.clone();
     if(o.material.color)o.material.color.setHex(cor);
     o.frustumCulled=false;
    }
   });
   scene.add(npc);
   pessoas.push({obj:npc,x:inicioX-40+i*6,dir:i%2?1:-1,
    lado:i%2?5.5:-5.5,vel:.035+((i*7)%5)*.006,fase:i*1.7,
    centro:inicioX});
  }
  setInterval(function(){
   pessoas.forEach(function(p){
    p.x+=p.dir*p.vel*10;
    if(p.x>p.centro+70){p.x=p.centro+70;p.dir=-1}
    if(p.x<p.centro-70){p.x=p.centro-70;p.dir=1}
    const z=-25+8*Math.sin(.042*p.x)+p.lado;
    p.fase+=.28;
    p.obj.position.set(p.x,height(p.x,z)+Math.abs(Math.sin(p.fase))*.14,z);
    p.obj.rotation.y=p.dir>0?Math.PI/2:-Math.PI/2;
    p.obj.rotation.z=Math.sin(p.fase)*.05;
   });
  },50);
  if(window.avisoTela)avisoTela('🚶 Pessoas andando perto de você!');
 }catch(e){}
},6000);
