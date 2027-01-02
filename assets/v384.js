/* v384: inscription workspace entry + typed-relationship explanation.
   Muse self-audit layer; no Gemini verdict claimed. */
(function(){"use strict";
function workspace(){
 var view=document.getElementById("v383-texts-lab")||document.getElementById("view-texts"); if(!view||document.getElementById("v384-workspace"))return;
 var host=view.querySelector(".v383-tgrid")||view.querySelector(".v383-feat")||view.firstElementChild;
 var sec=document.createElement("section"); sec.id="v384-workspace"; sec.className="v384-workspace";
 sec.setAttribute("aria-label","Inscription workspace");
 sec.innerHTML="<h3>Inscription workspace</h3>"
 +"<p>Work across the evidence in order: inspect the image, then transcription, transliteration and translation where scholarship has actually read it. Undeciphered scripts stay sign-shape only — no invented reading.</p>"
 +'<div class="v384-ws-rail" aria-label="Swipe inscription workspace stages">'
 +'<article class="v384-ws-card"><img src="assets/v372-gilgamesh.jpg" alt="Gilgamesh cuneiform tablet photograph"><b>1 · Image</b><span>Swipe every photograph, tap to inspect closely, zoom and read its caption, credit and licence.</span></article>'
 +'<article class="v384-ws-card"><img src="assets/rosetta-stone.webp" alt="Rosetta Stone photograph"><b>2 · Transcription</b><span>The signs as recorded, with damaged, missing and uncertain characters labelled — never silently completed.</span></article>'
 +'<article class="v384-ws-card"><img src="assets/isaiah-scroll.webp" alt="Isaiah Scroll photograph"><b>3 · Transliteration</b><span>Sign values in a readable alphabet where decipherment supports them; partial readings stay partial.</span></article>'
 +'<article class="v384-ws-card"><img src="assets/isaiah-scroll.webp" alt="Ancient scroll photograph"><b>4 · Translation</b><span>Read the actual deciphered text in-app, translator and edition credited, licence below the text.</span></article>'
 +"</div>"
 +'<div class="v384-ws-actions"><a href="#/swipe">Swipe photographs</a><a href="#/lab">Open Writing Lab</a><a href="#/texts">Read texts</a></div>';
 if(host&&host.classList.contains("v383-tgrid"))host.parentNode.insertBefore(sec,host);
 else if(host&&host.parentNode)host.parentNode.insertBefore(sec,host.nextSibling);
 else view.appendChild(sec);
}
function relNote(){
 var leg=document.getElementById("graph-legend-filter");
 if(!leg||document.getElementById("v384-rel-note")||!leg.textContent.trim())return;
 var d=document.createElement("div"); d.id="v384-rel-note"; d.className="v384-rel-note";
 d.innerHTML="<b>Relationship types are never interchangeable.</b> Each type has its own colour, dash, end-marker and label. Evidence grade is shown separately by badge and opacity; retracted or superseded links are not drawn as live evidence.";
 leg.parentNode.insertBefore(d,leg.nextSibling);
}
function tick(){workspace();relNote();}
var n=0,t=setInterval(function(){tick();if(++n>60)clearInterval(t);},700);
window.addEventListener("hashchange",function(){setTimeout(tick,250);setTimeout(tick,1000);});
document.addEventListener("click",function(){setTimeout(tick,350);},true);
tick();
window.__v384={workspace:workspace,relNote:relNote};
})();
