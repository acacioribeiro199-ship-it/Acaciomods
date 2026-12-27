// GRÁFICOS PESADOS ACACIO MODS
setTimeout(function(){
 try{
  // céu com degradê
  const ceu=new T.Mesh(new T.SphereGeometry(420,24,14),
   new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 vP;void main(){float t=clamp(normalize(vP).y*.5+.5,0.,1.);vec3 c=mix(vec3(.85,.93,1.),vec3(.15,.45,.95),pow(t,1.4));gl_FragColor=vec4(c,1.);}'}));
  scene.add(ceu);
  // sol com brilho
  const sol=new T.Mesh(new T.CircleGeometry(22,32),
   new T.MeshBasicMaterial({color:0xfff3b0,fog:false}));
  sol.position.set(220,190,-300);sol.lookAt(0,20,0);scene.add(sol);
  const brilho=new T.Mesh(new T.CircleGeometry(46,32),
   new T.MeshBasicMaterial({color:0xffdf6b,transparent:true,opacity:.35,fog:false}));
  brilho.position.copy(sol.position);brilho.lookAt(0,20,0);scene.add(brilho);
  // montanhas com neve
  for(let i=0;i<26;i++){
   const a=i/26*Math.PI*2,r=330+((i*37)%70),alt=55+((i*53)%65);
   const m=new T.Mesh(new T.ConeGeometry(55+((i*29)%45),alt,7),
    new T.MeshLambertMaterial({color:0x5b7a99}));
   m.position.set(Math.cos(a)*r,alt/2-6,Math.sin(a)*r);scene.add(m);
   const neve=new T.Mesh(new T.ConeGeometry(20,alt*.36,7),
    new T.MeshLambertMaterial({color:0xffffff}));
   neve.position.set(m.position.x,alt-alt*.18-6,m.position.z);scene.add(neve);
  }
  // nuvens andando
  const nuvens=[];
  const matNuvem=new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.92});
  for(let i=0;i<22;i++){
   const nuvem=new T.Group();
   for(let j=0;j<4;j++){
    const bola=new T.Mesh(new T.SphereGeometry(6+((i+j)*7)%9,12,10),matNuvem);
    bola.position.set(j*8-12,((i+j)%3)*2,((i*3+j)%5)*3);
    bola.scale.y=.55;nuvem.add(bola);
   }
   nuvem.position.set(((i*97)%560)-280,95+((i*31)%45),((i*61)%560)-280);
   scene.add(nuvem);nuvens.push(nuvem);
  }
  setInterval(function(){
   nuvens.forEach(function(n){n.position.x+=.06;
    if(n.position.x>320)n.position.x=-320});
  },50);
  // neblina leve
  scene.fog=new T.FogExp2(0xcfe6ff,.0016);
  // água do lago se mexendo com espuma
  const aguaMat=new T.ShaderMaterial({transparent:true,
   uniforms:{tempo:{value:0}},
   vertexShader:'varying vec3 vPos;void main(){vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float tempo;varying vec3 vPos;'+
    'void main(){float o=sin(vPos.x*.55+tempo*1.7)*cos(vPos.y*.5-tempo*1.3);'+
    'float o2=sin((vPos.x+vPos.y)*.28-tempo*2.2);'+
    'vec3 cor=mix(vec3(.02,.28,.48),vec3(.25,.68,.92),.45+.3*o+.2*o2);'+
    'cor+=pow(max(0.,o*o2),6.)*1.4;'+
    'float espuma=smoothstep(.86,.99,sin(vPos.x*.9+tempo*2.4)*sin(vPos.y*.85-tempo*2.));'+
    'cor=mix(cor,vec3(1.),espuma*.55);gl_FragColor=vec4(cor,.88);}'} );
  const lago=new T.Mesh(new T.CircleGeometry(27,48),aguaMat);
  lago.rotation.x=-Math.PI/2;lago.scale.set(1.35,1,1);
  lago.position.set(61,.35,22);scene.add(lago);
  setInterval(function(){aguaMat.uniforms.tempo.value+=.045},50);
  // textura realista no chão + pedrinhas e torrões
  const cv=document.createElement('canvas');cv.width=cv.height=1024;
  const c=cv.getContext('2d');
  c.fillStyle='#5d8f35';c.fillRect(0,0,1024,1024);
  for(let i=0;i<90000;i++){
   const tons=['#4c7d2a','#6da33f','#7fb84d','#3f6d24','#8a5a2b','#a9743f','#6b4423'];
   c.fillStyle=tons[i%tons.length];
   c.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*5,1+Math.random()*9);
  }
  const textura=new T.CanvasTexture(cv);
  textura.wrapS=textura.wrapT=T.RepeatWrapping;textura.repeat.set(90,90);
  textura.anisotropy=8;
  if(typeof soilMat!=='undefined'){soilMat.map=textura;soilMat.needsUpdate=true}
  const dummy=new T.Object3D();
  const pedras=new T.InstancedMesh(new T.DodecahedronGeometry(.42,0),
   new T.MeshStandardMaterial({color:0x8b939c,roughness:.95}),1800);
  let n=0;
  for(let i=0;i<4200&&n<1800;i++){
   const x=((i*137.5)%500)-250,z=((i*89.3)%500)-250;
   if(typeof kind==='function'&&kind(x,z)!==0)continue;
   dummy.position.set(x,height(x,z)+.16,z);
   dummy.rotation.set(i,i*2,i*3);
   const s=.5+((i*13)%80)/55;dummy.scale.set(s,s*.72,s);
   dummy.updateMatrix();pedras.setMatrixAt(n++,dummy.matrix);
  }
  pedras.count=n;pedras.castShadow=true;pedras.receiveShadow=true;scene.add(pedras);
  const torroes=new T.InstancedMesh(new T.DodecahedronGeometry(.55,0),
   new T.MeshStandardMaterial({color:0x6b4423,roughness:1}),1400);
  n=0;
  for(let i=0;i<3400&&n<1400;i++){
   const x=((i*173.7)%500)-250,z=((i*61.9)%500)-250;
   if(typeof kind==='function'&&kind(x,z)!==0)continue;
   dummy.position.set(x,height(x,z)+.2,z);
   dummy.rotation.set(i*2,i,i*3);
   const s=.6+((i*19)%90)/60;dummy.scale.set(s,s*.65,s);
   dummy.updateMatrix();torroes.setMatrixAt(n++,dummy.matrix);
  }
  torroes.count=n;torroes.castShadow=true;torroes.receiveShadow=true;scene.add(torroes);
 }catch(e){}
},5000);
// ÁGUA EM TODOS OS RIOS ACACIO MODS
setTimeout(function(){
 try{
  scene.traverse(function(o){
   if(o.isMesh&&o.material&&o.material.color){
    const c=o.material.color;
    if(c.b>.5&&c.b>c.r*1.4&&c.b>c.g*1.1){
     o.material=o.material.clone();
     o.material.transparent=true;o.material.opacity=.85;
     o.material.shininess=120;
    }
   }
  });
 }catch(e){}
},7000);
