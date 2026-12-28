const fs=require('fs');const {T,text,crom,brush,arc,leaf,r}=require('./lib');const {FACE,NECK,FIG}=require('./marks');
const NAVY='#1B4164',GOLD='#A47F38',INK='#17191C';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const line=(x1,x2,y,c,w=2)=>`<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const st=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const flat=t=>t<.15?t/.15*.8+.2:t>.85?(1-t)/.15*.8+.2:1;
const sub=FIG.match(/M[^M]+/g);
const TAG='FEEL BETTER. LIVE BETTER.';
const tag=(y,c,l,size=23,fam='jost')=>{const t=text(TAG,500,y,size,fam,{ls:5,fill:c});return t.svg+line(t.x0-85,t.x0-25,y-size*.35,l)+line(1000-t.x0+25,1000-t.x0+85,y-size*.35,l)};
const L={};
// 1 lotus figure: navy body, gold petals, open ring
L.lotus=(c={a:NAVY,b:GOLD,t:INK})=>{
 const body=sub.filter((_,i)=>BODY.includes(i)).join(''),pet=sub.filter((_,i)=>!BODY.includes(i)).join('');
 return g('translate(500 335) scale(.33) translate(-680 -690)',P(body,c.a,'fill-rule="evenodd"')+P(pet,c.b,'fill-rule="evenodd"'))
 +P(brush(arc(500,335,258,112,268),9,t=>Math.sin(Math.PI*t)**.6),c.b)+P(brush(arc(500,335,258,-68,68),9,t=>Math.sin(Math.PI*t)**.6),c.b)
 +T('SLIM & LOOK BETTER',500,745,72,'marcellus',{ls:6,fill:c.a})+tag(815,c.t,c.b)};
// 2 fine-line face, hair turning into leaves
L.leafhair=(c={a:GOLD,b:NAVY,t:INK})=>{
 const m=st('M112 21'+FACE+NECK,c.a,3.2)
 +P(brush([[112,21],[92,24],[74,44],[70,76],[78,108],[82,140],[70,176],[52,205]],8),c.a)
 +P(brush([[122,30],[104,42],[94,66],[98,96],[104,122],[98,152],[84,184],[68,212]],6),c.a)
 +P(brush([[92,14],[66,22],[48,48],[46,82],[56,112],[60,142],[52,172],[38,198]],7),c.a)
 +P(leaf(44,64,-122,56,13,-.08),c.a)+P(leaf(45,86,-143,72,16,-.08),c.b)+P(leaf(52,112,-160,80,17,-.08),c.a)+P(leaf(57,140,-176,78,16,-.08),c.b)+P(leaf(52,170,-191,62,13,-.08),c.a);
 return g('translate(318 95) scale(2.2)',m)+T('Slim & Look Better',500,725,98,'cormorant-garamond',{w:500,ls:1,fill:c.b})+tag(805,c.t,c.a)};
// 3 lotus whose centre petal holds a face
L.petal=(c={a:NAVY,b:GOLD,t:INK})=>{
 const pet=(rot,len,w,col)=>g(`rotate(${rot})`,P(`M0 0C${-w} ${-len*.3} ${-w*.95} ${-len*.68} 0 ${-len}C${w*.95} ${-len*.68} ${w} ${-len*.3} 0 0Z`,col));
 const out='M0 0C-128 -110 -118 -270 0 -395C118 -270 128 -110 0 0Z';
 const face=g('translate(-125 -318) scale(1.18)',P('M106 -70C107 -34 112 -4 122 20 C136 40 142 52'+FACE.slice(FACE.indexOf(' 143 61'))+'C101 168 103 184 111 197 C122 216 116 246 106 272 L-80 330 L-80 -120Z',c.a));
 return g('translate(500 560)',`<mask id="mp" maskUnits="userSpaceOnUse" x="-500" y="-500" width="1000" height="1000"><rect x="-500" y="-500" width="1000" height="1000" fill="#fff"/><path d="${out}" fill="#000" stroke="#000" stroke-width="26"/></mask><g mask="url(#mp)">`+pet(-78,300,62,c.b)+pet(78,300,62,c.b)+pet(-46,345,82,c.a)+pet(46,345,82,c.a)
 +`</g><clipPath id="cp"><path d="${out}"/></clipPath><g clip-path="url(#cp)">${face}</g>`+st(out,c.a,5))
 +T('SLIM & LOOK BETTER',500,725,66,'cinzel',{w:500,ls:4,fill:c.a})+tag(795,c.t,c.b)};
// 4 monogram S | B keeping the Look Better layout
L.mono=(c={a:NAVY,b:GOLD,t:INK})=>{
 const S=text('S',482,560,430,'playfair-display',{fill:c.a,anchor:'e'}),B=text('B',518,560,430,'playfair-display',{fill:c.b,anchor:'s'});
 const cx=B.x0+72,cy=402;
 return S.svg+`<mask id="mb" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><rect width="1000" height="1000" fill="#fff"/><circle cx="${cx+20}" cy="${cy}" r="92" fill="#000"/></mask><g mask="url(#mb)">${B.svg}</g>`+`<path d="M500 190V622" stroke="${c.t}" stroke-width="2.5"/>`
 +`<circle cx="${cx+20}" cy="${cy}" r="80" fill="none" stroke="${c.b}" stroke-width="3"/>`
 +g(`translate(${cx+20-62} ${cy-66}) scale(.6)`,st('M112 21'+FACE+NECK,c.b,5.5)+P(brush([[118,18],[80,24],[56,58],[60,104],[74,146],[62,190],[36,216]],30),c.a)+P(brush([[126,34],[100,44],[88,76],[94,112],[100,142],[92,176],[74,206]],11),c.b))
 +T('SLIM & LOOK BETTER',500,735,54,'jost',{w:400,ls:15,fill:c.a})+tag(800,c.t,c.b,21)};
// 5 waistline
L.waist=(c={a:NAVY,b:GOLD,t:INK})=>{
 const s=[[-62,-190],[-88,-140],[-84,-92],[-56,-42],[-44,0],[-60,46],[-100,98],[-112,150],[-84,205]];
 const f=t=>.18+.82*Math.sin(Math.PI*t)**1.2;
 return g('translate(500 345)',P(brush(s,15,f),c.a)+P(brush(s.map(([x,y])=>[-x,y]),15,f),c.a)
 +P(brush([[0,205],[2,130],[0,60],[-3,-10],[0,-60]],6,t=>1-t*.7),c.b)
 +P(leaf(0,-58,-90,128,25,0),c.b)+P(leaf(0,-20,-122,72,14,.06),c.b)+P(leaf(0,-20,-58,72,14,-.06),c.b)+P(leaf(1,56,-138,58,12,.06),c.b)+P(leaf(1,56,-42,58,12,-.06),c.b)+P(leaf(2,132,-145,84,17,.06),c.b)+P(leaf(2,132,-35,84,17,-.06),c.b)
 +P(brush(arc(0,5,250,125,262),6),c.b)+P(brush(arc(0,5,250,-55,82),6),c.b))
 +T('slim &',500,745,128,'cormorant-garamond',{w:500,ls:4,fill:c.a})+T('LOOK BETTER',500,812,42,'jost',{ls:16,fill:c.b})+tag(872,c.t,c.b,19)};
// 6 round seal
const circ=(s,R,mid,size,fam,o,inside)=>{const f=[...s].map(ch=>text(ch,0,0,size,fam,{...o,anchor:'s'}));const tot=f.reduce((a,q)=>a+q.w+o.ls,0)-o.ls;let p=-tot/2;return f.map((q,i)=>{const m=p+q.w/2;p+=q.w+o.ls;const a=inside?mid-m/R*180/Math.PI:mid+m/R*180/Math.PI;return `<g transform="translate(500 500) rotate(${a}) translate(${-q.w/2} ${inside?R:-R})">${q.svg}</g>`}).join('')};
L.seal=(c={a:NAVY,b:GOLD,t:'#fff'})=>{
 const lv=(s)=>P(leaf(0,0,-90+s*68,96,17,s*.05),c.b)+P(leaf(0,-4,-90+s*38,92,17,s*.05),c.b);
 return `<circle cx="500" cy="500" r="430" fill="${c.a}"/><circle cx="500" cy="500" r="410" fill="none" stroke="${c.b}" stroke-width="4"/><circle cx="500" cy="500" r="285" fill="none" stroke="${c.b}" stroke-width="2.5"/>`
 +circ('SLIM & LOOK BETTER',323,0,64,'marcellus',{ls:9,fill:c.t})+circ('FEEL BETTER. LIVE BETTER.',358,0,29,'jost',{ls:7,fill:c.b},true)
 +g('translate(338 285) scale(1.6)',P('M100 20'+FACE+'C101 168 103 186 116 200 C100 212 78 210 64 200 L70 100Z',c.t)
 +P('M129 25 C94 -6 44 10 35 64 C29 108 52 130 43 174 C39 194 28 205 14 211 C48 217 80 208 91 178 C99 152 86 130 94 102 C101 80 121 62 129 25Z',c.b)
 +st('M108 18 C74 26 58 56 64 96 C69 130 72 160 56 196',c.a,2.6)+st('M120 26 C94 42 78 66 80 98 C82 130 86 160 74 188',c.a,2.2))
 +g('translate(500 748)',lv(1)+lv(-1))};
module.exports={L,NAVY,GOLD,INK,g};
let BODY=(process.env.BODY||'0,1').split(',').map(Number);
if(require.main===module){let o='';Object.values(L).forEach((f,i)=>o+=`<g transform="translate(${i%3*1000} ${(i/3|0)*1000})">${f()}</g>`);fs.writeFileSync('s.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 2000" width="1800" height="1200"><rect width="3000" height="2000" fill="#fff"/>${o}</svg>`)}
