const S=[
[3.6,t=>bg('#FFC83D','#FF9E5E','#E5703F')+[...Array(9)].map((_,i)=>{const p=(t*.55+i*.137)%1;return bill(70+i*118,520+p*900,i*40+t*90,.8)}).join('')
 +sh(330,1400,150)+sh(760,1400,160)+G(330,1395+bob(t),1.35,hero({eyes:'wide',mouth:'big',sweat:1,lx:12,l:[-125,-330],r:[125,-330]}))
 +G(750,1395+bob(t+.3),1.4,dog({glasses:1,eyes:'smug',lx:-8,wag:Math.sin(t*16),l:[-150,-280],r:[120,-150],case:1})+bill(-150,-300,-18,1.1))
 +cap(t,0,['¿Y si tu perro llevara','*5 AÑOS PAGANDO*','tu alquiler?'],300,80)],
[4.6,t=>bg('#BDEBFF','#E9FAFF','#D9A86C')+win(90,740)+sh(720,1400,150)+G(720,1395+bob(t,1.5,5),1.35,hero({eyes:t>2.4?'wide':'open',mouth:t>2.4?'o':'smile',lx:-14,ly:8,l:[-170,-200]}))
 +G(330,1100,1.25*back(t/.35),R(-170,-300,340,600,44,'#2b2f55',10)+R(-146,-262,292,500,20,'#eef2ff',5)+text(['CASERO'],0,-205,36,{c:'#5a6190',plain:1})+pop(t,.5,0,-90,R(-128,-74,256,150,24,'#c9f7c0',5)+text(['Gracias por','pagar *puntual*','todos los meses'],0,-26,26,{c:INK,k:'#0c8a4b',plain:1}))+pop(t,2.4,0,90,text(['*¿?*'],0,40,120,{})),-5)
 +(t<2.3?cap(t,.1,['Tu casero te escribe','*muy contento*'],320):cap(t,2.3,['Pero tú','*NUNCA has pagado*'],320))],
[4.8,t=>{const dx=t<1.5?0:ease((t-1.5)/2.9)*820;return bg('#1b2154','#39408a','#2c2a55')+win(730,690,1)+text(['3:00 AM'],240,790,62,{c:'#ff6b6b'})
 +R(20,1210,560,180,30,'#6a4bc4',9)+R(20,1050,46,340,20,'#8b5a34',9)+E(150,1190,110,50,'#fff',8)
 +G(150,1452,.95,`<g clip-path="inset(0)">${''}</g>`)+G(165,1170,1,G(0,368,1,hero({nolegs:1,eyes:t>2.2?'open':'closed',mouth:t>2.2?'wavy':'flat',lx:14,l:[-60,-150],r:[60,-150]})).replace('','') ,-8)
 +P('M56 1235q260 -70 530 0v235h-530z','#7f5fe0',9)+P('M56 1410h530v60h-530z','#8b5a34',9)
 +sh(470+dx,1420,130)+G(470+dx,1415,1.2,dog({glasses:1,tie:1,eyes:'open',lx:t<1.5?-16:14,walk:t<1.5?0:Math.sin(t*11),r:[110,-140],case:1,wag:Math.sin(t*9)}))
 +cap(t,.1,t<2.3?['Esa noche','*finges dormir*']:['Y tu perro sale','*con maletín*'],330)}],
[3.8,t=>{const z=1+t*.03;return bg('#1f2a66','#5661b8','#3b3d6e')+`<g transform="translate(540 1390) scale(${z}) translate(-540 -1390)">`+R(420,640,580,750,18,'#e8dcc0',10)+P('M390 650L710 480L1030 650z','#cdbb92',10)+[470,630,790,920].map(x=>R(x-18,800,50,590,10,'#fff6df',8)).join('')+R(500,680,420,90,12,'#1fb56a',8)+text(['*BANCO*'],710,748,68)+R(660,1130,110,260,12,'#4a3a2a',8)+'</g>'
 +G(715-0,1400,ease(1-t*.12)*.55+.25,dog({glasses:1,walk:Math.sin(t*11),case:1,wag:Math.sin(t*9)}))
 +P('M40 1400q-10 -190 110 -200q50 -80 130 -10q120 0 100 210z','#2f8f4e',9)+G(200,1560,1.05,hero({nolegs:1,eyes:'wide',mouth:'o',lx:14,tilt:6,l:[-60,-150],r:[60,-150]}))+P('M20 1430q30 -110 120 -80q60 -60 130 10q100 -30 130 70v60h-380z','#3aa85d',9)
 +cap(t,.1,['Lo sigues... hasta','*EL BANCO*'],320)}],
[4.4,t=>bg('#7ee0c8','#d6fff3','#8d5a3b')+R(120,640,300,220,14,'#fff',9)+P('M150 820l70 -70l60 40l100 -110','none',12)
 +G(540,1330,1.55,dog({nolegs:1,glasses:1,eyes:t>1.7?'smug':'open',talk:talk(t,2,3.6),l:[-130,-150],r:[130,-150],tilt:bob(t,1,2)}))
 +R(100,1180,880,250,26,'#a9683d',10)+R(300,1235,480,120,16,'#ffd24a',8)+text(['GERENTE'],540,1320,76,{c:INK,plain:1})
 +(t<2?cap(t,.1,['No es cliente.','*Es EL GERENTE*'],320):bub(t,2,540,400,800,['Llegas tarde.','*Siéntate.*'],0,78))],
[6,t=>bg('#7ee0c8','#d6fff3','#8d5a3b')+G(800,1400,1.15,dog({nolegs:1,glasses:1,eyes:'smug',lx:-10,talk:talk(t,.2,1.6),l:[-150,-190],r:[120,-130]}))
 +G(230,1400,1.1,hero({nolegs:1,eyes:t>2?'wide':'open',mouth:t>2?'wavy':'flat',lx:14,ly:6,sweat:t>2,r:[130,-150]}))+R(20,1240,1040,200,26,'#a9683d',10)
 +pop(t,.3,540,620,R(-370,-215,740,430,20,'#fffdf2',10)+text(['CONTRATO'],0,-138,58,{c:INK,plain:1})
  +(t>1?text(['1. Dos paseos al día'],-320,-58,46,{a:'start',c:INK,plain:1}):'')+(t>2.2?text(['2. Nada de pienso barato'],-320,20,46,{a:'start',c:INK,plain:1}):'')+(t>3.5?text(['3. *El sofá es mío*'],-320,98,46,{a:'start',c:INK,k:'#d6263f',plain:1}):'')+(t>4.7?P(`M110 170q30 -60 60 0t60 -10t70 10`,'none',8):''),-2)
 +cap(t,.05,['Tiene *condiciones*'],300)],
[5,t=>{const up=ease((t-1.5)/.4),pet=t>2.7?bob(t,3,14):0;return bg('#FFB3C7','#FFE6D2','#d98a6a')+sh(320,1400,150)+sh(760,1400,160)
 +G(320,1395,1.35,hero({eyes:t>2.7?'happy':t>1.5?'wide':'open',mouth:t>2.7?'smile':'wavy',lx:14,r:[105+up*75,-130-up*90],tilt:t>2.7?bob(t,3,5):0}))
 +G(760,1395,1.4,dog({glasses:1,eyes:t>2.7?'smug':'open',lx:-12,talk:talk(t,.2,1.1)+talk(t,2.7,3.6),l:t>2.7?[-245,-440+pet]:[-110-up*50,-140-up*80],wag:Math.sin(t*16)}))
 +(t<1.5?bub(t,.1,620,480,720,['Trato hecho.','*Dame la pata.*'],110,72):t<2.7?cap(t,1.5,['Y tú...','*SE LA DAS*'],340,100):bub(t,2.7,620,480,660,['*Buen chico.*'],110,86))}],
[5.4,t=>bg('#BDEBFF','#E9FAFF','#D9A86C')+win(90,740)+sh(330,1400,150)+G(330,1395+bob(t,1.5,5),1.35,hero({eyes:t>1.4?'wide':'happy',mouth:t>1.4?'big':'smile',lx:14,sweat:t>1.4}))
 +(t>1.1?G(780+(1-back((t-1.1)/.4))*500,1395,1.35,cat({talk:talk(t,1.6,2.9),lx:-8})+G(-150,-190,1,R(-70,-100,140,180,10,'#fffdf2',7)+text(['LUZ'],0,-45,42,{c:INK,plain:1})+text(['$$$'],0,25,48,{c:'#d6263f',plain:1}),-8)):'')
 +(t<1.5?cap(t,.05,['Llegas a casa','*más tranquilo*'],320):t<3.5?bub(t,1.5,560,470,880,['Bien. Ahora hablemos','*de la luz.*'],190,70):cap(t,3.5,['*¿PARTE 2?*','Tu gato espera'],330,104))]
];
