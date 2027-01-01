const W=1080,H=1920;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;
const gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true});
const out=document.getElementById('o');out.width=W;out.height=H;const c2=out.getContext('2d');
// ---- math
const mul=(a,b)=>{const r=new Float32Array(16);for(let c=0;c<4;c++)for(let i=0;i<4;i++)r[c*4+i]=a[i]*b[c*4]+a[4+i]*b[c*4+1]+a[8+i]*b[c*4+2]+a[12+i]*b[c*4+3];return r};
const I=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,t,u=[0,1,0]){const z=norm(sub(e,t)),x=norm(cross(u,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}
function persp(f,a,n,r){const q=1/Math.tan(f/2);return new Float32Array([q/a,0,0,0,0,q,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])}
function ortho(s,n,f){return new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1])}
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>(h.length==4&&(h='#'+[...h.slice(1)].map(x=>x+x).join('')),[1,3,5]).map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));const HC={};const col=h=>HC[h]||(HC[h]=hex(h));
// ---- meshes: box, rbox, sphere, cyl, cone, quad
function grid(fn,nu,nv){const v=[];for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const p=[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]];for(const[a,b]of p)v.push(...fn(a/nu,b/nv))}return v}
const M={};
M.box=(()=>{const v=[];for(const[n,u,w]of[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]])for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])v.push(...n.map((x,i)=>.5*(x+a*u[i]+b*w[i])),...n);return v})();
const sgnp=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
const se=(p)=>grid((u,v)=>{const a=-u*2*Math.PI,b=(v-.5)*Math.PI,cb=Math.cos(b),sb=Math.sin(b),q=2-p;return[.5*sgnp(cb,p)*sgnp(Math.cos(a),p),.5*sgnp(sb,p),.5*sgnp(cb,p)*sgnp(Math.sin(a),p),...norm([sgnp(cb,q)*sgnp(Math.cos(a),q),sgnp(sb,q),sgnp(cb,q)*sgnp(Math.sin(a),q)].map(x=>x+1e-9))]},28,16);
M.rbox=se(.28);M.sph=se(1);
const cyl=(t)=>{const v=grid((u,w)=>{const a=-u*2*Math.PI,r=.5*lerp(1,t,w);return[r*Math.cos(a),w-.5,r*Math.sin(a),...norm([Math.cos(a),.5*(1-t),Math.sin(a)])]},18,1);for(const[y,n,r]of[[.5,1,.5*t],[-.5,-1,.5]])for(let i=0;i<18;i++){const a=i/18*6.28318,b=(i+1)/18*6.28318;const P=[[0,y,0],[r*Math.cos(b),y,r*Math.sin(b)],[r*Math.cos(a),y,r*Math.sin(a)]];for(const p of P)v.push(...p,0,n,0)}return v};
M.cyl=cyl(1);M.cone=cyl(0.02);M.quad=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].flatMap(([a,b])=>[a/2,b/2,0,0,0,1]);
const B={};for(const k in M){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(M[k]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let i=0;i<5;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(2+i,1)}B[k]={vao,ib,n:M[k].length/6,d:[]}}
// ---- shaders
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}}
const AT='layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in mat4 IM;layout(location=6)in vec4 C;';
const pS=prog(AT+'uniform mat4 VP;void main(){gl_Position=VP*IM*vec4(P,1.);}','out vec4 o;void main(){o=vec4(1.);}');
const pM=prog(AT+`uniform mat4 VP,SP;out vec3 w,n,l,s;out vec4 c,sh;out vec3 ln;void main(){vec4 p=IM*vec4(P,1.);w=p.xyz;vec3 sc=vec3(length(IM[0].xyz),length(IM[1].xyz),length(IM[2].xyz));n=mat3(IM)*(N/(sc*sc));l=P;s=sc;ln=N;c=C;sh=SP*p;gl_Position=VP*p;}`,
`in vec3 w,n,l,s;in vec4 c,sh;in vec3 ln;out vec4 o;uniform vec3 eye,sunD,sunC,skyC,gndC,fogC;uniform float pow_,fogD;uniform highp sampler2DShadow S;uniform sampler2D T;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){vec3 N=normalize(n);vec3 a=c.rgb;float em=0.;int m=int(c.a+.5);
if(m==4){vec4 t=texture(T,vec2(l.x+.5,(c.r*255.+.5-l.y)/16.));if(t.a<.5)discard;o=vec4(pow(t.rgb,vec3(1.)),1.);return;}
if(m==2&&abs(ln.y)<.5){float ux=abs(ln.x)>.5?l.z*s.z:l.x*s.x;float wd=abs(ln.x)>.5?s.z:s.x;float nx=max(1.,floor(wd/2.2));vec2 g=vec2((ux/wd+.5)*nx,(l.y+.5)*s.y/3.);vec2 f=fract(g),id=floor(g);vec2 b=smoothstep(vec2(.2,.24),vec2(.24,.28),f)*smoothstep(vec2(.2,.2),vec2(.24,.24),1.-f);float k=b.x*b.y;float r=h(id+floor(c.rg*91.+.5));vec3 win=mix(vec3(.10,.2,.33),vec3(.35,.62,.85),.35+.5*f.y);a=mix(a,win,k);if(k>.5&&r>.45)em=pow_;if(em>0.)a=mix(a,vec3(1.,.72,.3),.75);}
if(m==1)em=1.;if(m==3)em=pow_;
vec3 q=sh.xyz*.5+.5;float nl=dot(N,sunD),sd=0.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sd+=texture(S,vec3(q.xy+vec2(i,j)*1.1/2048.,q.z-.0012-.002*(1.-max(nl,0.))));sd/=9.;}else sd=1.;
vec3 L=sunC*max(nl,0.)*sd+mix(gndC,skyC,N.y*.5+.5);vec3 V=normalize(eye-w);L+=skyC*.35*pow(1.-max(dot(V,N),0.),3.);
vec3 r=a*mix(L,vec3(1.25),em);float d=length(eye-w);r=mix(r,fogC,1.-exp(-pow(d*fogD,1.6)));
r=r*(1.+r*.12)/(1.+r*.35);o=vec4(pow(r,vec3(1./2.2)),1.);}`);
const pK=prog('layout(location=0)in vec3 P;out vec2 v;void main(){v=P.xy+.5;gl_Position=vec4(P.xy*2.,.9999,1.);}','in vec2 v;out vec4 o;uniform vec3 a,b;uniform float st;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=mix(b,a,pow(v.y,.8));vec2 g=v*vec2(40.,70.);float s=step(.985,h(floor(g)))*smoothstep(.22,.05,length(fract(g)-.5));o=vec4(pow(c,vec3(1./2.2))+s*st,1.);}');
const SS=2048,st=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SS,SS);for(const[a,b]of[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,st,0);
const LAB=['ESCALERAS','ASCENSOR','100','99','?','!','98','TITO','1','2','ALCALDÍA','PAN','CAFÉ','—','—','—'],BG={0:'#1f9d55',1:'#e0352b',2:'#17223b',3:'#17223b',6:'#17223b',7:'#e0352b',10:'#22356b',11:'#c2571a',12:'#6b3f22'};
const tx=gl.createTexture();function atlas(){const c=document.createElement('canvas');c.width=1024;c.height=4096;const x=c.getContext('2d');LAB.forEach((s,i)=>{if(BG[i]){x.fillStyle=BG[i];x.beginPath();x.roundRect(6,i*256+6,1012,244,40);x.fill();x.lineWidth=12;x.strokeStyle='#fff';x.stroke()}x.fillStyle=BG[i]?'#fff':'#ffd21f';x.font='900 190px Mont';x.textAlign='center';x.textBaseline='middle';const w=x.measureText(s).width;x.save();x.translate(512,i*256+134);x.scale(Math.min(BG[i]?1:3.2,930/w),1);if(!BG[i]){x.lineWidth=16;x.strokeStyle='#17223b';x.strokeText(s,0,0)}x.fillText(s,0,0);x.restore()});gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
// ---- draw API
let m=I();const stk=[];
const G={push(){stk.push(m)},pop(){m=stk.pop()},t(x,y,z){const a=I();a[12]=x;a[13]=y;a[14]=z;m=mul(m,a)},rx(r){const a=I(),c=Math.cos(r),s=Math.sin(r);a[5]=c;a[6]=s;a[9]=-s;a[10]=c;m=mul(m,a)},ry(r){const a=I(),c=Math.cos(r),s=Math.sin(r);a[0]=c;a[2]=-s;a[8]=s;a[10]=c;m=mul(m,a)},rz(r){const a=I(),c=Math.cos(r),s=Math.sin(r);a[0]=c;a[1]=s;a[4]=-s;a[5]=c;m=mul(m,a)},s(x,y=x,z=x){const a=I();a[0]=x;a[5]=y;a[10]=z;m=mul(m,a)},
d(k,x,y,z,w,h,d,c,mat=0){const a=new Float32Array(16);for(let i=0;i<4;i++){a[i]=m[i]*w;a[4+i]=m[4+i]*h;a[8+i]=m[8+i]*d;a[12+i]=m[i]*x+m[4+i]*y+m[8+i]*z+m[12+i]}const q=typeof c=='string'?col(c):c;B[k].d.push(...a,q[0],q[1],q[2],mat)},
label(i,x,y,z,w,h){G.d('quad',x,y,z,w,h,1,[i/255,0,0],4)}};
const DAY={sunD:norm([.5,.75,.95]),sunC:[1.75,1.55,1.25],sky:[.62,.75,1],gnd:[.42,.40,.38],fog:col('#a9dcff'),a:col('#2f8fe8'),b:col('#c4ecff'),pow:0,fd:.0055,st:0};
const DUSK={sunD:norm([-.5,.55,.75]),sunC:[1.9,1.05,.55],sky:[.62,.52,.8],gnd:[.45,.3,.35],fog:col('#ffb787'),a:col('#5b4fb0'),b:col('#ffb26b'),pow:.9,fd:.006,st:0};
const NIGHT={sunD:norm([.4,.8,.7]),sunC:[.42,.55,1.0],sky:[.2,.27,.55],gnd:[.1,.12,.24],fog:col('#16224d'),a:col('#070d2b'),b:col('#22336f'),pow:0,fd:.008,st:.8};
const mixE=(A,Z,t)=>{const r={};for(const k in A)r[k]=Array.isArray(A[k])?A[k].map((x,i)=>lerp(x,Z[k][i],t)):lerp(A[k],Z[k],t);return r};
function flush(cam,env,shS=22){const sunD=norm(env.sunD),tg=cam.t,se_=[0,1,2].map(i=>tg[i]+sunD[i]*80),SP=mul(ortho(shS,1,180),look(se_,tg)),VP=mul(persp(cam.f*Math.PI/180,W/H,.1,500),look(cam.e,cam.t,[Math.sin(cam.r||0),Math.cos(cam.r||0),0]));
for(const k in B){const b=B[k];b.c=b.d.length/20;gl.bindBuffer(gl.ARRAY_BUFFER,b.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.d),gl.DYNAMIC_DRAW);b.d=[]}
gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SS,SS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(pS.p);gl.uniformMatrix4fv(pS.u.VP,false,SP);for(const k in B){if(k=='quad'||!B[k].c)continue;gl.bindVertexArray(B[k].vao);gl.drawArraysInstanced(gl.TRIANGLES,0,B[k].n,B[k].c)}
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
gl.useProgram(pM.p);const u=pM.u;gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.SP,false,SP);gl.uniform3fv(u.eye,cam.e);gl.uniform3fv(u.sunD,sunD);gl.uniform3fv(u.sunC,env.sunC);gl.uniform3fv(u.skyC,env.sky);gl.uniform3fv(u.gndC,env.gnd);gl.uniform3fv(u.fogC,env.fog);gl.uniform1f(u.pow_,env.pow);gl.uniform1f(u.fogD,env.fd);
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,st);gl.uniform1i(u.S,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform1i(u.T,1);
for(const k in B){if(!B[k].c)continue;gl.bindVertexArray(B[k].vao);gl.drawArraysInstanced(gl.TRIANGLES,0,B[k].n,B[k].c)}
gl.depthFunc(gl.LEQUAL);gl.useProgram(pK.p);gl.uniform3fv(pK.u.a,env.a);gl.uniform3fv(pK.u.b,env.b);gl.uniform1f(pK.u.st,env.st);gl.bindVertexArray(B.quad.vao);gl.drawArrays(gl.TRIANGLES,0,6)}
