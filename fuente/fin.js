var DUR=S.reduce((a,s)=>a+s[0],0);
function frame(T){let i=0,t=T;while(i<S.length-1&&t>=S[i][0]){t-=S[i][0];i++}const k=1+.05*Math.pow(1-Math.min(1,t/.25),2);
 document.getElementById('v').innerHTML=`<g transform="translate(540 960) scale(${k}) translate(-540 -960)">${S[i][1](t)}</g>`}
