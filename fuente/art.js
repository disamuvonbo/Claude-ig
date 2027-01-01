const INK='#1d1b2e', OR='#FF8F3C';
const L=(x1,y1,x2,y2,c,w,qx,qy)=>{const d=qx===undefined?`M${x1} ${y1}L${x2} ${y2}`:`M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`;return `<path d="${d}" stroke="${INK}" stroke-width="${w+14}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`};
const E=(x,y,rx,ry,f,s=7)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${INK}" stroke-width="${s}"/>`;
const R=(x,y,w,h,r,f,s=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${INK}" stroke-width="${s}"/>`;
const P=(d,f,s=7)=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>`;
const G=(x,y,s,inner,r=0,sx=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s*sx} ${s})">${inner}</g>`;
function eyes(k,y,dx,lx=0,ly=0){let o='';for(const s of[-1,1]){const x=s*dx;
 if(k=='closed')o+=P(`M${x-24} ${y}q24 22 48 0`,'none',9);
 else if(k=='happy')o+=P(`M${x-24} ${y+8}q24 -34 48 0`,'none',9);
 else{const w=k=='wide';o+=E(x,y,w?36:29,w?44:35,'#fff')+`<circle cx="${x+lx}" cy="${y+ly}" r="${w?10:15}" fill="${INK}"/>`;
  if(k=='smug')o+=`<path d="M${x-34} ${y-40}h68v34h-68z" fill="var(--lid)"/>`+P(`M${x-31} ${y-6}h62`,'none',8);}}
 return o}
function mouth(m,y){return {smile:P(`M-30 ${y}q30 32 60 0`,'none',9),o:E(0,y+10,20,28,'#7a1f34'),big:E(0,y+14,40,40,'#7a1f34')+`<ellipse cx="0" cy="${y+38}" rx="24" ry="13" fill="#ff6f7d"/>`,flat:P(`M-24 ${y+6}h48`,'none',9),wavy:P(`M-36 ${y+6}q12 -18 24 0t24 0t24 0`,'none',9)}[m]||''}
function hero(o={}){const w=o.walk||0,a=o.l||[-105,-130],b=o.r||[105,-130],m=o.mouth||'flat';
 let s=`<g style="--lid:${OR}">`;
 if(!o.nolegs)s+=L(-34,-110,-34+w*34,-14,'#34406b',28)+L(34,-110,34-w*34,-14,'#34406b',28)+E(-26+w*34,-6,38,18,'#fff')+E(42-w*34,-6,38,18,'#fff');
 s+=R(-78,-268,156,176,52,'#1fb5a6')+`<path d="M-74 -205h148M-74 -160h148" stroke="#fff3d6" stroke-width="18"/>`;
 s+=L(-66,-226,a[0],a[1],OR,26,-110,-190)+L(66,-226,b[0],b[1],OR,26,110,-190);
 let h=P('M0 -470q-70 -62 -96 -8q40 40 96 8','#5ac24e')+P('M0 -470q50 -92 104 -48q-22 58 -104 48','#79dc63')+P('M0 -462v-26','none',10)+E(0,-368,128,108,OR,8);
 h+=`<ellipse cx="-62" cy="-424" rx="26" ry="13" fill="#ffc186" transform="rotate(-28 -62 -424)"/>`;
 if(o.blush!==0)h+=`<ellipse cx="-84" cy="-336" rx="19" ry="11" fill="#ff5f6b" opacity=".6"/><ellipse cx="84" cy="-336" rx="19" ry="11" fill="#ff5f6b" opacity=".6"/>`;
 h+=eyes(o.eyes||'open',-384,44,o.lx||0,o.ly||0)+mouth(m,-328);
 if(o.sweat)h+=P('M118 -450q26 34 0 46q-26 -12 0 -46','#8fdcff',5);
 return s+`<g transform="rotate(${o.tilt||0} 0 -270)">${h}</g></g>`}
function dog(o={}){const F='#C98A4F',w=o.walk||0,a=o.l||[-110,-140],b=o.r||[110,-140],wag=o.wag||0;
 let s=`<g style="--lid:${F}">`+L(60,-120,150,-190+wag*30,F,24,130,-110);
 if(!o.nolegs)s+=L(-36,-120,-36+w*34,-14,F,34)+L(36,-120,36-w*34,-14,F,34)+E(-28+w*34,-8,40,20,'#f4dcb6')+E(44-w*34,-8,40,20,'#f4dcb6');
 s+=R(-88,-290,176,200,64,F)+`<ellipse cx="0" cy="-180" rx="50" ry="70" fill="#f4dcb6"/>`;
 if(o.tie!==0)s+=P('M-24 -282h48l-12 26h-24z','#e0344b',6)+P('M-12 -256h24l16 78l-28 28l-28 -28z','#e0344b',6);
 s+=L(-74,-240,a[0],a[1],F,28,-118,-200)+L(74,-240,b[0],b[1],F,28,118,-200);
 if(o.case)s+=G(b[0],b[1],1,P('M-26 6v-20h52v20','none',9)+R(-68,6,136,92,14,'#6b3f22')+R(-13,40,26,20,5,'#ffd24a',5));
 let h=R(-118,-484,236,200,96,F,8)+P('M-96 -462q-78 10 -66 132q46 22 74 -36z','#7a4a28')+P('M96 -462q78 10 66 132q-46 22 -74 -36z','#7a4a28');
 h+=eyes(o.eyes||'open',-410,46,o.lx||0,o.ly||0)+E(0,-342,66,44,'#f4dcb6')+E(0,-366,25,17,INK,0);
 h+=o.talk>0?E(0,-324,24,6+18*o.talk,'#7a1f34',6):P('M-26 -334q13 16 26 0q13 16 26 0','none',7);
 if(o.glasses)h+=`<g fill="#bfe9ff" fill-opacity=".28" stroke="${INK}" stroke-width="9"><circle cx="-46" cy="-410" r="44"/><circle cx="46" cy="-410" r="44"/><path d="M-4 -412q4 -8 8 0"/></g>`;
 return s+`<g transform="rotate(${o.tilt||0} 0 -290)">${h}</g></g>`}
function cat(o={}){const F='#8b90a8';let s=`<g style="--lid:${F}">`+L(60,-60,170,-250,F,24,220,-60)+R(-86,-250,172,240,76,F)+`<ellipse cx="0" cy="-110" rx="48" ry="70" fill="#e9ebf5"/>`;
 s+=E(-42,-10,42,20,'#e9ebf5')+E(42,-10,42,20,'#e9ebf5');
 let h=P('M-100 -400l-12 -110l90 52z',F)+P('M100 -400l12 -110l-90 52z',F)+E(0,-360,126,104,F,8)+eyes(o.eyes||'smug',-372,48,o.lx||0,0)+P('M-12 -334h24l-12 14z','#ff8fa0',5)+(o.talk>0?E(0,-300,18,5+15*o.talk,'#7a1f34',6):P('M-22 -314q11 14 22 0q11 14 22 0','none',7))+P('M-90 -330l-56 -10M-90 -314l-56 10M90 -330l56 -10M90 -314l56 10','none',5);
 h+=P('M-24 -262l-34 -22v44zM24 -262l34 -22v44z','#7d4be0',6)+E(0,-262,14,14,'#7d4be0',6);
 return s+L(-70,-200,-120,-150,F,26)+L(70,-200,120,-170,F,26)+h+'</g>'}
const back=x=>{x=Math.min(1,Math.max(0,x));const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function text(lines,x,y,size,o={}){const lh=size*1.06;return `<g font-family="Montserrat" font-weight="900" font-size="${size}" text-anchor="${o.a||'middle'}">`+lines.map((l,i)=>{const sp=l.split('*').map((p,j)=>p?`<tspan fill="${j%2?(o.k||'#FFD92E'):(o.c||'#fff')}">${p}</tspan>`:'').join('');return `<text x="${x}" y="${y+i*lh}" xml:space="preserve" ${o.plain?'':`stroke="${INK}" stroke-width="${size*.2}" stroke-linejoin="round" paint-order="stroke"`}>${sp}</text>`}).join('')+'</g>'}
