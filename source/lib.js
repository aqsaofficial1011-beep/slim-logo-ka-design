const ot=require('opentype.js');
const F={};const font=(p,w=400)=>F[p+w]??=ot.loadSync(`${__dirname}/fonts/${p}-${w}.ttf`);
const r=n=>Math.round(n*100)/100;
// text as outlines, centred on x
function text(s,x,y,size,fam,{w=400,ls=0,fill='#000',anchor='m',attr=''}={}){const f=font(fam,w),k=size/f.unitsPerEm;let cx=0,out=[];const gs=[...s].map(c=>f.charToGlyph(c));
 gs.forEach((g,i)=>{out.push([g,cx]);cx+=g.advanceWidth*k+(i<gs.length-1?f.getKerningValue(g,gs[i+1])*k+ls:0)});
 const x0=anchor=='m'?x-cx/2:anchor=='e'?x-cx:x;return {svg:`<path fill="${fill}" ${attr} d="${out.map(([g,o])=>g.getPath(x0+o,y,size).toPathData(2)).join('')}"/>`,w:cx,x0}}
const T=(...a)=>text(...a).svg;
function crom(P,n=24){const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let j=0;j<n;j++){const t=j/n,h=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);o.push([h(0),h(1)])}}o.push(P.at(-1));return o}
// tapered brush stroke: w=max width, f(t)=profile 0..1
function brush(P,w,f=t=>Math.sin(Math.PI*t)**.7){const c=P.length>30?P:crom(P),L=[],R=[];c.forEach((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*f(i/(c.length-1))/2;L.push([p[0]-dy/l*h,p[1]+dx/l*h]);R.push([p[0]+dy/l*h,p[1]-dx/l*h])});return 'M'+[...L,...R.reverse()].map(q=>r(q[0])+' '+r(q[1])).join('L')+'Z'}
function arc(cx,cy,R,a0,a1,n=90){return Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]})}
// leaf from base to tip; fat = belly, bend = curve
function leaf(x,y,ang,len,fat,bend=0){const a=ang*Math.PI/180,c=Math.cos(a),s=Math.sin(a),q=(u,v)=>r(x+u*c-v*s)+' '+r(y+u*s+v*c);const b=bend*len;return `M${q(0,0)}C${q(len*.2,-fat+b)} ${q(len*.65,-fat*.95+b)} ${q(len,0)}C${q(len*.7,fat*.55+b)} ${q(len*.3,fat*.75+b)} ${q(0,0)}Z`}
module.exports={text,T,crom,brush,arc,leaf,r};
