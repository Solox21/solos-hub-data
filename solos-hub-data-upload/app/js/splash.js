/* Start screen (css/splash.css). Builds itself at once, hides after ~2.4 s or on tap. */
(function(){
  if(document.getElementById("splash"))return;
  var hero='<svg class="sp-hero" viewBox="0 0 200 220" aria-hidden="true">'
   +'<defs><linearGradient id="spH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2560"/><stop offset="1" stop-color="#140c22"/></linearGradient>'
   +'<linearGradient id="spC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a45"/><stop offset="1" stop-color="#0d0718"/></linearGradient>'
   +'<linearGradient id="spB" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b26bff" stop-opacity="0"/><stop offset=".6" stop-color="#e9d8ff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>'
   /* katana behind the back */
   +'<path class="sp-blade" d="M38 196 L170 20" stroke="url(#spB)" stroke-width="5" stroke-linecap="round"/>'
   +'<path d="M150 47 L176 12" stroke="#1c1130" stroke-width="9" stroke-linecap="round"/><path d="M144 52 l14 10" stroke="#c58bff" stroke-width="4" stroke-linecap="round"/>'
   /* cloak / shoulders */
   +'<path d="M14 220 C22 168 58 142 100 140 C142 142 178 168 186 220 Z" fill="url(#spC)" stroke="#5b3a8f" stroke-width="1.5"/>'
   /* scarf */
   +'<path class="sp-scarf" d="M128 140 C150 146 170 138 196 150 C182 160 160 166 132 158 Z" fill="#b26bff" opacity=".9"/>'
   +'<path d="M66 138 C84 150 116 150 134 138 L136 152 C116 164 84 164 64 152 Z" fill="#8f4fe0"/>'
   /* hood */
   +'<path d="M106 8 C74 26 52 60 52 98 C52 126 68 146 100 152 C132 146 148 126 148 98 C148 66 132 34 106 8 Z" fill="url(#spH)" stroke="#c58bff" stroke-width="2"/>'
   +'<path d="M106 8 C96 30 92 44 94 58" stroke="#5b3a8f" stroke-width="2" fill="none"/>'
   /* face in shadow */
   +'<path d="M100 58 C80 62 70 82 72 104 C74 124 86 137 100 140 C114 137 126 124 128 104 C130 82 120 62 100 58 Z" fill="#07040d"/>'
   /* hair strands */
   +'<path d="M78 80 L90 66 L92 82 L100 62 L106 82 L114 66 L116 84 L124 76 C118 66 110 60 100 60 C88 60 80 68 78 80 Z" fill="#2c1c47"/>'
   /* glowing eyes */
   +'<path class="sp-eye" d="M80 99 L97 104 L95 109 L83 105 Z" fill="#ff5cc8"/>'
   +'<path class="sp-eye" d="M120 99 L103 104 L105 109 L117 105 Z" fill="#ff5cc8"/>'
   +'</svg>';
  var parts="";for(var i=0;i<16;i++){parts+='<span class="sp-p" style="left:'+(4+Math.random()*92).toFixed(1)+'%;animation-duration:'+(2.4+Math.random()*2.6).toFixed(2)+'s;animation-delay:'+(Math.random()*1.6).toFixed(2)+'s;width:'+(3+Math.random()*5|0)+'px;height:'+(3+Math.random()*5|0)+'px"></span>'}
  var d=document.createElement("div");d.id="splash";d.setAttribute("aria-hidden","true");
  d.innerHTML=parts+'<div class="sp-stage"><i class="sp-ring"></i><i class="sp-ring"></i><i class="sp-ring"></i><i class="sp-rune"></i><i class="sp-aura"></i>'+hero+'</div>'
    +'<div class="sp-title"><b>SOLO\'S <span>HUB</span></b><i>Games · Anime · Guides</i><div class="sp-bar"></div></div>';
  (document.body||document.documentElement).appendChild(d);
  var done=false;function hide(){if(done)return;done=true;d.classList.add("out");setTimeout(function(){d.remove()},700)}
  d.addEventListener("click",hide);
  var t0=Date.now();
  window.addEventListener("load",function(){setTimeout(hide,Math.max(0,2400-(Date.now()-t0)))});
  setTimeout(hide,4500);/* never longer than 4.5 s */
})();
