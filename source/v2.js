const {T,text,brush,arc,leaf}=require('./lib');const {FACE,NECK,FIG}=require('./marks');const {NAVY,GOLD,INK,g}=require('./logos');
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,st=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sub=FIG.match(/M[^M]+/g),eo='fill-rule="evenodd"';const pick=(...n)=>n.map(i=>sub[i]).join('');
const body=c=>P(pick(0,1),c,eo),pets=c=>P(pick(2,3,4,5,6,7,8,9),c,eo);
const fig=(x,y,s,a,b)=>g(`translate(${x} ${y}) scale(${s}) translate(-680 -690)`,body(a)+pets(b));
const words=(c,y=745)=>{const t=text('FEEL BETTER. LIVE BETTER.',500,y+70,23,'jost',{ls:5,fill:c.t});const l=(a,b)=>`<path d="M${a} ${y+62}H${b}" stroke="${c.b}" stroke-width="2"/>`;return T('SLIM & LOOK BETTER',500,y,72,'marcellus',{ls:6,fill:c.a})+t.svg+l(t.x0-85,t.x0-25)+l(1000-t.x0+25,1000-t.x0+85)};
const D={a:NAVY,b:GOLD,t:INK};
const V={};
// face outline, hair sweeps round to hold the figure
V.inner=(c=D)=>g('translate(372 118) scale(2.45)',st('M116 21.5'+FACE.replace('C128 24','C130 27')+NECK,c.b,3)
 +P(brush([[118,22.5],[70,-4],[8,-2],[-36,40],[-46,100],[-26,160],[20,200],[62,214]],8,t=>Math.sin(Math.PI*Math.min(1,t*.93+.07))**.6),c.b)
 +P(brush([[88,-8],[40,-20],[-20,0],[-56,50],[-62,112],[-40,172],[-4,206]],5),c.b)
 +fig(38,103,.108,c.a,c.b))+words(c);
// figure's own head becomes a profile with a bun
V.head=(c=D)=>g('translate(500 335) scale(.36) translate(-680 -690)',`<mask id="mh" maskUnits="userSpaceOnUse" x="0" y="0" width="1360" height="1360"><rect width="1360" height="1360" fill="#fff"/><path d="M560 330H800V500L735 548L707 566H653L625 548L560 500Z" fill="#000"/></mask><g mask="url(#mh)">${body(c.a)}</g>`+P('M590 592 C640 592 653 560 653 515 H711 C711 560 724 592 774 592Z',c.a)+pets(c.b)
 +g('translate(543 262) scale(1.52)',P('M100 16'+FACE.replace('C128 24','C126 19')+'C102 164 101 184 110 202 L108 214 H72 L70 202 C78 188 76 166 66 146Z',c.a)
 +P('M127 25 C102 2 58 6 44 46 C36 76 44 112 60 134 C68 140 76 136 80 128 C92 122 98 104 100 88 C104 64 118 50 127 25Z',c.b)+st('M108 22 C84 34 62 56 52 96',c.a,2.6)+st('M118 28 C98 46 76 70 66 116',c.a,2.6)+`<circle cx="28" cy="78" r="25" fill="${c.b}"/>`))
 +P(brush(arc(500,335,278,112,262),9,t=>Math.sin(Math.PI*t)**.6),c.b)+P(brush(arc(500,335,278,-82,68),9,t=>Math.sin(Math.PI*t)**.6),c.b)+words(c,760);
// half body, half face
V.half=(c=D)=>`<clipPath id="lh"><rect x="0" y="0" width="494" height="1000"/></clipPath><clipPath id="rh"><rect x="506" y="0" width="494" height="1000"/></clipPath><g clip-path="url(#lh)">${fig(500,340,.4,c.a,c.b)}</g>`
 +`<g clip-path="url(#rh)">${g('translate(500 340) scale(.4) translate(-680 -690)',P('',c.b))}${g('translate(346 62) scale(1.98)',P('M90 40 L112 19.5'+FACE.replace('C128 24','C126 19')+'C101 166 101 184 108 200 L112 240 H60Z',c.a)+P('M60 7 C86 3 112 9 127.6 24.5 C116 48 100 62 97 88 C94 112 106 128 98 152 C94 168 88 178 90 196 L88 230 H60Z',c.b)+st('M114 19 C94 36 86 58 87 88 C88 112 94 130 88 152 C84 168 83 180 84 192',c.bg||'#fff',2.2))}${g('translate(500 340) scale(.4) translate(-680 -690)',`<path d="${pick(7,9)}" fill="${c.b}" stroke="${c.bg||'#fff'}" stroke-width="26" paint-order="stroke"/>`)}</g>`+words(c,755);
// hand mirror
V.mirror=(c=D)=>`<circle cx="500" cy="300" r="222" fill="none" stroke="${c.b}" stroke-width="13"/><circle cx="500" cy="300" r="203" fill="none" stroke="${c.b}" stroke-width="2.5"/>`
 +P('M468 518 C484 528 489 538 489 552 H511 C511 538 516 528 532 518Z',c.b)+P('M490 560 H510 C510 590 519 625 519 655 C519 672 511 682 500 682 C489 682 481 672 481 655 C481 625 490 590 490 560Z',c.b)+P(brush(arc(500,300,186,200,250),7),c.b)+P(brush(arc(500,300,186,256,268),5),c.b)
 +fig(500,304,.235,c.a,c.b)+words(c,775);
module.exports=V;
if(require.main===module){let o='';Object.values(V).forEach((f,i)=>o+=`<g transform="translate(${i%2*1000} ${(i/2|0)*950})">${f()}</g>`);require('fs').writeFileSync('s.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1900" width="1500" height="1425"><rect width="3000" height="2000" fill="#fff"/>${o}</svg>`)}
