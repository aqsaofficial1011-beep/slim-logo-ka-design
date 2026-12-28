// Facebook cover, 820x312 shown on desktop; exported at 3280x1248. Phones crop to the middle 1109 of 1640 units, so the logo stays inside that.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const {layouts:L,colors:C}=require('./final-1b');const {FIG}=require('./marks');const {brush,arc}=require('./lib');
const O=path.join(__dirname,'../final-1b/cover');fs.mkdirSync(O,{recursive:true});
const petals=FIG.match(/M[^M]+/g).slice(2).join('');
const lotus=(x,y,s,c,o,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-680 -1100)" opacity="${o}"><path d="${petals}" fill="${c}"/></g>`;
const ring=(x,y,R,a,b,w,c,o=1)=>`<path d="${brush(arc(x,y,R,a,b,160),w)}" fill="${c}" opacity="${o}"/>`;
const logo=(l,c,x,y,s)=>{const [a,b,w,h]=L[l].vb;return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-a-w/2} ${-b-h/2})">${L[l].s(c)}</g>`};
const F=C['full-color'],K=C['for-dark-background'];
const covers={
 'cover-1-navy':`<defs><radialGradient id="n" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#255680"/><stop offset="1" stop-color="#122F49"/></radialGradient></defs><rect width="1640" height="624" fill="url(#n)"/>`
  +lotus(0,590,.46,K.b,.16)+lotus(1640,590,.46,K.b,.16)+ring(0,420,315,-88,60,5,K.b,.7)+ring(1640,420,315,120,268,5,K.b,.7)+logo('horizontal',K,846,290,.7),
 'cover-2-cream':`<defs><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBF7F0"/><stop offset="1" stop-color="#EBDFCB"/></linearGradient></defs><rect width="1640" height="624" fill="url(#k)"/>`
  +lotus(0,590,.46,F.b,.2)+lotus(1640,590,.46,F.b,.2)+ring(0,420,315,-88,60,5,F.b,.8)+ring(1640,420,315,120,268,5,F.b,.8)+logo('horizontal',F,846,290,.7),
 'cover-3-white-waves':`<rect width="1640" height="624" fill="#fff"/><path d="M0 0H330C300 150 130 190 95 340C70 450 130 540 60 624H0Z" fill="#A47F38"/><path d="M0 0H290C262 140 95 180 62 335C38 450 92 545 20 624H0Z" fill="#1B4164"/>`
  +`<path d="M1640 624H1310C1340 474 1510 434 1545 284C1570 174 1510 84 1580 0H1640Z" fill="#A47F38"/><path d="M1640 624H1350C1378 484 1545 444 1578 289C1602 174 1548 79 1620 0H1640Z" fill="#1B4164"/>`+logo('horizontal',F,846,300,.72)};
(async()=>{const b=await chromium.launch();for(const [k,s] of Object.entries(covers)){const p=await b.newPage({viewport:{width:1640,height:624},deviceScaleFactor:2});await p.setContent(`<body style="margin:0"><svg style="display:block" xmlns="http://www.w3.org/2000/svg" width="1640" height="624">${s}</svg>`);await p.screenshot({path:`${O}/${k}.png`})}
if(process.argv[2]){const p=await b.newPage({viewport:{width:1000,height:1150}});await p.setContent('<body style="margin:0">'+Object.keys(covers).map(k=>`<img width=1000 style="display:block" src="data:image/png;base64,${fs.readFileSync(`${O}/${k}.png`).toString('base64')}">`).join(''));await p.screenshot({path:process.argv[2]})}
await b.close()})()
