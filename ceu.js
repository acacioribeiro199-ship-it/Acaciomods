// OLHAR PRO CÉU ACACIO MODS
(function(){
 let olhando=0,ultimoY=null;
 const indicador=document.createElement('div');
 indicador.textContent='☁️ Arraste pra cima pra olhar o céu';
 indicador.style.cssText='position:fixed;left:50%;bottom:8px;transform:translateX(-50%);'+
  'z-index:180;color:#fff;font:bold 12px Arial;text-shadow:0 1px 3px #000;opacity:.8;pointer-events:none';
 document.body.appendChild(indicador);
 document.addEventListener('touchstart',function(e){
  if(e.touches.length===1)ultimoY=e.touches[0].clientY;
 },{passive:true});
 document.addEventListener('touchmove',function(e){
  if(e.touches.length!==1||ultimoY===null)return;
  const y=e.touches[0].clientY;
  const dy=ultimoY-y;
  // só olha pro céu quando arrasta na parte de cima da tela
  if(y<window.innerHeight*.55){
   olhando=Math.max(0,Math.min(1,olhando+dy/220));
  }
  ultimoY=y;
 },{passive:true});
 document.addEventListener('touchend',function(){ultimoY=null},{passive:true});
 setInterval(function(){
  try{
   if(olhando>0&&typeof camera!=='undefined'){
    // levanta o olhar da câmera pro céu, no personagem e nas máquinas
    camera.rotation.x+=olhando*.9;
    camera.position.y+=olhando*6;
   }
  }catch(e){}
 },50);
})();
