// OTIMIZAR ACACIO MODS
setTimeout(function(){
 try{
  if(typeof renderer!=='undefined'){
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
   if(renderer.shadowMap)renderer.shadowMap.autoUpdate=false;
  }
  // FPS adaptativo: se cair, diminui a qualidade sozinho
  let quadros=0,ultimo=performance.now(),nivel=1;
  function medir(agora){
   quadros++;
   if(agora-ultimo>=2000){
    const fps=quadros*1000/(agora-ultimo);
    quadros=0;ultimo=agora;
    try{
     if(fps<18&&nivel>0.6){
      nivel-=.15;
      renderer.setPixelRatio(nivel);
      if(window.avisoTela)avisoTela('⚡ Otimizando pra rodar liso...');
     }else if(fps>28&&nivel<1.5){
      nivel+=.1;
      renderer.setPixelRatio(Math.min(nivel,1.5));
     }
    }catch(e){}
   }
   requestAnimationFrame(medir);
  }
  requestAnimationFrame(medir);
  if(window.avisoTela)avisoTela('⚡ Otimização ligada!');
 }catch(e){}
},4000);
