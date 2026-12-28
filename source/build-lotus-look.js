const {NAVY,GOLD,g}=require('./logos');const L=require('./v2');const {T}=require('./lib');const fs=require('fs');const {chromium}=require('playwright');const O=process.argv[2];
const N={inner:'Face + Lotus Figure',head:'Figure with Face',half:'Half Body, Half Face',mirror:'Mirror'};
const svg=(w,h,s,vb)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb||`0 0 ${w} ${h}`}" width="${w}" height="${h}">${s}</svg>`;
const defs=`<defs><linearGradient id="au" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="190" y2="230" spreadMethod="reflect"><stop offset="0" stop-color="#a8762a"/><stop offset=".18" stop-color="#e9c878"/><stop offset=".32" stop-color="#a87426"/><stop offset=".5" stop-color="#f4dc9a"/><stop offset=".64" stop-color="#9c6a20"/><stop offset=".82" stop-color="#e6c172"/><stop offset="1" stop-color="#8a5f1c"/></linearGradient>
<filter id="ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="26" dy="34" stdDeviation="26" flood-color="#3a2a18" flood-opacity=".45"/></filter>
<filter id="sm" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="3" dy="4" stdDeviation="2.2" flood-color="#2a1d0c" flood-opacity=".4"/></filter>
<filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="2"/><feGaussianBlur stdDeviation="11" result="b"/><feFlood flood-color="#ffc56b"/><feComposite in2="b" operator="in" result="h"/><feMorphology in="SourceAlpha" operator="dilate" radius="0.1"/><feGaussianBlur stdDeviation="3" result="b2"/><feFlood flood-color="#e89a3a"/><feComposite in2="b2" operator="in" result="h2"/><feMerge><feMergeNode in="h"/><feMergeNode in="h"/><feMergeNode in="h2"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="tx"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="5" seed="4"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  .5 .3 0 0 -.27"/></filter>
<radialGradient id="w1" cx=".3" cy=".2" r="1.1"><stop offset="0" stop-color="#eadbc5"/><stop offset=".6" stop-color="#cdb698"/><stop offset="1" stop-color="#a48a6b"/></radialGradient>
<radialGradient id="w2" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#4a4038"/><stop offset="1" stop-color="#1d1916"/></radialGradient>
<linearGradient id="disc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ece6dd"/></linearGradient></defs>`;
(async()=>{const b=await chromium.launch();
const shot=async(s,f,tr)=>{const p=await b.newPage({viewport:{width:+s.match(/ width="(\d+)"/)[1],height:+s.match(/ height="(\d+)"/)[1]}});await p.setContent('<body style="margin:0">'+s.replace('<svg','<svg style="display:block"'));await p.screenshot({path:`${O}/${f}.png`,omitBackground:!!tr});await p.close()};
const bb=async s=>{const p=await b.newPage();await p.setContent(svg(1000,1000,`<g id="z">${s}</g>`));const r=await p.evaluate(()=>{const q=document.getElementById('z').getBBox();return[q.x,q.y,q.width,q.height]});await p.close();return r};
let sheet='',i=0;const box={};
for(const [k,name] of Object.entries(N)){const s=L[k]();const [x,y,w,h]=box[k]=await bb(s);i++;
 const m=(1000-Math.max(w,h))>0?1:0;const cy=y+h/2;const f=`style-1${'abcd'[i-1]}-${name.toLowerCase().replace(/[^a-z]+/g,'-')}`;
 const out=svg(2000,2000,s,`0 ${cy-500} 1000 1000`);fs.writeFileSync(`${O}/${f}.svg`,out);await shot(svg(2000,2000,`<rect x="0" y="${cy-500}" width="1000" height="1000" fill="#fff"/>`+s,`0 ${cy-500} 1000 1000`),f);
 const c=(i-1)%2,r=(i-1)/2|0;sheet+=`<g transform="translate(${40+c*1010} ${40+r*1010})"><rect width="990" height="990" fill="#fff"/><g transform="translate(495 520) scale(.86) translate(-500 ${-cy})">${s}</g>${T('1'+'ABCD'[i-1],44,78,54,'cormorant-garamond',{w:600,fill:GOLD,anchor:'s'})}${T(name,118,74,25,'jost',{ls:1,fill:'#555',anchor:'s'})}</g>`}
await shot(svg(2080,2080,`<rect width="2080" height="2080" fill="#efeae2"/>`+sheet),'lotus-look-styles');
const one=(k,c)=>L[k](c);const cyc=k=>box[k][1]+box[k][3]/2;
const A='url(#au)';
const wall=(gr)=>`<rect width="1600" height="1600" fill="url(#${gr})"/><rect width="1600" height="1600" filter="url(#tx)" opacity=".55"/>`;

await shot(svg(1600,1600,defs+wall('w2')+`<g filter="url(#gl)" transform="translate(800 780) scale(1.4) translate(-500 ${-cyc('inner')})">${one('inner',{a:'#fff6df',b:'#d8a953',t:'#fff6df'})}</g>`),'sign-style-1a-backlit');
await shot(svg(1600,1600,defs+wall('w1')+`<g filter="url(#ds)"><circle cx="800" cy="780" r="600" fill="url(#disc)"/></g><circle cx="800" cy="780" r="592" fill="none" stroke="#b98a3a" stroke-width="7"/><g filter="url(#sm)" transform="translate(800 770) scale(1.12) translate(-500 ${-cyc('inner')})">${one('inner',{a:NAVY,b:'#b5853a',t:'#222'})}</g>`),'sign-style-1a-round-white');await b.close()})()
