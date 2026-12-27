// TELAS DE CARREGAMENTO ACACIO MODS
(function(){
 const css=document.createElement('style');
 css.textContent=
 '@keyframes brilhoAcacio{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}'+
 '@keyframes pulsarAcacio{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}'+
 '#loading,.loading,#carregando{'+
 'background:linear-gradient(135deg,#0b2a6b,#0e7ac3,#f5b301,#0b2a6b)!important;'+
 'background-size:300% 300%!important;animation:brilhoAcacio 6s ease infinite!important}'+
 '#loading h1,.loading h1{animation:pulsarAcacio 1.6s ease-in-out infinite!important;'+
 'text-shadow:0 4px 18px rgba(0,0,0,.55)!important}';
 document.head.appendChild(css);
})();
