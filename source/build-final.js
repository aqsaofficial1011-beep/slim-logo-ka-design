const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const {layouts:L,colors:C,icon}=require('./final-1b');const {T}=require('./lib');
const O=path.join(__dirname,'../final-1b');const w=(f,d)=>{f=path.join(O,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,d)};
const svg=(vb,W,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${W}" height="${Math.round(W*vb[3]/vb[2])}">${s}</svg>`;
(async()=>{const b=await chromium.launch();
const shot=async(s,f,o={})=>{const [W,H]=[/ width="(\d+)"/,/ height="(\d+)"/].map(r=>+s.match(r)[1]);const p=await b.newPage({viewport:{width:W,height:H}});await p.setContent('<body style="margin:0">'+s.replace('<svg','<svg style="display:block"'));const d=await p.screenshot(o.jpg?{type:'jpeg',quality:95}:{omitBackground:true});await p.close();w(f,d)};
const bg=(vb,c)=>`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${c}"/>`;
for(const [l,{vb,s}] of Object.entries(L)){for(const [c,col] of Object.entries(C)){const o=svg(vb,l=='icon'?2000:3000,s(col));w(`svg/${l}-${c}.svg`,o);await shot(o,`png-transparent/${l}-${c}.png`)}
 await shot(svg(vb,3000,bg(vb,'#fff')+s(C['full-color'])),`jpg/${l}-white-background.jpg`,{jpg:1});
 await shot(svg(vb,3000,bg(vb,'#1B4164')+s(C['for-dark-background'])),`jpg/${l}-navy-background.jpg`,{jpg:1});
 for(const c of ['full-color','black']){const W=800,H=Math.round(W*vb[3]/vb[2]);const p=await b.newPage();await p.setContent(`<style>@page{size:${W}px ${H}px;margin:0}body{margin:0}svg{display:block}</style>`+svg(vb,W,s(C[c])));w(`pdf/${l}-${c}.pdf`,await p.pdf({width:W+'px',height:H+'px',pageRanges:'1'}));await p.close()}}
const sq=[95,-70,810,810];
await shot(svg(sq,1080,bg(sq,'#fff')+icon(C['full-color'])),'social/profile-white.png');
await shot(svg(sq,1080,bg(sq,'#1B4164')+icon(C['for-dark-background'])),'social/profile-navy.png');
const full1=[-25,-15,1050,1050];// whole logo, sized to stay inside a round crop
await shot(svg(full1,1500,bg(full1,'#fff')+L.stacked.s(C['full-color'])),'social/profile-full-logo-white.png');
await shot(svg([190,25,620,620],512,icon(C['full-color'])),'social/website-icon-512.png');
// sign previews reuse the wall styling from build-styles.js
const src=fs.readFileSync(__dirname+'/build-styles.js','utf8');const defs=src.match(/const defs=`([\s\S]*?)`;/)[1];
const wall=g=>`<rect width="1600" height="1600" fill="url(#${g})"/><rect width="1600" height="1600" filter="url(#tx)" opacity=".55"/>`,full=[0,0,1600,1600];
await shot(svg(full,1600,defs+wall('w1')+`<g filter="url(#ds)"><circle cx="800" cy="780" r="600" fill="url(#disc)"/></g><circle cx="800" cy="780" r="592" fill="none" stroke="#b98a3a" stroke-width="7"/><g filter="url(#sm)" transform="translate(800 768) scale(1.04) translate(-500 -440)">${L.stacked.s({a:'#1B4164',b:'#b5853a',t:'#222'})}</g>`),'sign-preview/round-white.png');
await shot(svg(full,1600,defs+wall('w2')+`<g filter="url(#gl)" transform="translate(800 780) scale(1.4) translate(-500 -440)">${L.stacked.s({a:'#fff6df',b:'#d8a953',t:'#fff6df'})}</g>`),'sign-preview/backlit.png');
// overview sheet
const cell=(x,y,W,H,c,l,k,z=.86)=>{const {vb,s}=L[l],q=Math.min(W/vb[2],H/vb[3])*z;return `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${c}"/><g transform="translate(${x+W/2} ${y+H/2}) scale(${q}) translate(${-vb[0]-vb[2]/2} ${-vb[1]-vb[3]/2})">${s(C[k])}</g>`};
await shot(svg([0,0,2000,2500],2000,'<rect width="2000" height="2500" fill="#efeae2"/>'+cell(40,40,1920,1100,'#fff','stacked','full-color',.88)+cell(40,1180,940,560,'#fff','horizontal','full-color')+cell(1020,1180,940,560,'#1B4164','horizontal','for-dark-background')
+['full-color','gold','black'].map((k,i)=>cell(40+i*486,1780,462,680,'#fff','stacked',k)).join('')+cell(1498,1780,462,680,'#17191C','stacked','white')),'overview.png');
await b.close()})()
