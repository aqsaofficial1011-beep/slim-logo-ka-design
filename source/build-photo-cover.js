// Photo Facebook covers (3280x1248). Usage: node build-photo-cover.js <folder with bg-cream / bg-navy .jpg|.png> <output folder>
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const {layouts:L}=require('./final-1b');const {text}=require('./lib');const {FACE,NECK}=require('./marks');
const [,,IN,O]=process.argv;fs.mkdirSync(O,{recursive:true});
const img=n=>{const f=['.jpg','.png'].map(e=>path.join(IN,n+e)).find(fs.existsSync);return `data:image/${f.endsWith('jpg')?'jpeg':'png'};base64,${fs.readFileSync(f).toString('base64')}`};
// 48x48 line icons
const I={body:'M15 4C13 14 20 18 20 24C20 31 11 34 12 45M33 4C35 14 28 18 28 24C28 31 37 34 36 45M3 24H13M9 20L13 24L9 28M45 24H35M39 20L35 24L39 28',
 weight:'M10 6H38A5 5 0 0 1 43 11V37A5 5 0 0 1 38 42H10A5 5 0 0 1 5 37V11A5 5 0 0 1 10 6ZM13 22A11 11 0 0 1 35 22ZM24 22L28 15',
 fit:'M17 24H31M12 13H17V35H12ZM31 13H36V35H31ZM7 18H12V30H7ZM36 18H41V30H36ZM3 24H7M41 24H45',
 meta:'M24 4C26 13 37 18 37 30A13 13 0 0 1 11 30C11 23 16 21 17 14C20 16 21 19 21 21C24 17 25 10 24 4ZM24 43C19 40 19 34 24 30C29 34 29 40 24 43',
 skin:'M22 6C28 15 35 21 35 30A13 13 0 0 1 9 30C9 21 16 15 22 6ZM16 31A7 7 0 0 0 22 37M39 5V15M34 10H44',
 hair:'M4 28C12 28 14 28 17 28C17 38 19 43 24 43C29 43 31 38 31 28C34 28 36 28 44 28M24 37C24 22 25 13 33 5M24 30C23 20 19 14 14 11',
 facial:'M24 9C33 9 36 16 35 25C34 34 28 40 24 40C20 40 14 34 13 25C12 16 15 9 24 9ZM17 22C18.500 23.500 20.500 23.500 22 22M26 22C27.500 23.500 29.500 23.500 31 22M21 32C23 33.500 25 33.500 27 32M13 20C7 14 13 3 24 4C35 3 41 14 35 20',
 lotus:'M24 38C17 32 17 20 24 10C31 20 31 32 24 38ZM24 38C13 38 8 30 8 19C13 20 17 23 19 27M24 38C35 38 40 30 40 19C35 20 31 23 29 27M24 38C12 42 5 38 2 31C5 29.500 7 29.500 10 30M24 38C36 42 43 38 46 31C43 29.500 41 29.500 38 30',
 shield:'M24 4L41 10V23C41 34 34 41 24 45C14 41 7 34 7 23V10ZM16 24L22 30L33 18',heart:'M24 42C10 32 4 25 4 16A10 10 0 0 1 24 13A10 10 0 0 1 44 16C44 25 38 32 24 42Z',
 gem:'M12 7H36L45 19L24 43L3 19ZM3 19H45M12 7L17 19L24 43L31 19L36 7M17 19L24 7L31 19'};
const ic=(k,x,y,s,c)=>k=='face'?`<g transform="translate(${x-s*.2} ${y+s*.02}) scale(${s/195})"><path d="M112 21${FACE}${NECK}M118 18C80 10 50 40 56 90C60 130 74 160 52 205M126 34C96 44 84 80 92 118C96 150 90 180 76 208" fill="none" stroke="${c}" stroke-width="${2*195/s}" stroke-linecap="round"/></g>`
 :`<g transform="translate(${x} ${y}) scale(${s/48})"><path d="${I[k]}" fill="none" stroke="${c}" stroke-width="${2*48/s}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const SV=[['body','Body','Contouring'],['weight','Weight','Management'],['fit','Fitness &','Wellness'],['meta','Metabolic','Health'],['face','Aesthetic','Treatments'],['skin','Skin','Rejuvenation'],['hair','Hair','Restoration'],['facial','Facial','Treatments']];
const EX=[['lotus','Expert Care'],['shield','Advanced Technology'],['heart','Personalized Solutions'],['gem','Premium Experience']];
const t=(s,x,y,z,f,o)=>text(s,x,y,z,f,o).svg;
const svc=(i,x,y,c,z=42,d=54,f=19)=>{const [k,a,b]=SV[i];return ic(k,x,y+(42-z)/2,z,c.icon)+t(a,x+d,y+18,f,'jost',{w:500,fill:c.txt,anchor:'s'})+t(b,x+d,y+38,f,'jost',{w:500,fill:c.txt,anchor:'s'})};
const pill=(s,x,y,w,c)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="32" rx="16" fill="${c.pill}" stroke="url(#au)" stroke-width="1.5"/>`+t(s,x,y+22.5,18,'marcellus',{ls:3,fill:c.pt});
const strip=(cx,y,gap,c)=>{const it=EX.map(([k,s])=>[k,s,text(s,0,0,18.5,'jost',{ls:.4}).w]);const tot=it.reduce((a,i)=>a+i[2]+36,0)+gap*3;let x=cx-tot/2;return it.map(([k,s,w],i)=>{const o=ic(k,x,y-20,27,c.icon)+t(s,x+36,y,18.5,'jost',{fill:c.st,ls:.4,anchor:'s'})+(i<3?`<path d="M${x+36+w+gap/2} ${y-21}v28" stroke="${c.icon}" opacity=".6"/>`:'');x+=36+w+gap;return o}).join('')};
const logo=(l,c,x,y,s)=>{const [a,b,w,h]=L[l].vb;return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-a-w/2} ${-b-h/2})">${L[l].s(c)}</g>`};
const defs=(d)=>`<defs><linearGradient id="au" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="330" y2="260" spreadMethod="reflect">${d}</linearGradient></defs>`;
const deep='<stop offset="0" stop-color="#8A5E1E"/><stop offset=".35" stop-color="#C99A45"/><stop offset=".55" stop-color="#A87829"/><stop offset=".8" stop-color="#D8AE5E"/><stop offset="1" stop-color="#8F6424"/>',lite='<stop offset="0" stop-color="#C8973F"/><stop offset=".35" stop-color="#F6DFA4"/><stop offset=".6" stop-color="#D3A54F"/><stop offset=".85" stop-color="#F9E8BD"/><stop offset="1" stop-color="#C8973F"/>';
const A={
 'cover-photo-cream':{bg:'bg-cream',warp:'mid',s:()=>{const c={icon:'#9A6E27',txt:'#12304A',pill:'#0F2A42',pt:'#F6E7C6',st:'#F8F1E2'};
  return defs(deep)+logo('icon',{a:'#12304A',b:'url(#au)'},820,122,.36)+t('SLIM & LOOK BETTER',820,290,54,'marcellus',{ls:4,fill:'#12304A'})+t('FEEL BETTER. LIVE BETTER.',820,328,20,'jost',{ls:5,fill:'#8A5E1E'})+`<path d="M548 321H622M1018 321H1092" stroke="url(#au)" stroke-width="1.5"/>`
  +pill('SLIM BETTER',640,352,190,c)+pill('LOOK BETTER',1000,352,190,c)+`<path d="M820 356V512" stroke="#9A6E27" stroke-width="1.2" opacity=".6"/>`
  +[0,1,2,3].map(i=>svc(i,472+(i%2)*170,402+(i>>1)*56,c)).join('')+[4,5,6,7].map(i=>svc(i,844+(i%2)*170,402+((i-4)>>1)*56,c)).join('')
  +`<path d="M0 640V600C300 560 520 538 820 538C1120 538 1340 560 1640 600V640Z" fill="#0C2338"/><path d="M0 600C300 560 520 538 820 538C1120 538 1340 560 1640 600L1640 604C1340 565 1120 544 820 544C520 544 300 565 0 604Z" fill="url(#au)"/>`+strip(820,592,34,{...c,icon:'#E2BD72'})}},
 'cover-photo-navy':{bg:'bg-navy',warp:'left',s:()=>{const c={icon:'#E6C27A',txt:'#FFFFFF',pill:'none',pt:'#F6E7C6',st:'#F8F1E2'};
  return defs(lite)+logo('horizontal',{a:'#FFFFFF',b:'url(#au)',t:'#F3E3C0'},592,178,.46)
  +`<path d="M272 338H880" stroke="url(#au)" stroke-width="1.5"/>`
  +SV.map((_,i)=>svc(i,272+(i%4)*158,362+(i>>2)*62,c,36,45,18)).join('')
  +`<path d="M272 496H880" stroke="url(#au)" stroke-width="1.5"/>`+t('EXPERT CARE  •  ADVANCED TECHNOLOGY  •  PREMIUM EXPERIENCE',576,532,16,'jost',{ls:2,fill:'#F3E3C0'})}}};
(async()=>{const b=await chromium.launch();for(const [k,a] of Object.entries(A)){const p=await b.newPage({viewport:{width:1640,height:624},deviceScaleFactor:2});
 await p.setContent(`<body style="margin:0"><canvas id="c" width="3280" height="1248" style="position:absolute;width:1640px;height:624px"></canvas><svg style="position:absolute" xmlns="http://www.w3.org/2000/svg" width="1640" height="624">${a.s()}</svg>`);
 await p.evaluate(async([src,warp])=>{const i=new Image();i.src=src;await i.decode();const x=document.getElementById('c').getContext('2d');x.imageSmoothingQuality='high';const W=3280,H=1248;
  // warp only the empty backdrop so the photo fills the wide cover and people keep their proportions
  const nw=warp=='mid'?2700:2560,right=warp=='mid'?W:3010,extra=right-nw,h=nw/2,oy=0;
  const [u0,u1]=warp=='mid'?[.33,.70]:[0,.5];const n=4000,w=[];let acc=0;const map=[0];
  for(let j=0;j<n;j++){const u=(j+.5)/n;const q=(u-u0)/(u1-u0);const d=nw/n+(q>0&&q<1?extra/((u1-u0)*n)*(warp=='mid'?1-Math.cos(2*Math.PI*q):1+Math.cos(Math.PI*q)):0);acc+=d;map.push(acc)}
  let j=0;for(let X=0;X<right;X++){while(j<n&&map[j+1]<X)j++;const u=(j+(X-map[j])/(map[j+1]-map[j]))/n;x.drawImage(i,Math.min(u*i.width,i.width-1),0,Math.max(1,i.width/nw),i.height*Math.min(1,H/h),X,oy,1,Math.min(H,h))}
  if(warp=='left'){// the photo ends before the cover does: let its right side sink gradually into shadow
   const D='8,20,37',g=x.createLinearGradient(right-430,0,right,0);[0,.06,.22,.46,.72,.92,1].forEach((v,k)=>g.addColorStop(k/6,`rgba(${D},${v})`));x.fillStyle=g;x.fillRect(right-430,0,430,H);x.fillStyle=`rgb(${D})`;x.fillRect(right-1,0,W-right+1,H);
   // plain backdrop behind the text (hides loose petals there)
   const o=document.createElement('canvas');o.width=1840;o.height=H;const y=o.getContext('2d');y.drawImage(i,0,0,i.width*.42,i.height*Math.min(1,H/h),0,0,1840,Math.min(H,h));y.globalCompositeOperation='destination-in';const m=y.createLinearGradient(1700,0,1840,0);m.addColorStop(0,'#000');m.addColorStop(1,'transparent');y.fillStyle=m;y.fillRect(0,0,1840,H);x.drawImage(o,0,0);
   const l=x.createLinearGradient(0,0,2000,0);l.addColorStop(0,'rgba(5,17,33,.45)');l.addColorStop(1,'rgba(5,17,33,0)');x.fillStyle=l;x.fillRect(0,0,2000,H)}
 },[img(a.bg),a.warp]);
 await p.screenshot({path:`${O}/${k}.jpg`,type:'jpeg',quality:93});await p.close()}await b.close()})()
