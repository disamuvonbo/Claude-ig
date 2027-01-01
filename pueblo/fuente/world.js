// ---- personajes
const SK=['#f2bd8c','#c98555','#8a5434','#ffd9b3'],SH=['#e0352b','#2f6fe0','#1f9d55','#f28c1f','#8b46d6','#ef5fa0','#12a5a5'],HR=['#2b1a12','#6b3b1a','#d9a441','#1a1a22','#a8a8b0'];
// pose:{walk,climb,arms(up angle),lean,mouth,eyes,brow,sweat,sit}
function person(o){const{x=0,y=0,z=0,r=0,s=1,skin=SK[0],shirt=SH[0],pants='#2a3a63',hair=HR[0],ph=0,amp=0,lean=0,mouth=0,brow=0,blink=0,la=0,ra=0,hd=0,hr=0,hy=0,sweat=0,sit=0,shoe='#f4f4f4',hero=0,mayor=0,look_=0,wide=1,smile=0,cap}=o;
G.push();G.t(x,y,z);G.ry(r);G.s(s);const sw=Math.sin(ph)*amp,by=Math.abs(Math.cos(ph))*amp*.12;G.t(0,by,0);
for(const k of[-1,1]){G.push();G.t(k*.2,.62,0);G.rx(sit?-1.45:-k*sw+(lean>.15&&amp?-.15:0));G.d('rbox',0,-.3,0,.34,.66,.36,pants);G.push();G.t(0,-.55,0);if(amp)G.rx(Math.max(0,k*sw)*.7);G.d('rbox',0,-.02,.06,.36,.2,.5,shoe);G.pop();G.pop()}
G.t(0,.6,0);G.rx(lean);
G.d('rbox',0,.36,0,.82*wide,.82,.5,shirt);
if(hero){G.d('box',0,.42,.246,.6,.12,.02,'#fff');G.d('box',0,.27,.246,.6,.07,.02,'#e0352b')}
if(mayor){G.push();G.t(0,.38,.252);G.rz(.75);G.d('box',0,0,0,1.0,.15,.03,'#ffd21f');G.pop();G.d('box',0,.45,.25,.2,.5,.015,'#fff')}
for(const k of[-1,1]){const a=k<0?la:ra;G.push();G.t(k*.5*(wide*.9+.1),.66,0);G.rx(k*sw*1.1-a);G.rz(k*.07);G.d('rbox',0,-.17,0,.26,.5,.3,shirt);G.d('rbox',0,-.5,0,.24,.34,.27,skin);if(o.item&&k>0)o.item();G.pop()}
// cabeza
G.t(0,.78,0);G.rx(-lean*.7+hd);G.ry(hy);G.rz(hr);G.t(0,.42,0);G.d('rbox',0,0,0,.92,.84,.84,skin);
const ey=.06;for(const k of[-1,1]){G.d('sph',k*.2+look_*.03,ey,.415,.2,blink?.03:.25,.05,'#fff');if(!blink)G.d('sph',k*.2+look_*.06,ey-.01+(o.up||0)*.05,.44,.125,.16,.04,'#16161e');if(!blink)G.d('sph',k*.2+.03+look_*.06,ey+.04,.462,.04,.045,.02,'#fff',1);
G.push();G.t(k*.2,ey+.2+Math.abs(brow)*.02,.43);G.rz(k*brow*.4);G.d('box',0,0,0,.2,.045,.03,hair=='#a8a8b0'?'#77777f':hair);G.pop();G.d('sph',k*.33,-.12,.395,.14,.08,.04,'#f08a7a')}
if(mayor){G.d('sph',-.1,-.12,.44,.26,.1,.09,'#77777f');G.d('sph',.1,-.12,.44,.26,.1,.09,'#77777f')}
const mw=smile?.3:.2;if(mouth>.05){G.d('sph',0,-.22,.41,mw,.05+.2*mouth,.05,'#5a1220');G.d('sph',0,-.25-.05*mouth,.425,mw*.6,.07*mouth,.04,'#f0667a')}else G.d('rbox',0,-.21,.42,.16,.035,.03,'#5a1a1a');
if(hero){for(let i=0;i<15;i++){const a=i/15*6.283,q=i%2;G.d('sph',Math.cos(a)*.36,.40+q*.06,Math.sin(a)*.33-.05,.34,.32,.34,hair)}G.d('sph',0,.55,-.03,.62,.34,.6,hair);G.d('rbox',0,.24,0,.97,.13,.89,'#e0352b');G.d('box',0,.24,.447,.16,.05,.01,'#fff')}
else if(mayor){G.d('cyl',0,.42,0,1.1,.06,1.1,'#17181f');G.d('cyl',0,.74,0,.72,.62,.72,'#17181f');G.d('cyl',0,.52,0,.74,.14,.74,'#e0352b');G.d('rbox',0,.05,-.2,.98,.5,.55,hair)}
else if(cap){G.d('rbox',0,.34,0,.98,.34,.9,cap);G.d('rbox',0,.26,.5,.6,.07,.4,cap)}
else{G.d('rbox',0,.38,-.04,1,.3,.92,hair);G.d('rbox',0,.1,-.3,1,.7,.36,hair);if(o.long)for(const k of[-1,1])G.d('rbox',k*.45,-.1,-.12,.2,.8,.5,hair)}
if(sweat)for(let i=0;i<4;i++){const q=(sweat*1.7+i*.27)%1;G.d('sph',(i%2?1:-1)*(.5+q*.35),.25+q*.35-q*q*.9,.2,.09,.13,.09,'#7fd4ff',1)}
if(o.emote!=null){G.push();G.t(0,1.0+Math.sin(ph+o.emote)*.05,.1);G.ry(-r-hy);G.label(o.emote,0,0,0,1.5,.75);G.pop()}
G.pop()}
const any=(i,e={})=>person({skin:SK[i*7%4],shirt:SH[i*3%7],pants:['#2a3a63','#3b3b45','#6b4a2e'][i%3],hair:HR[i*5%5],long:i%3==1,cap:i%4==2?SH[(i+3)%7]:null,...e});
const hero=e=>person({skin:'#c98555',shirt:'#ffc21a',pants:'#1d4fb8',hair:'#2b1a12',hero:1,...e});
const mayor=e=>person({skin:'#f2bd8c',shirt:'#22356b',pants:'#22356b',hair:'#a8a8b0',mayor:1,wide:1.25,shoe:'#17181f',...e});
function dog(x,y,z,r,t){G.push();G.t(x,y,z);G.ry(r);const c='#c9853f';for(const a of[-1,1])for(const b of[-1,1])G.d('rbox',a*.17,.18,b*.28,.15,.38,.15,c);G.d('rbox',0,.5,0,.5,.42,.86,c);G.d('rbox',0,.42,.05,.42,.3,.7,'#fff0d9');G.push();G.t(0,.85,.45);G.rz(Math.sin(t*3)*.1);G.d('rbox',0,0,0,.52,.46,.44,c);G.d('rbox',0,-.08,.27,.28,.22,.24,'#fff0d9');G.d('sph',0,-.02,.4,.12,.09,.08,'#16161e');for(const k of[-1,1]){G.d('sph',k*.13,.07,.22,.09,.11,.05,'#16161e');G.d('rbox',k*.28,.0,-.02,.1,.36,.22,'#7a4a20')}G.d('rbox',0,-.22,.3,.1,.14,.04,'#f0667a');G.d('box',0,-.25,-.1,.44,.08,.4,'#e0352b');G.pop();G.push();G.t(0,.62,-.42);G.rx(-.7);G.rz(Math.sin(t*16)*.5);G.d('rbox',0,.16,0,.11,.36,.11,c);G.pop();G.pop()}
// ---- pueblo
function tree(x,z,s=1,c='#37b34a'){G.d('cyl',x,.8*s,z,.35*s,1.6*s,.35*s,'#8a5a33');G.d('sph',x,2.3*s,z,2*s,1.9*s,2*s,c);G.d('sph',x+.5*s,2.9*s,z+.2*s,1.3*s,1.2*s,1.3*s,c)}
function cloud(x,y,z,s){for(const[a,b,c]of[[0,0,1.4],[1,-.1,1],[-1,-.1,1.05],[.4,.35,1]])G.d('sph',x+a*s,y+b*s,z,c*1.5*s,c*s,c*s,'#ffffff',0)}
function cabin(x,y,z,s=1,occ,w=2.2,h=2.9,on=1){G.push();G.t(x,y,z);G.s(s);G.d('box',0,.06,0,w,.12,1.7,'#39404f');G.d('box',0,h,0,w,.16,1.7,'#e0352b');G.d('box',0,h-.1,0,w*.7,.05,1,'#fff3c4',on==2?0:1);for(const a of[-1,1])for(const b of[-1,1])G.d('box',a*(w/2-.05),h/2,b*.8,.1,h,.1,'#e8ecf2');G.d('box',0,h/2,-.82,w,h,.05,'#9fd6ff');G.d('box',0,.95,.8,w,.07,.07,'#ffd21f');if(occ)occ();G.pop()}
function tower(x,z,w,d,h,c,i,t,stop){G.d('box',x,h/2,z,w,h,d,c,2);G.d('box',x,h+.2,z,w+.5,.5,d+.5,'#f4f4f4');G.d('box',x,1.5,z,w+.1,3,d+.1,'#f2e6d0');const s=x<0?1:-1,sx=x+s*(w/2+1.1);for(const k of[-1,1])G.d('box',sx,h/2,z+k*1.0,.18,h,.18,'#ffd21f');const q=stop?rnd(i):(t*(.10+.06*rnd(i+5))+rnd(i))%1,y=(q<.5?2*q:2-2*q)*(h-4);G.push();G.t(sx,y,z);G.ry(s*Math.PI/2);cabin(0,0,0,.95,()=>{any(i,{ph:t*9+i,y:.1,x:-.45,mouth:.5,smile:1});any(i+3,{y:.1,x:.5,mouth:0})},2.1,2.8,stop?2:1);G.pop()}
const PAL=['#ff8a5c','#ffd166','#6fcf97','#5fb4f0','#c792ea','#ff7fa8','#f6efe0','#4fd1c5'];
function ground(){G.d('box',0,-.5,-60,400,1,500,'#6cc24a');}
function town(t,o={}){ground();G.d('box',0,.02,-60,9,.06,300,'#3c4250');for(let i=0;i<46;i++)G.d('box',0,.06,20-i*5,.3,.03,2.4,'#ffd21f');for(const k of[-1,1]){G.d('box',k*6,.1,-60,3,.22,300,'#d9d4c8')}
for(let i=0;i<11;i++)for(const k of[-1,1]){const n=i*2+(k>0),h=14+Math.floor(rnd(n+2)*9)*3+(i>6?6:0),w=7+rnd(n)*2;tower(k*(11.4+w/2-3.5+2),-i*12.5+4,w,9,h,PAL[(n*3)%8],n,t,o.stop)}
for(let i=0;i<14;i++)for(const k of[-1,1]){tree(k*6.3,9-i*12.5+.6,.8,i%2?'#37b34a':'#ff9ec4');}
for(let i=0;i<9;i++){const q=rnd(i+40);cloud((i%2?1:-1)*(14+q*30),40+q*14,-50-i*13,4+q*3)}
for(let i=0;i<7;i++){const x=-75+i*25,h=50+rnd(i+9)*35;G.d('cone',x,h/2-3,-185,60,h,60,'#8193c9');G.d('cone',x,h*.86-3,-185,17,h*.285,17,'#ffffff')}
if(!o.nocar)for(let i=0;i<5;i++){const k=i%2?1:-1,zz=((i*27+t*7*k)%120+120)%120;car(k*2.2,8-zz,k>0?Math.PI:0,PAL[i])}
for(let i=0;i<14;i++){const k=i%2?1:-1;any(i,{x:k*(5.3+rnd(i)*1),z:8-i*5+(o.stop?0:t*1.2*(rnd(i+3)>.5?1:-1)),r:rnd(i+3)>.5?0:Math.PI,ph:t*8+i,amp:o.stop?0:.5,y:.2})}}
function car(x,z,r,c){G.push();G.t(x,0,z);G.ry(r);G.d('rbox',0,.75,0,1.9,.8,3.8,c);G.d('rbox',0,1.35,-.2,1.6,.8,2,'#bfe6ff');G.d('rbox',0,1.7,-.2,1.5,.15,1.8,c);for(const a of[-1,1])for(const b of[-1,1]){G.push();G.t(a*.85,.4,b*1.2);G.rz(Math.PI/2);G.d('cyl',0,0,0,.8,.3,.8,'#1b1c22');G.pop()}for(const a of[-1,1])G.d('sph',a*.6,.8,1.85,.35,.3,.15,'#fff7c9',1);G.pop()}
// ---- torre de escaleras: piso 3.6 m, tramos alternos
const FH=3.6,X0=3.6;
function sp(h){const i=Math.floor(h),f=h-i,e=i%2==0?1:-1,f2=cl(f/.86),q=ez((f-.86)/.14);return{x:lerp(-X0,X0,f2)*e,y:(i+f2)*FH,z:lerp(e>0?1.1:2.5,e>0?2.5:1.1,q),d:e,turn:f>.86?q:0}}
function stairs(hc,o={}){const top=o.top||100;G.d('box',0,(top*FH+4)/2-2,-6,13,top*FH+4,10,o.c||'#ff8a5c',2);
for(let i=Math.max(0,Math.floor(hc)-(o.span||5));i<Math.min(top,Math.floor(hc)+(o.span||7));i++){const e=i%2==0?1:-1,z=e>0?1.1:2.5;for(let k=0;k<12;k++){const u=(k+.5)/12;G.d('box',lerp(-X0,X0,u)*e,(i+(k+1)/12)*FH-.14,z,.66,.28,1.3,'#f7f2e6')}
G.push();G.t(0,(i+.5)*FH-.35,z);G.rz(e*Math.atan2(FH,2*X0));for(const q of[-.66,.66])G.d('box',0,0,q,8.1,.34,.08,'#e0352b');G.pop();
G.d('box',e*(X0+.85),(i+1)*FH-.14,1.8,1.7,.28,2.8,'#f7f2e6');G.d('box',e*(X0+1.65),(i+1)*FH+.5,1.8,.08,1.1,2.8,'#ffd21f');
if(o.sign!==0&&i%1==0&&(o.nums?i>=o.nums:0))G.label(i==top-1?2:3,e*(-X0+.5),(i)*FH+2.2,-.9,2,1)}
if(o.shaft!==0){const S=top*FH;for(const a of[-1,1])G.d('box',7.9+a*1.25,S/2,1.2,.16,S,.16,'#ffd21f');}}
const heroOn=(h,t,e={})=>{const p=sp(h);hero({x:p.x,y:p.y,z:p.z,r:p.turn?lerp(p.d,-p.d,p.turn)*1.1:p.d*1.1,ph:t*11,amp:.95,lean:.28,mouth:.4+.4*Math.sin(t*10.1),sweat:t,brow:.6,...e});return p};
