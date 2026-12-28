// Final logo (style 1B). Every shape is real flattened geometry (no masks or strokes), safe for print and sign cutting.
const paper=require('paper/dist/paper-core');const {text,brush,arc}=require('./lib');const {FACE,FIG}=require('./marks');
paper.setup(new paper.Size(1000,1000));
const cp=d=>new paper.CompoundPath({pathData:d,insert:false});
const sub=FIG.match(/M[^M]+/g);
const place=(p,s,x,y)=>{p.transform(new paper.Matrix(s,0,0,s,x,y));return p};
const U=(a,b)=>a.unite(b,{insert:false}),X=(a,b)=>a.subtract(b,{insert:false});
const H=d=>place(cp(d),1.62,533,240);               // head space -> figure space
const M=p=>place(p,.36,500-680*.36,335-690*.36);     // figure space -> logo space
// head
const hair0=H('M127 25 C102 2 58 6 44 46 C36 76 44 112 60 134 C68 140 76 136 80 128 C92 122 98 104 100 88 C104 64 118 50 127 25Z');
const gap=H(brush([[131,14],[127,27],[115,52],[104,72],[100,90],[94,112],[82,130],[70,141],[58,140]],5.5,()=>1));
const strands=U(H(brush([[112,18],[86,34],[64,60],[53,100]],4.6,t=>1-t*.55)),H(brush([[121,28],[100,48],[80,74],[69,120]],4.6,t=>1-t*.55)));
const bun=X(H('M53 76 A26 26 0 1 1 1 76 A26 26 0 1 1 53 76Z'),H('M44 40 C35 60 36 88 44 112 L90 112 V40Z'));
let face=H('M100 16'+FACE.replace('C128 24','C126 19')+'C102.5 162 101.4 172 101.2 186 V216 H74 V192 C76 172 75 158 72 145 L86 118Z');
face=X(X(face,hair0),gap);
const hair=X(X(hair0,gap),strands);
// body: original Slim figure with its round head removed
let body=X(cp(sub[0]),U(cp(sub[1]),cp('M560 330H800V500L757 579H602L560 500Z')));
body=U(body,cp('M596 576.3 C632 578.5 653.1 568 653.2 549 H696.9 C696.9 568 727 578 763 576.6 V640 H596Z'));body=U(body,face);
const petals=cp(sub.slice(2).join(''));
const taper=t=>Math.sin(Math.PI*t)**.6;
const ring=[[112,262],[-82,68]].map(([a,b])=>brush(arc(500,335,278,a,b),9,taper)).join('');
const D={body:M(body).pathData,gold:M(petals).pathData+M(hair).pathData+M(bun).pathData+ring};
const P=(d,f)=>`<path d="${d}" fill="${f}" fill-rule="evenodd"/>`;
const bar=(x,y,c)=>`<path d="M${x} ${y-1}h60v2h-60z" fill="${c}"/>`;
const icon=c=>P(D.body,c.a)+P(D.gold,c.b);
const tagc=(x,y,c)=>{const t=text('FEEL BETTER. LIVE BETTER.',x,y,23,'jost',{ls:5,fill:c.t});return t.svg+bar(t.x0-85,y-8,c.b)+bar(t.x0+t.w+25,y-8,c.b)};
const layouts={
 stacked:{vb:[60,30,880,830],s:c=>icon(c)+text('SLIM & LOOK BETTER',500,750,72,'marcellus',{ls:6,fill:c.a}).svg+tagc(500,818,c)},
 horizontal:{vb:[190,30,1420,610],s:c=>icon(c)+text('SLIM &',850,318,124,'marcellus',{ls:9,fill:c.a,anchor:'s'}).svg+text('LOOK BETTER',850,446,94,'marcellus',{ls:6.5,fill:c.a,anchor:'s'}).svg+text('FEEL BETTER. LIVE BETTER.',852,516,31,'jost',{ls:9.5,fill:c.t,anchor:'s'}).svg},
 icon:{vb:[190,25,620,620],s:icon}};
const colors={
 'full-color':{a:'#1B4164',b:'#A47F38',t:'#17191C'},
 'for-dark-background':{a:'#FFFFFF',b:'#D8AE5E',t:'#FFFFFF'},
 black:{a:'#000',b:'#000',t:'#000'},white:{a:'#fff',b:'#fff',t:'#fff'},gold:{a:'#A47F38',b:'#A47F38',t:'#A47F38'},navy:{a:'#1B4164',b:'#1B4164',t:'#1B4164'}};
module.exports={layouts,colors,icon,D};
