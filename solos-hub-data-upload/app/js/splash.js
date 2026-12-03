/* Start screen (css/splash.css). Builds itself at once, hides after ~2.4 s or on tap. */
(function(){
  if(document.getElementById("splash"))return;
  var hero='<div class="sp-hero"><img src="img/splash-hero.jpg" alt=""><i class="sp-eye"></i></div>';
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
