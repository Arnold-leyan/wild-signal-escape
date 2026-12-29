(()=>{function gd(i,t,e){if(!e)return"\u6CBF\u7DDA\u524D\u5F80\u4E0B\u4E00\u683C";if(e.hold>0)return"\u505C\u7A69 "+Math.floor(e.hold*100)+"%";let n=i.x-t.x,s=i.z-t.z;if(Math.hypot(n,s)>6)return"\u9760\u8FD1\u8ECA\u683C\uFF0C\u6E1B\u901F\u5C0D\u6E96";if(Math.abs(i.v)>5)return"\u6E1B\u901F\uFF0C\u6E96\u5099\u505C\u8ECA";let r=Math.atan2(Math.sin(i.a-t.a),Math.cos(i.a-t.a));if(Math.abs(r)>Math.PI*.75)return"\u8ECA\u982D\u53CD\u5411\uFF0C\u8ACB\u6389\u982D";if(e.angle>Math.PI/18+1e-9)return(r>0?"\u8ECA\u982D\u5411\u5DE6":"\u8ECA\u982D\u5411\u53F3")+" "+Math.round(e.angle*180/Math.PI)+"\xB0";let o=n*Math.cos(t.a)+s*Math.sin(t.a),a=s*Math.cos(t.a)-n*Math.sin(t.a),c=l=>Math.abs(l).toFixed(1)+"m";return Math.abs(o)>.18&&Math.abs(o)/.81>=Math.abs(a)/1.1?(o>0?"\u8ECA\u8EAB\u5F80\u5DE6 ":"\u8ECA\u8EAB\u5F80\u53F3 ")+c(o):Math.abs(a)>.18?(a>0?"\u5F80\u524D ":"\u5012\u9000 ")+c(a):"\u5DF2\u7F6E\u4E2D\uFF0C\u505C\u7A69 1 \u79D2"}function xd(i,t,e,n){let s=i.tour;if(!s||s.finished||i.status!=="play"||!(n>0))return;if(s.wait>0){s.wait=Math.max(0,s.wait-n),s.wait||(s.i++,s.result=null,i.parkState=void 0);return}if(i.walk){i.parkState=void 0,s.result=null;return}let r=t[s.i];if(Math.hypot(i.x-r.x,i.z-r.z)>14){i.parkState=void 0,s.result=null;return}let o=s.result=e(i,r,n);if(o.done)return s.points.push(o.score),s.total+=o.score,s.i+1===t.length?s.finished=!0:s.wait=2,{total:s.total,score:o.score,finished:s.finished}}function vd(i){i.parkState=void 0,i.tour={points:[],total:0,i:0,wait:0,finished:!1,result:null}}var sa=[{x:90,z:80,a:0},{x:60,z:90,a:-Math.PI/2},{x:30,z:60,a:0}];var yd=Math.PI/18,ra=1e-9;function _d(i,t,e){let n=i.x-t.x,s=i.z-t.z,r=Math.cos(t.a),o=Math.sin(t.a),a=n*r+s*o,c=s*r-n*o,l=i.a-t.a,h=Math.cos(l),u=Math.sin(l),d=Math.abs(Math.atan2(u,h)),f=!0;for(let E of[-1.09,1.09])for(let S of[-2.3,2.3])Math.abs(a+E*h-S*u)<=1.9+ra&&Math.abs(c+E*u+S*h)<=3.4+ra||(f=!1);let g=d<=yd+ra,x=i.parkState,m=x&&x.x===t.x&&x.z===t.z&&x.a===t.a,p=m&&(x.cx!==i.x||x.cz!==i.z||x.ca!==i.a),v=i.v===0&&!p&&!i.walk,_=0;f&&g&&v&&(_=(m?x.hold:0)+(Number.isFinite(e)&&e>0?e:0),_>=1-ra&&(_=1)),i.parkState={x:t.x,z:t.z,a:t.a,cx:i.x,cz:i.z,ca:i.a,hold:_};let y=_===1,M=Math.hypot(a/(1.9-1.09),c/(3.4-2.3)),b=f&&g?Math.round(100-30*Math.min(1,M)-30*d/yd-10*(1-_)):0,A=y?"\u505C\u8ECA\u5B8C\u6210":i.walk?"\u8ACB\u56DE\u5230\u8ECA\u4E0A":f?g?v?"\u4FDD\u6301\u975C\u6B62 1 \u79D2":"\u8ACB\u5B8C\u5168\u505C\u8ECA":"\u8ECA\u982D\u8ACB\u5C0D\u6E96\u7BAD\u982D":"\u8ACB\u5C07\u8ECA\u8EAB\u5B8C\u5168\u505C\u5165\u683C\u5167";return{inside:f,angle:d,hold:_,done:y,score:y?b:Math.min(b,99),hint:A}}var ei=["\u6D6A\u82B1\u5496\u5561","\u9ED1\u81A0\u5531\u7247","\u843D\u65E5\u6232\u9662"].map((i,t)=>({name:i,id:t,x:8.85+60*(t-1),z:19.2,color:[4456430,16726123,16764790][t]})),oa=i=>ei.filter(t=>i&1<<t.id).length;function Md(i,t){let e=i.walk&&ei.find(n=>Math.hypot(n.x-i.walk.x,n.z-i.walk.z)<.95);if(!e||Math.abs(i.walk.v)>1||i.stamps&1<<e.id){i.stand=0,i.shop=null;return}if(i.shop!==e&&(i.shop=e,i.stand=0),i.stand+=t,!(i.stand<.7-1e-8))return i.stamps|=1<<e.id,i.stand=0,i.shop=null,i.boost=1,e.name+" "+oa(i.stamps)+"/3\uFF5C\u6C2E\u6C23\u88DC\u6EFF"}function aa(i,t,e=!1){let n=i.walk;if(!e||!n||!t?.up||t.down||t.boost||t.brake)return t;let s=t.power==null?3.5:7*t.power,r=t.turn??(t.right?1:0)-(t.left?1:0);if(!(s>0&&s<=3.5&&n.v>=0&&n.v<=3.500001&&Math.abs(r)<.15))return t;let o=Math.cos(n.a),a=Math.sin(n.a);if(!(o>.75))return t;for(let c of ei){let l=c.x-n.x,h=n.z-c.z,u=Math.hypot(l,h);if(!(h>0&&u>.95&&u<=6))continue;let d=Math.atan2(l*o-h*a,h*o+l*a);if(!(Math.abs(d)<Math.PI/10&&Math.abs(l-h*a/o)<1.65))continue;let f=1-Math.abs(r)/.15,g=Math.max(-.08,Math.min(.08,d*.8))*f;return Math.abs(g)<.004?t:{...t,turn:r+g}}return t}function bd(i,t){if(t>=18.65&&t<22&&Math.abs(i-60*Math.round(i/60)-8.85)<2.1)return!0;let e=n=>Math.abs(n-60*Math.round(n/60));return Math.max(Math.abs(i),Math.abs(t))<=98&&(e(i)>=22||e(t)>=22)}function wd(i){let t=Math.cos(i.a),e=Math.sin(i.a);return(n,s)=>{let r=n-i.x,o=s-i.z;return bd(n,s)&&(Math.abs(r*t+o*e)>=1.65||Math.abs(r*e-o*t)>=2.75)}}function Sd(i){if(i.walk)return Math.hypot(i.walk.x-i.x,i.walk.z-i.z)>4.5?"\u9760\u8FD1\u8ECA\u8F1B\u624D\u80FD\u4E0A\u8ECA":(i.walk=null,i.v=0,"\u5DF2\u4E0A\u8ECA");if(Math.abs(i.v)>1.5)return"\u8ACB\u5148\u6E1B\u901F\u505C\u8ECA";let t=wd(i);for(let e of[i.a-Math.PI/2,i.a+Math.PI/2,i.a+Math.PI,i.a,0,Math.PI/2,Math.PI,-Math.PI/2]){let n=e===i.a-Math.PI/2||e===i.a+Math.PI/2?2.3:3.4,s=i.x+n*Math.sin(e),r=i.z-n*Math.cos(e);if(!(!t(s,r)||!bd((s+i.x)/2,(r+i.z)/2)))return i.walk={x:s,z:r,a:i.a,v:0},i.v=i.slip=i.steer=0,i.nitro=i.drifting=!1,"\u5DF2\u4E0B\u8ECA\uFF0C\u9760\u8FD1\u8ECA\u8F1B\u53EF\u4E0A\u8ECA"}return"\u7A7A\u9593\u4E0D\u8DB3\uFF0C\u8ACB\u63DB\u500B\u4F4D\u7F6E"}function ca(i,t,e){let n=i.walk;if(!n||!Number.isFinite(e)||e<=0)return;let s=wd(i),r=t.turn??(t.right?1:0)-(t.left?1:0),o=((t.up?1:0)-(t.down?1:0))*(t.power==null?t.boost?7:3.5:t.boost?7:7*t.power),a=Math.ceil(e*60),c=e/a;for(let l=0;l<a;l++){n.a+=r*2.7*c;let h=n.x+Math.sin(n.a)*o*c,u=n.z-Math.cos(n.a)*o*c,d=n.x,f=n.z;s(h,n.z)&&(n.x=h),s(n.x,u)&&(n.z=u),n.v=Math.sign(o)*Math.hypot(n.x-d,n.z-f)/c}}function Td(i,t,e,n,s=!1,r=!1){let o=i.walk;if(!o||!t||![t.dx,t.dy,e,n].every(Number.isFinite)||n<=0)return!1;let a=Math.hypot(t.dx,t.dy);if(a<=.15)return o.v=0,!0;let c=Math.min(1,(a-.15)/.85),l=e+Math.atan2(t.dx,t.dy),h=o.a,u=Math.atan2(Math.sin(l-h),Math.cos(l-h));return o.a=l,ca(i,aa(i,{up:!0,turn:0,power:c,boost:s},r),n),o.a=h+u*-Math.expm1(-14*n),!0}function Ad(i,t){let e=null,n,s,r,o=null,a=0,c=0,l=0;i.style.touchAction="none";function h(){e=null,o=null,a=c=l=0}i.addEventListener("pointerdown",u=>{!t()||e!==null||u.button!==0||(e=u.pointerId,n=u.clientX,s=u.clientY,r=0,i.setPointerCapture(e))}),i.addEventListener("pointermove",u=>{if(u.pointerId!==e)return;let d=u.clientX-n,f=u.clientY-s;if(n=u.clientX,s=u.clientY,r+=Math.hypot(d,f),r<4)return;let g=c-d*Math.PI/Math.max(160,Math.min(450,i.clientWidth*.45));c=Math.atan2(Math.sin(g),Math.cos(g)),l=Math.min(.85,Math.max(-.32,l+f*1.4/Math.max(260,i.clientHeight)))});for(let u of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(u,d=>{e===d.pointerId&&(e=null,a=.7,u==="pointerup"&&r<6?o&&d.timeStamp-o.t<340&&Math.hypot(n-o.x,s-o.y)<32?h():o={x:n,y:s,t:d.timeStamp}:o=null)});return{reset:h,update(u,d){if(e===null&&Math.abs(d)>.45&&(a=Math.max(0,a-u),!a)){let f=Math.exp(-5*u);c*=f,l*=f}return{yaw:c,tilt:l,dragging:e!==null}}}}var zi=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],g=n[8],x=s[0],m=s[1],p=s[2],v=s[3],_=s[4],y=s[5],M=s[6],b=s[7],A=s[8];return r[0]=o*x+a*v+c*M,r[1]=o*m+a*_+c*b,r[2]=o*p+a*y+c*A,r[3]=l*x+h*v+u*M,r[4]=l*m+h*_+u*b,r[5]=l*p+h*y+u*A,r[6]=d*x+f*v+g*M,r[7]=d*m+f*_+g*b,r[8]=d*p+f*y+g*A,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+s*o]===0){for(a=o+1;a<l;a++)if(r[o+s*a]!==0){h=u;do d=u-h,r[d+s*o]+=r[d+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<l;a++){let f=r[o+s*a]/r[o+s*o];h=u;do d=u-h,r[d+s*a]=d<=o?0:r[d+s*a]-r[d+s*o]*f;while(--h)}}while(--c);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=M0,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,s[r+n*r]===0){for(o=r+1;o<c;o++)if(s[r+n*o]!==0){l=h;do u=h-l,s[u+n*r]+=s[u+n*o];while(--l);break}}if(s[r+n*r]!==0)for(o=r+1;o<c;o++){let d=s[r+n*o]/s[r+n*r];l=h;do u=h-l,s[u+n*o]=u<=r?0:s[u+n*o]-s[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=s[r+n*o]/s[r+n*r];l=n;do u=n-l,s[u+n*o]=s[u+n*o]-s[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/s[r+n*r];l=n;do u=n-l,s[u+n*r]=s[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=s[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,c=s+s,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,g=s*c,x=r*o,m=r*a,p=r*c,v=this.elements;return v[0]=1-(d+g),v[1]=h-p,v[2]=u+m,v[3]=h+p,v[4]=1-(l+g),v[5]=f-x,v[6]=u-m,v[7]=f+x,v[8]=1-(l+d),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},M0=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*s,e.y=c*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new zi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=b0,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=w0;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Ed),Ed.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var b0=new C,w0=new C,Ed=new C,yn=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,Cd),l=Cd),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),s.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Rd,s=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Rd,s=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,c=(this.upperBound.x-n.x)*s,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),g=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(g<0||f>g)}},Cd=new C,Rd=[new C,new C,new C,new C,new C,new C,new C,new C],pa=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},ma=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},an=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=S0,s=T0;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+s*l-r*c,e.y=s*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-s*a,e.w=o*h-n*a-s*c-r*l,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*s,u=l*s+c*n-o*r,d=l*r+o*s-a*n,f=-o*n-a*s-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),s=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),s=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):s==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):s==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):s==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):s==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):s==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,g,x,m;return f=s*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),g=Math.sin(d),x=Math.sin((1-e)*d)/g,m=Math.sin(e*d)/g):(x=1-e,m=e),n.x=x*s+m*c,n.y=x*r+m*l,n.z=x*o+m*h,n.w=x*a+m*u,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return s.x+=d*(r*u+o*h-a*l),s.y+=d*(o*u+a*c-r*h),s.z+=d*(a*u+r*l-o*c),s.w+=d*(-r*c-o*l-a*h),s}},S0=new C,T0=new C,A0={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Rt=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Rt.idCounter=0;Rt.types=A0;var pe=class i{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new an,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),n.vsub(t,s),e.conjugate(Id),Id.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new C),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},Id=new an,Kl=class i extends Rt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:Rt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new C;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,c,l){let h=new C,u=-1,d=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),r.vmult(h,h);let x=h.dot(o);x>d&&(d=x,u=g)}let f=[];for(let g=0;g<n.faces[u].length;g++){let x=n.vertices[n.faces[u][g]],m=new C;m.copy(x),r.vmult(m,m),s.vadd(m,m),f.push(m)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,s,r,o,a,c){let l=new C,h=new C,u=new C,d=new C,f=new C,g=new C,x=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){n.vmult(m.uniqueAxes[p],l);let v=m.testSepAxis(l,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(l))}else{let p=a?a.length:m.faces.length;for(let v=0;v<p;v++){let _=a?a[v]:v;l.copy(m.faceNormals[_]),n.vmult(l,l);let y=m.testSepAxis(l,t,e,n,s,r);if(y===!1)return!1;y<x&&(x=y,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let v=m.testSepAxis(h,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let v=0;v<p;v++){let _=c?c[v]:v;h.copy(t.faceNormals[_]),r.vmult(h,h);let y=m.testSepAxis(h,t,e,n,s,r);if(y===!1)return!1;y<x&&(x=y,o.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){n.vmult(m.uniqueEdges[p],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],f),d.cross(f,g),!g.almostZero()){g.normalize();let _=m.testSepAxis(g,t,e,n,s,r);if(_===!1)return!1;_<x&&(x=_,o.copy(g))}}return s.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,Xl),i.project(e,t,r,o,Yl);let c=Xl[0],l=Xl[1],h=Yl[0],u=Yl[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new C,s=new C;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let c=new C,l=new C,h=new C,u=new C,d=new C,f=new C,g=new C,x=new C,m=this,p=[],v=s,_=p,y=-1,M=Number.MAX_VALUE;for(let w=0;w<m.faces.length;w++){c.copy(m.faceNormals[w]),n.vmult(c,c);let P=c.dot(t);P<M&&(M=P,y=w)}if(y<0)return;let b=m.faces[y];b.connectedFaces=[];for(let w=0;w<m.faces.length;w++)for(let P=0;P<m.faces[w].length;P++)b.indexOf(m.faces[w][P])!==-1&&w!==y&&b.connectedFaces.indexOf(w)===-1&&b.connectedFaces.push(w);let A=b.length;for(let w=0;w<A;w++){let P=m.vertices[b[w]],z=m.vertices[b[(w+1)%A]];P.vsub(z,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[y]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(P),n.vmult(f,f),e.vadd(f,f);let F=b.connectedFaces[w];g.copy(this.faceNormals[F]);let D=this.getPlaneConstantOfFace(F);x.copy(g),n.vmult(x,x);let N=D-x.dot(e);for(this.clipFaceAgainstPlane(v,_,x,N);v.length;)v.shift();for(;_.length;)v.push(_.shift())}g.copy(this.faceNormals[y]);let E=this.getPlaneConstantOfFace(y);x.copy(g),n.vmult(x,x);let S=E-x.dot(e);for(let w=0;w<v.length;w++){let P=x.dot(v[w])+S;if(P<=r&&(console.log(`clamped: depth=${P} to minDist=${r}`),P=r),P<=o){let z=v[w];if(P<=1e-6){let F={point:z,normal:x,depth:P};a.push(F)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+s;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+s,r<0)if(o<0){let u=new C;u.copy(l),e.push(u)}else{let u=new C;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new C;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,c,l,h,u,d=new C;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let g=d;(o===void 0||g.x<o)&&(o=g.x),(l===void 0||g.x>l)&&(l=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(c===void 0||g.z<c)&&(c=g.z),(u===void 0||g.z>u)&&(u=g.z)}n.set(o,a,c),s.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=s[a],l=e[n[a][0]],h=new C;t.vsub(l,h);let u=c.dot(h),d=new C;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=C0,c=0,l=0,h=R0,u=t.vertices;h.setZero(),pe.vectorToLocalFrame(n,s,e,a),pe.pointToLocalFrame(n,s,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let g=u[f].dot(a);g>c&&(c=g),g<l&&(l=g)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},Xl=[],Yl=[],E0=new C,C0=new C,R0=new C,Hs=class i extends Rt{constructor(t){super({type:Rt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=C,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],c=new Kl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)Ui.set(r[o][0],r[o][1],r[o][2]),e.vmult(Ui,Ui),t.vadd(Ui,Ui),n(Ui.x,Ui.y,Ui.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;ni[0].set(r.x,r.y,r.z),ni[1].set(-r.x,r.y,r.z),ni[2].set(-r.x,-r.y,r.z),ni[3].set(-r.x,-r.y,-r.z),ni[4].set(r.x,-r.y,-r.z),ni[5].set(r.x,r.y,-r.z),ni[6].set(-r.x,r.y,-r.z),ni[7].set(r.x,-r.y,r.z);let o=ni[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=ni[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>s.x&&(s.x=l),h>s.y&&(s.y=h),u>s.z&&(s.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Ui=new C,ni=[new C,new C,new C,new C,new C,new C,new C,new C],lh={DYNAMIC:1,STATIC:2,KINEMATIC:4},hh={AWAKE:0,SLEEPY:1,SLEEPING:2},Zt=class i extends ma{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new an,this.initQuaternion=new an,this.previousQuaternion=new an,this.interpolatedQuaternion=new an,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new zi,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new zi,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new yn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new C,r=new an;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>s&&(s=a+c)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=I0,o=P0,a=this.quaternion,c=this.aabb,l=L0;for(let h=0;h!==s;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=N0,s=F0;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=B0;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=U0,s=z0;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=O0;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=k0;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=V0,s=G0;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=H0;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Hs.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;s.x+=a.x*f*d.x,s.y+=a.y*f*d.y,s.z+=a.z*f*d.z;let g=u.elements,x=this.angularFactor,m=c.x*x.x,p=c.y*x.y,v=c.z*x.z;r.x+=t*(g[0]*m+g[1]*p+g[2]*v),r.y+=t*(g[3]*m+g[4]*p+g[5]*v),r.z+=t*(g[6]*m+g[7]*p+g[8]*v),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Zt.idCounter=0;Zt.COLLIDE_EVENT_NAME="collide";Zt.DYNAMIC=lh.DYNAMIC;Zt.STATIC=lh.STATIC;Zt.KINEMATIC=lh.KINEMATIC;Zt.AWAKE=hh.AWAKE;Zt.SLEEPY=hh.SLEEPY;Zt.SLEEPING=hh.SLEEPING;Zt.wakeupEvent={type:"wakeup"};Zt.sleepyEvent={type:"sleepy"};Zt.sleepEvent={type:"sleep"};var I0=new C,P0=new an,L0=new yn,N0=new zi,F0=new zi,D0=new zi,B0=new C,U0=new C,z0=new C,O0=new C,k0=new C,V0=new C,G0=new C,H0=new C,Ql=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Zt.STATIC)!==0||t.sleepState===Zt.SLEEPING)&&((e.type&Zt.STATIC)!==0||e.sleepState===Zt.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=W0;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=q0,s=X0,r=Y0,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=s[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(s[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},W0=new C;new C;new an;new C;var q0={keys:[]},X0=[],Y0=[];new C;var Lw=new C;new C;var th=class extends Ql{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=s[c],a=s[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Ws=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},Gd,Hd,Wd,qd,Xd,Yd,Zd,uh={CLOSEST:1,ANY:2,ALL:4};Gd=Rt.types.SPHERE;Hd=Rt.types.PLANE;Wd=Rt.types.BOX;qd=Rt.types.CYLINDER;Xd=Rt.types.CONVEXPOLYHEDRON;Yd=Rt.types.HEIGHTFIELD;Zd=Rt.types.TRIMESH;var In=class i{get[Gd](){return this._intersectSphere}get[Hd](){return this._intersectPlane}get[Wd](){return this._intersectBox}get[qd](){return this._intersectConvex}get[Xd](){return this._intersectConvex}get[Yd](){return this._intersectHeightfield}get[Zd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Ws,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new Ws,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Pd),Zl.length=0,t.broadphase.aabbQuery(t,Pd,Zl),this.intersectBodies(Zl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=Z0,r=$0;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(c,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(ug(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,c=this.direction,l=new C(0,0,1);e.vmult(l,l);let h=new C;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let g=new C,x=new C,m=new C;o.vsub(n,g);let p=-l.dot(g)/f;c.scale(p,x),o.vadd(x,m),this.reportIntersection(l,m,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=j0;o.from.copy(this.from),o.to.copy(this.to),pe.pointToLocalFrame(n,e,o.from,o.from),pe.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=J0,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new yn;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let g=l;g<u;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),pe.pointToWorldFrame(n,e,t.pillarOffset,la),this._intersectConvex(t.pillarConvex,e,la,s,r,Ld),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),pe.pointToWorldFrame(n,e,t.pillarOffset,la),this._intersectConvex(t.pillarConvex,e,la,s,r,Ld)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=K0,g=Q0;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,r,s,-1);else{let x=(-h-Math.sqrt(d))/(2*l),m=(-h+Math.sqrt(d))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=tg,c=Nd,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,g=this.from,x=this.to,m=g.distanceTo(x),p=l?l.length:h.length,v=this.result;for(let _=0;!v.shouldStop&&_<p;_++){let y=l?l[_]:_,M=h[y],b=d[y],A=e,E=n;c.copy(u[M[0]]),A.vmult(c,c),c.vadd(E,c),c.vsub(g,c),A.vmult(b,a);let S=f.dot(a);if(Math.abs(S)<this.precision)continue;let w=a.dot(c)/S;if(!(w<0)){f.scale(w,pn),pn.vadd(g,pn),zn.copy(u[M[0]]),A.vmult(zn,zn),E.vadd(zn,zn);for(let P=1;!v.shouldStop&&P<M.length-1;P++){ii.copy(u[M[P]]),si.copy(u[M[P+1]]),A.vmult(ii,ii),A.vmult(si,si),E.vadd(ii,ii),E.vadd(si,si);let z=pn.distanceTo(g);!(i.pointInTriangle(pn,zn,ii,si)||i.pointInTriangle(pn,ii,zn,si))||z>m||this.reportIntersection(a,pn,r,s,y)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=ig,c=lg,l=hg,h=Nd,u=sg,d=rg,f=og,g=cg,x=ag,m=t.indices;t.vertices;let p=this.from,v=this.to,_=this.direction;l.position.copy(n),l.quaternion.copy(e),pe.vectorToLocalFrame(n,e,_,u),pe.pointToLocalFrame(n,e,p,d),pe.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let y=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let M=0,b=c.length;!this.result.shouldStop&&M!==b;M++){let A=c[M];t.getNormal(A,a),t.getVertex(m[A*3],zn),zn.vsub(d,h);let E=u.dot(a),S=a.dot(h)/E;if(S<0)continue;u.scale(S,pn),pn.vadd(d,pn),t.getVertex(m[A*3+1],ii),t.getVertex(m[A*3+2],si);let w=pn.distanceSquared(d);!(i.pointInTriangle(pn,ii,zn,si)||i.pointInTriangle(pn,zn,ii,si))||w>y||(pe.vectorToWorldFrame(e,a,x),pe.pointToWorldFrame(n,e,pn,g),this.reportIntersection(x,g,r,s,A))}c.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,l.set(o,a,t,e,n,s,c),l.hasHit=!0,this.callback(l);break;case i.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,s,c));break;case i.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,s,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,hs),n.vsub(e,kr),t.vsub(e,$l);let r=hs.dot(hs),o=hs.dot(kr),a=hs.dot($l),c=kr.dot(kr),l=kr.dot($l),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};In.CLOSEST=uh.CLOSEST;In.ANY=uh.ANY;In.ALL=uh.ALL;var Pd=new yn,Zl=[],kr=new C,$l=new C,Z0=new C,$0=new an,pn=new C,zn=new C,ii=new C,si=new C;new C;new Ws;var Ld={faceList:[0]},la=new C,j0=new In,J0=[],K0=new C,Q0=new C,tg=new C,eg=new C,ng=new C,Nd=new C,ig=new C,sg=new C,rg=new C,og=new C,ag=new C,cg=new C;new yn;var lg=[],hg=new pe,hs=new C,ha=new C;function ug(i,t,e){e.vsub(i,hs);let n=hs.dot(t);return t.scale(n,ha),ha.vadd(i,ha),e.distanceTo(ha)}var ga=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},eh=class i{constructor(t,e,n){n===void 0&&(n={}),n=ga.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};eh.idCounter=0;var xa=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Wr=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new xa,this.jacobianElementB=new xa,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,c=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,c=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,c=s.torque,l=n.invMassSolve,h=s.invMassSolve;return r.scale(l,Fd),a.scale(h,Dd),n.invInertiaWorldSolve.vmult(o,Bd),s.invInertiaWorldSolve.vmult(c,Ud),t.multiplyVectors(Fd,Bd)+e.multiplyVectors(Dd,Ud)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,c=s.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,ua),l+=ua.dot(t.rotational),c.vmult(e.rotational,ua),l+=ua.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=dg;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Wr.idCounter=0;var Fd=new C,Dd=new C,Bd=new C,Ud=new C,ua=new C,dg=new C,nh=class extends Wr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,c=fg,l=pg,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let g=mg,x=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(x.spatial),c.negate(x.rotational),m.spatial.copy(p),m.rotational.copy(l),g.copy(r.position),g.vadd(a,g),g.vsub(s.position,g),g.vsub(o,g);let v=p.dot(g),_=this.restitution+1,y=_*d.dot(p)-_*h.dot(p)+f.dot(l)-u.dot(c),M=this.computeGiMf();return-v*e-y*n-t*M}getImpactVelocityAlongNormal(){let t=gg,e=xg,n=vg,s=yg,r=_g;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},fg=new C,pg=new C,mg=new C,gg=new C,xg=new C,vg=new C,yg=new C,_g=new C;var Nw=new C,Fw=new C;var Dw=new C,Bw=new C;new C;new C;var Uw=new C,zw=new C;var Ow=new C,kw=new C,va=class extends Wr{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=Mg,o=bg,a=this.t;n.cross(a,r),s.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Mg=new C,bg=new C,ya=class i{constructor(t,e,n){n=ga.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};ya.idCounter=0;var _a=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};_a.idCounter=0;var Vw=new C,Gw=new C,Hw=new C,Ww=new C,qw=new C,Xw=new C,Yw=new C,Zw=new C,$w=new C,jw=new C,Jw=new C;var Kw=new C,Qw=new C;new C;new C;new C;var tS=new C,eS=new C,nS=new C;new In;new C;var iS=new C,sS=new C,rS=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],oS=new C;var aS=new C,cS=new C,lS=new C;var hS=new C,uS=new C,dS=new C,fS=new C;var pS=new C,mS=new C,gS=new C;var xS=new C,vS=new C;var yS=new C,_S=new C,MS=new C,bS=new C,wS=new C,SS=new C,TS=new C;var Ma=class extends Rt{constructor(){super({type:Rt.types.PLANE}),this.worldNormal=new C,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new C),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){pi.set(0,0,1),e.vmult(pi,pi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),pi.x===1?s.x=t.x:pi.x===-1&&(n.x=t.x),pi.y===1?s.y=t.y:pi.y===-1&&(n.y=t.y),pi.z===1?s.z=t.z:pi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},pi=new C;var AS=new C,ES=new C,CS=new C,RS=new C,IS=new C,PS=new C,LS=new C,NS=new C,FS=new C;var DS=new C,BS=new yn;var US=new C,zS=new yn,OS=new C,kS=new C,VS=new C,GS=new C,HS=new C,WS=new C,qS=new C,XS=new yn,YS=new C,ZS=new pe,$S=new yn,ih=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},sh=class extends ih{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,g,x,m;if(a!==0)for(let y=0;y!==l;y++)c[y].updateSolveMassProperties();let p=Sg,v=Tg,_=wg;p.length=a,v.length=a,_.length=a;for(let y=0;y!==a;y++){let M=o[y];_[y]=0,v[y]=M.computeB(h),p[y]=1/M.computeC()}if(a!==0){for(let b=0;b!==l;b++){let A=c[b],E=A.vlambda,S=A.wlambda;E.set(0,0,0),S.set(0,0,0)}for(n=0;n!==s;n++){g=0;for(let b=0;b!==a;b++){let A=o[b];u=v[b],d=p[b],m=_[b],x=A.computeGWlambda(),f=d*(u-x-A.eps*m),m+f<A.minForce?f=A.minForce-m:m+f>A.maxForce&&(f=A.maxForce-m),_[b]+=f,g+=f>0?f:-f,A.addToWlambda(f)}if(g*g<r)break}for(let b=0;b!==l;b++){let A=c[b],E=A.velocity,S=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),E.vadd(A.vlambda,E),A.wlambda.vmul(A.angularFactor,A.wlambda),S.vadd(A.wlambda,S)}let y=o.length,M=1/h;for(;y--;)o[y].multiplier=_[y]*M}return n}},wg=[],Sg=[],Tg=[];var jS=Zt.STATIC;var rh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},oh=class extends rh{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},we={sphereSphere:Rt.types.SPHERE,spherePlane:Rt.types.SPHERE|Rt.types.PLANE,boxBox:Rt.types.BOX|Rt.types.BOX,sphereBox:Rt.types.SPHERE|Rt.types.BOX,planeBox:Rt.types.PLANE|Rt.types.BOX,convexConvex:Rt.types.CONVEXPOLYHEDRON,sphereConvex:Rt.types.SPHERE|Rt.types.CONVEXPOLYHEDRON,planeConvex:Rt.types.PLANE|Rt.types.CONVEXPOLYHEDRON,boxConvex:Rt.types.BOX|Rt.types.CONVEXPOLYHEDRON,sphereHeightfield:Rt.types.SPHERE|Rt.types.HEIGHTFIELD,boxHeightfield:Rt.types.BOX|Rt.types.HEIGHTFIELD,convexHeightfield:Rt.types.CONVEXPOLYHEDRON|Rt.types.HEIGHTFIELD,sphereParticle:Rt.types.PARTICLE|Rt.types.SPHERE,planeParticle:Rt.types.PLANE|Rt.types.PARTICLE,boxParticle:Rt.types.BOX|Rt.types.PARTICLE,convexParticle:Rt.types.PARTICLE|Rt.types.CONVEXPOLYHEDRON,cylinderCylinder:Rt.types.CYLINDER,sphereCylinder:Rt.types.SPHERE|Rt.types.CYLINDER,planeCylinder:Rt.types.PLANE|Rt.types.CYLINDER,boxCylinder:Rt.types.BOX|Rt.types.CYLINDER,convexCylinder:Rt.types.CONVEXPOLYHEDRON|Rt.types.CYLINDER,heightfieldCylinder:Rt.types.HEIGHTFIELD|Rt.types.CYLINDER,particleCylinder:Rt.types.PARTICLE|Rt.types.CYLINDER,sphereTrimesh:Rt.types.SPHERE|Rt.types.TRIMESH,planeTrimesh:Rt.types.PLANE|Rt.types.TRIMESH},ah=class{get[we.sphereSphere](){return this.sphereSphere}get[we.spherePlane](){return this.spherePlane}get[we.boxBox](){return this.boxBox}get[we.sphereBox](){return this.sphereBox}get[we.planeBox](){return this.planeBox}get[we.convexConvex](){return this.convexConvex}get[we.sphereConvex](){return this.sphereConvex}get[we.planeConvex](){return this.planeConvex}get[we.boxConvex](){return this.boxConvex}get[we.sphereHeightfield](){return this.sphereHeightfield}get[we.boxHeightfield](){return this.boxHeightfield}get[we.convexHeightfield](){return this.convexHeightfield}get[we.sphereParticle](){return this.sphereParticle}get[we.planeParticle](){return this.planeParticle}get[we.boxParticle](){return this.boxParticle}get[we.convexParticle](){return this.convexParticle}get[we.cylinderCylinder](){return this.convexConvex}get[we.sphereCylinder](){return this.sphereConvex}get[we.planeCylinder](){return this.planeConvex}get[we.boxCylinder](){return this.boxConvex}get[we.convexCylinder](){return this.convexConvex}get[we.heightfieldCylinder](){return this.heightfieldCylinder}get[we.particleCylinder](){return this.particleCylinder}get[we.sphereTrimesh](){return this.sphereTrimesh}get[we.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new oh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new nh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=s.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+s.invMass;f>0&&(f=1/f);let g=this.frictionEquationPool,x=g.length?g.pop():new va(n,s,d*f),m=g.length?g.pop():new va(n,s,d*f);return x.bi=m.bi=n,x.bj=m.bj=s,x.minForce=m.minForce=-d*f,x.maxForce=m.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(x.t,m.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),m.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=m.enabled=t.enabled,e.push(x,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];ls.setZero(),Vs.setZero(),Gs.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(ls.vadd(e.ni,ls),Vs.vadd(e.ri,Vs),Gs.vadd(e.rj,Gs)):(ls.vsub(e.ni,ls),Vs.vadd(e.rj,Vs),Gs.vadd(e.ri,Gs));let o=1/t;Vs.scale(o,n.ri),Gs.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),ls.normalize(),ls.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let c=Cg,l=Rg,h=Ag,u=Eg;for(let d=0,f=t.length;d!==f;d++){let g=t[d],x=e[d],m=null;g.material&&x.material&&(m=n.getContactMaterial(g.material,x.material)||null);let p=g.type&Zt.KINEMATIC&&x.type&Zt.STATIC||g.type&Zt.STATIC&&x.type&Zt.KINEMATIC||g.type&Zt.KINEMATIC&&x.type&Zt.KINEMATIC;for(let v=0;v<g.shapes.length;v++){g.quaternion.mult(g.shapeOrientations[v],c),g.quaternion.vmult(g.shapeOffsets[v],h),h.vadd(g.position,h);let _=g.shapes[v];for(let y=0;y<x.shapes.length;y++){x.quaternion.mult(x.shapeOrientations[y],l),x.quaternion.vmult(x.shapeOffsets[y],u),u.vadd(x.position,u);let M=x.shapes[y];if(!(_.collisionFilterMask&M.collisionFilterGroup&&M.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(u)>_.boundingSphereRadius+M.boundingSphereRadius)continue;let b=null;_.material&&M.material&&(b=n.getContactMaterial(_.material,M.material)||null),this.currentContactMaterial=b||m||n.defaultContactMaterial;let A=_.type|M.type,E=this[A];if(E){let S=!1;_.type<M.type?S=E.call(this,_,M,h,u,c,l,g,x,_,M,p):S=E.call(this,M,_,u,h,l,c,x,g,_,M,p),S&&p&&(n.shapeOverlapKeeper.set(_.id,M.id),n.bodyOverlapKeeper.set(g.id,x.id))}}}}}sphereSphere(t,e,n,s,r,o,a,c,l,h,u){if(u)return n.distanceSquared(s)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);s.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(s,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(s,da),d.ni.scale(d.ni.dot(da),zd),da.vsub(zd,d.rj),-da.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,g=d.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(s,g),g.vsub(c.position,g),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,c,t,e,u)}sphereBox(t,e,n,s,r,o,a,c,l,h,u){let d=this.v3pool,f=ex;n.vsub(s,fa),e.getSideNormals(f,o);let g=t.radius,x=!1,m=ix,p=sx,v=rx,_=null,y=0,M=0,b=0,A=null;for(let U=0,Z=f.length;U!==Z&&x===!1;U++){let H=Kg;H.copy(f[U]);let j=H.length();H.normalize();let ht=fa.dot(H);if(ht<j+g&&ht>0){let gt=Qg,ct=tx;gt.copy(f[(U+1)%3]),ct.copy(f[(U+2)%3]);let Ot=gt.length(),ne=ct.length();gt.normalize(),ct.normalize();let Jt=fa.dot(gt),J=fa.dot(ct);if(Jt<Ot&&Jt>-Ot&&J<ne&&J>-ne){let st=Math.abs(ht-j-g);if((A===null||st<A)&&(A=st,M=Jt,b=J,_=j,m.copy(H),p.copy(gt),v.copy(ct),y++,u))return!0}}}if(y){x=!0;let U=this.createContactEquation(a,c,t,e,l,h);m.scale(-g,U.ri),U.ni.copy(m),U.ni.negate(U.ni),m.scale(_,m),p.scale(M,p),m.vadd(p,m),v.scale(b,v),m.vadd(v,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(s,U.rj),U.rj.vsub(c.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let E=d.get(),S=nx;for(let U=0;U!==2&&!x;U++)for(let Z=0;Z!==2&&!x;Z++)for(let H=0;H!==2&&!x;H++)if(E.set(0,0,0),U?E.vadd(f[0],E):E.vsub(f[0],E),Z?E.vadd(f[1],E):E.vsub(f[1],E),H?E.vadd(f[2],E):E.vsub(f[2],E),s.vadd(E,S),S.vsub(n,S),S.lengthSquared()<g*g){if(u)return!0;x=!0;let j=this.createContactEquation(a,c,t,e,l,h);j.ri.copy(S),j.ri.normalize(),j.ni.copy(j.ri),j.ri.scale(g,j.ri),j.rj.copy(E),j.ri.vadd(n,j.ri),j.ri.vsub(a.position,j.ri),j.rj.vadd(s,j.rj),j.rj.vsub(c.position,j.rj),this.result.push(j),this.createFrictionEquationsFromContact(j,this.frictionResult)}d.release(E),E=null;let w=d.get(),P=d.get(),z=d.get(),F=d.get(),D=d.get(),N=f.length;for(let U=0;U!==N&&!x;U++)for(let Z=0;Z!==N&&!x;Z++)if(U%3!==Z%3){f[Z].cross(f[U],w),w.normalize(),f[U].vadd(f[Z],P),z.copy(n),z.vsub(P,z),z.vsub(s,z);let H=z.dot(w);w.scale(H,F);let j=0;for(;j===U%3||j===Z%3;)j++;D.copy(n),D.vsub(F,D),D.vsub(P,D),D.vsub(s,D);let ht=Math.abs(H),gt=D.length();if(ht<f[j].length()&&gt<g){if(u)return!0;x=!0;let ct=this.createContactEquation(a,c,t,e,l,h);P.vadd(F,ct.rj),ct.rj.copy(ct.rj),D.negate(ct.ni),ct.ni.normalize(),ct.ri.copy(ct.rj),ct.ri.vadd(s,ct.ri),ct.ri.vsub(n,ct.ri),ct.ri.normalize(),ct.ri.scale(g,ct.ri),ct.ri.vadd(n,ct.ri),ct.ri.vsub(a.position,ct.ri),ct.rj.vadd(s,ct.rj),ct.rj.vsub(c.position,ct.rj),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult)}}d.release(w,P,z,F,D)}planeBox(t,e,n,s,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,c,t,e,u)}convexConvex(t,e,n,s,r,o,a,c,l,h,u,d,f){let g=_x;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,g,d,f)){let x=[],m=Mx;t.clipAgainstHull(n,r,e,s,o,g,-100,100,x);let p=0;for(let v=0;v!==x.length;v++){if(u)return!0;let _=this.createContactEquation(a,c,t,e,l,h),y=_.ri,M=_.rj;g.negate(_.ni),x[v].normal.negate(m),m.scale(x[v].depth,m),x[v].point.vadd(m,y),M.copy(x[v].point),y.vsub(n,y),M.vsub(s,M),y.vadd(n,y),y.vsub(a.position,y),M.vadd(s,M),M.vsub(c.position,M),this.result.push(_),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,s,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(s,ox);let f=e.faceNormals,g=e.faces,x=e.vertices,m=t.radius,p=!1;for(let v=0;v!==x.length;v++){let _=x[v],y=hx;o.vmult(_,y),s.vadd(y,y);let M=lx;if(y.vsub(n,M),M.lengthSquared()<m*m){if(u)return!0;p=!0;let b=this.createContactEquation(a,c,t,e,l,h);b.ri.copy(M),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(m,b.ri),y.vsub(s,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(s,b.rj),b.rj.vsub(c.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let v=0,_=g.length;v!==_&&p===!1;v++){let y=f[v],M=g[v],b=ux;o.vmult(y,b);let A=dx;o.vmult(x[M[0]],A),A.vadd(s,A);let E=fx;b.scale(-m,E),n.vadd(E,E);let S=px;E.vsub(A,S);let w=S.dot(b),P=mx;if(n.vsub(A,P),w<0&&P.dot(b)>0){let z=[];for(let F=0,D=M.length;F!==D;F++){let N=d.get();o.vmult(x[M[F]],N),s.vadd(N,N),z.push(N)}if(Jg(z,b,n)){if(u)return!0;p=!0;let F=this.createContactEquation(a,c,t,e,l,h);b.scale(-m,F.ri),b.negate(F.ni);let D=d.get();b.scale(-w,D);let N=d.get();b.scale(-m,N),n.vsub(s,F.rj),F.rj.vadd(N,F.rj),F.rj.vadd(D,F.rj),F.rj.vadd(s,F.rj),F.rj.vsub(c.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),d.release(D),d.release(N),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let U=0,Z=z.length;U!==Z;U++)d.release(z[U]);return}else for(let F=0;F!==M.length;F++){let D=d.get(),N=d.get();o.vmult(x[M[(F+1)%M.length]],D),o.vmult(x[M[(F+2)%M.length]],N),s.vadd(D,D),s.vadd(N,N);let U=ax;N.vsub(D,U);let Z=cx;U.unit(Z);let H=d.get(),j=d.get();n.vsub(D,j);let ht=j.dot(Z);Z.scale(ht,H),H.vadd(D,H);let gt=d.get();if(H.vsub(n,gt),ht>0&&ht*ht<U.lengthSquared()&&gt.lengthSquared()<m*m){if(u)return!0;let ct=this.createContactEquation(a,c,t,e,l,h);H.vsub(s,ct.rj),H.vsub(n,ct.ni),ct.ni.normalize(),ct.ni.scale(m,ct.ri),ct.rj.vadd(s,ct.rj),ct.rj.vsub(c.position,ct.rj),ct.ri.vadd(n,ct.ri),ct.ri.vsub(a.position,ct.ri),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult);for(let Ot=0,ne=z.length;Ot!==ne;Ot++)d.release(z[Ot]);d.release(D),d.release(N),d.release(H),d.release(gt),d.release(j);return}d.release(D),d.release(N),d.release(H),d.release(gt),d.release(j)}for(let F=0,D=z.length;F!==D;F++)d.release(z[F])}}}planeConvex(t,e,n,s,r,o,a,c,l,h,u){let d=gx,f=xx;f.set(0,0,1),r.vmult(f,f);let g=0,x=vx;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),o.vmult(d,d),s.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let v=this.createContactEquation(a,c,t,e,l,h),_=yx;f.scale(f.dot(x),_),d.vsub(_,_),_.vsub(n,v.ri),v.ni.copy(f),d.vsub(s,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(s,v.rj),v.rj.vsub(c.position,v.rj),this.result.push(v),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,s,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,s,r,o,a,c,l,h,u){let d=e.data,f=t.radius,g=e.elementSize,x=Nx,m=Lx;pe.pointToLocalFrame(s,o,n,m);let p=Math.floor((m.x-f)/g)-1,v=Math.ceil((m.x+f)/g)+1,_=Math.floor((m.y-f)/g)-1,y=Math.ceil((m.y+f)/g)+1;if(v<0||y<0||p>d.length||_>d[0].length)return;p<0&&(p=0),v<0&&(v=0),_<0&&(_=0),y<0&&(y=0),p>=d.length&&(p=d.length-1),v>=d.length&&(v=d.length-1),y>=d[0].length&&(y=d[0].length-1),_>=d[0].length&&(_=d[0].length-1);let M=[];e.getRectMinMax(p,_,v,y,M);let b=M[0],A=M[1];if(m.z-f>A||m.z+f<b)return;let E=this.result;for(let S=p;S<v;S++)for(let w=_;w<y;w++){let P=E.length,z=!1;if(e.getConvexTrianglePillar(S,w,!1),pe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z||(e.getConvexTrianglePillar(S,w,!0),pe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z))return!0;if(E.length-P>2)return}}boxHeightfield(t,e,n,s,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,s,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,g=t.boundingSphereRadius,x=Ix,m=Px,p=Rx;pe.pointToLocalFrame(s,o,n,p);let v=Math.floor((p.x-g)/f)-1,_=Math.ceil((p.x+g)/f)+1,y=Math.floor((p.y-g)/f)-1,M=Math.ceil((p.y+g)/f)+1;if(_<0||M<0||v>d.length||y>d[0].length)return;v<0&&(v=0),_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),v>=d.length&&(v=d.length-1),_>=d.length&&(_=d.length-1),M>=d[0].length&&(M=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let b=[];e.getRectMinMax(v,y,_,M,b);let A=b[0],E=b[1];if(!(p.z-g>E||p.z+g<A))for(let S=v;S<_;S++)for(let w=y;w<M;w++){let P=!1;if(e.getConvexTrianglePillar(S,w,!1),pe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,m,null)),u&&P||(e.getConvexTrianglePillar(S,w,!0),pe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,m,null)),u&&P))return!0}}sphereParticle(t,e,n,s,r,o,a,c,l,h,u){let d=Tx;if(d.set(0,0,1),s.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let g=this.createContactEquation(c,a,e,t,l,h);d.normalize(),g.rj.copy(d),g.rj.scale(t.radius,g.rj),g.ni.copy(d),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,c,l,h,u){let d=bx;d.set(0,0,1),a.quaternion.vmult(d,d);let f=wx;if(s.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let m=Sx;d.scale(d.dot(s),m),s.vsub(m,m),x.rj.copy(m),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,c,t,e,u)}convexParticle(t,e,n,s,r,o,a,c,l,h,u){let d=-1,f=Ex,g=Cx,x=null,m=Ax;if(m.copy(s),m.vsub(n,m),r.conjugate(Od),Od.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,v=t.faces.length;p!==v;p++){let _=[t.worldVertices[t.faces[p][0]]],y=t.worldFaceNormals[p];s.vsub(_[0],kd);let M=-y.dot(kd);if(x===null||Math.abs(M)<Math.abs(x)){if(u)return!0;x=M,d=p,f.copy(y)}}if(d!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(x,g),g.vadd(s,g),g.vsub(n,g),p.rj.copy(g),f.negate(p.ni),p.ri.set(0,0,0);let v=p.ri,_=p.rj;v.vadd(s,v),v.vsub(c.position,v),_.vadd(n,_),_.vsub(a.position,_),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,s,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,s,r,o,a,c,l,h,u){return this.convexParticle(e,t,s,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,s,r,o,a,c,l,h,u){let d=Ug,f=zg,g=Og,x=kg,m=Vg,p=Gg,v=Xg,_=Bg,y=Fg,M=Yg;pe.pointToLocalFrame(s,o,n,m);let b=t.radius;v.lowerBound.set(m.x-b,m.y-b,m.z-b),v.upperBound.set(m.x+b,m.y+b,m.z+b),e.getTrianglesInAABB(v,M);let A=Dg,E=t.radius*t.radius;for(let F=0;F<M.length;F++)for(let D=0;D<3;D++)if(e.getVertex(e.indices[M[F]*3+D],A),A.vsub(m,y),y.lengthSquared()<=E){if(_.copy(A),pe.pointToWorldFrame(s,o,_,A),A.vsub(n,y),u)return!0;let N=this.createContactEquation(a,c,t,e,l,h);N.ni.copy(y),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(A),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let F=0;F<M.length;F++)for(let D=0;D<3;D++){e.getVertex(e.indices[M[F]*3+D],d),e.getVertex(e.indices[M[F]*3+(D+1)%3],f),f.vsub(d,g),m.vsub(f,p);let N=p.dot(g);m.vsub(d,p);let U=p.dot(g);if(U>0&&N<0&&(m.vsub(d,p),x.copy(g),x.normalize(),U=p.dot(x),x.scale(U,p),p.vadd(d,p),p.distanceTo(m)<t.radius)){if(u)return!0;let H=this.createContactEquation(a,c,t,e,l,h);p.vsub(m,H.ni),H.ni.normalize(),H.ni.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),pe.pointToWorldFrame(s,o,p,p),p.vsub(c.position,H.rj),pe.vectorToWorldFrame(o,H.ni,H.ni),pe.vectorToWorldFrame(o,H.ri,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}let S=Hg,w=Wg,P=qg,z=Ng;for(let F=0,D=M.length;F!==D;F++){e.getTriangleVertices(M[F],S,w,P),e.getNormal(M[F],z),m.vsub(S,p);let N=p.dot(z);if(z.scale(N,p),m.vsub(p,p),N=p.distanceTo(m),In.pointInTriangle(p,S,w,P)&&N<t.radius){if(u)return!0;let U=this.createContactEquation(a,c,t,e,l,h);p.vsub(m,U.ni),U.ni.normalize(),U.ni.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),pe.pointToWorldFrame(s,o,p,p),p.vsub(c.position,U.rj),pe.vectorToWorldFrame(o,U.ni,U.ni),pe.vectorToWorldFrame(o,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}M.length=0}planeTrimesh(t,e,n,s,r,o,a,c,l,h,u){let d=new C,f=Ig;f.set(0,0,1),r.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,d);let x=new C;x.copy(d),pe.pointToWorldFrame(s,o,x,d);let m=Pg;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let v=this.createContactEquation(a,c,t,e,l,h);v.ni.copy(f);let _=Lg;f.scale(m.dot(f),_),d.vsub(_,_),v.ri.copy(_),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(c.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},ls=new C,Vs=new C,Gs=new C,Ag=new C,Eg=new C,Cg=new an,Rg=new an,Ig=new C,Pg=new C,Lg=new C,Ng=new C,Fg=new C;new C;var Dg=new C,Bg=new C,Ug=new C,zg=new C,Og=new C,kg=new C,Vg=new C,Gg=new C,Hg=new C,Wg=new C,qg=new C,Xg=new yn,Yg=[],da=new C,zd=new C,Zg=new C,$g=new C,jg=new C;function Jg(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=Zg;i[(r+1)%s].vsub(o,a);let c=$g;a.cross(t,c);let l=jg;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var fa=new C,Kg=new C,Qg=new C,tx=new C,ex=[new C,new C,new C,new C,new C,new C],nx=new C,ix=new C,sx=new C,rx=new C,ox=new C,ax=new C,cx=new C,lx=new C,hx=new C,ux=new C,dx=new C,fx=new C,px=new C,mx=new C;new C;new C;var gx=new C,xx=new C,vx=new C,yx=new C,_x=new C,Mx=new C,bx=new C,wx=new C,Sx=new C,Tx=new C,Od=new an,Ax=new C;new C;var Ex=new C,kd=new C,Cx=new C,Rx=new C,Ix=new C,Px=[0],Lx=new C,Nx=new C,ba=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>s[a];)a++;l=h===s[a],l||Vd(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=s[c];for(;h>n[a];)a++;l=n[a]===h,l||Vd(e,h)}}};function Vd(i,t){i.push((t&4294901760)>>16,t&65535)}var jl=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,ch=class{constructor(){this.data={keys:[]}}get(t,e){let n=jl(t,e);return this.data[n]}set(t,e,n){let s=jl(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=jl(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},wa=class extends ma{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new th,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new sh,this.constraints=[],this.narrowphase=new ah(this),this.collisionMatrix=new pa,this.collisionMatrixPrevious=new pa,this.bodyOverlapKeeper=new ba,this.shapeOverlapKeeper=new ba,this.contactmaterials=[],this.contactMaterialTable=new ch,this.defaultMaterial=new _a("default"),this.defaultContactMaterial=new ya(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ws?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=In.ALL,n.from=t,n.to=e,n.callback=s,Jl.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=In.ANY,n.from=t,n.to=e,n.result=s,Jl.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=In.CLOSEST,n.from=t,n.to=e,n.result=s,Jl.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Zt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ge.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=Ge.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ge.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=zx,s=Ox,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=Zt.DYNAMIC,d=-1/0,f=this.constraints,g=Ux;c.length();let x=c.x,m=c.y,p=c.z,v=0;for(l&&(d=Ge.now()),v=0;v!==r;v++){let F=o[v];if(F.type===u){let D=F.force,N=F.mass;D.x+=N*x,D.y+=N*m,D.z+=N*p}}for(let F=0,D=this.subsystems.length;F!==D;F++)this.subsystems[F].update();l&&(d=Ge.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),l&&(h.broadphase=Ge.now()-d);let _=f.length;for(v=0;v!==_;v++){let F=f[v];if(!F.collideConnected)for(let D=n.length-1;D>=0;D-=1)(F.bodyA===n[D]&&F.bodyB===s[D]||F.bodyB===n[D]&&F.bodyA===s[D])&&(n.splice(D,1),s.splice(D,1))}this.collisionMatrixTick(),l&&(d=Ge.now());let y=Bx,M=e.length;for(v=0;v!==M;v++)y.push(e[v]);e.length=0;let b=this.frictionEquations.length;for(v=0;v!==b;v++)g.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,y,this.frictionEquations,g),l&&(h.narrowphase=Ge.now()-d),l&&(d=Ge.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let A=e.length;for(let F=0;F!==A;F++){let D=e[F],N=D.bi,U=D.bj,Z=D.si,H=D.sj,j;if(N.material&&U.material?j=this.getContactMaterial(N.material,U.material)||this.defaultContactMaterial:j=this.defaultContactMaterial,j.friction,N.material&&U.material&&(N.material.friction>=0&&U.material.friction>=0&&N.material.friction*U.material.friction,N.material.restitution>=0&&U.material.restitution>=0&&(D.restitution=N.material.restitution*U.material.restitution)),a.addEquation(D),N.allowSleep&&N.type===Zt.DYNAMIC&&N.sleepState===Zt.SLEEPING&&U.sleepState===Zt.AWAKE&&U.type!==Zt.STATIC){let ht=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),gt=U.sleepSpeedLimit**2;ht>=gt*2&&(N.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===Zt.DYNAMIC&&U.sleepState===Zt.SLEEPING&&N.sleepState===Zt.AWAKE&&N.type!==Zt.STATIC){let ht=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),gt=N.sleepSpeedLimit**2;ht>=gt*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,U,!0),this.collisionMatrixPrevious.get(N,U)||(Vr.body=U,Vr.contact=D,N.dispatchEvent(Vr),Vr.body=N,U.dispatchEvent(Vr)),this.bodyOverlapKeeper.set(N.id,U.id),this.shapeOverlapKeeper.set(Z.id,H.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Ge.now()-d,d=Ge.now()),v=0;v!==r;v++){let F=o[v];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(_=f.length,v=0;v!==_;v++){let F=f[v];F.update();for(let D=0,N=F.equations.length;D!==N;D++){let U=F.equations[D];a.addEquation(U)}}a.solve(t,this),l&&(h.solve=Ge.now()-d),a.removeAllEquations();let E=Math.pow;for(v=0;v!==r;v++){let F=o[v];if(F.type&u){let D=E(1-F.linearDamping,t),N=F.velocity;N.scale(D,N);let U=F.angularVelocity;if(U){let Z=E(1-F.angularDamping,t);U.scale(Z,U)}}}this.dispatchEvent(Dx),l&&(d=Ge.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,w,P);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Ge.now()-d),this.stepnumber+=1,this.dispatchEvent(Fx);let z=!0;if(this.allowSleep)for(z=!1,v=0;v!==r;v++){let F=o[v];F.sleepTick(this.time),F.sleepState!==Zt.SLEEPING&&(z=!0)}this.hasActiveBodies=z}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(mi,gi),t){for(let r=0,o=mi.length;r<o;r+=2)Gr.bodyA=this.getBodyById(mi[r]),Gr.bodyB=this.getBodyById(mi[r+1]),this.dispatchEvent(Gr);Gr.bodyA=Gr.bodyB=null}if(e){for(let r=0,o=gi.length;r<o;r+=2)Hr.bodyA=this.getBodyById(gi[r]),Hr.bodyB=this.getBodyById(gi[r+1]),this.dispatchEvent(Hr);Hr.bodyA=Hr.bodyB=null}mi.length=gi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(mi,gi),n){for(let r=0,o=mi.length;r<o;r+=2){let a=this.getShapeById(mi[r]),c=this.getShapeById(mi[r+1]);xi.shapeA=a,xi.shapeB=c,a&&(xi.bodyA=a.body),c&&(xi.bodyB=c.body),this.dispatchEvent(xi)}xi.bodyA=xi.bodyB=xi.shapeA=xi.shapeB=null}if(s){for(let r=0,o=gi.length;r<o;r+=2){let a=this.getShapeById(gi[r]),c=this.getShapeById(gi[r+1]);vi.shapeA=a,vi.shapeB=c,a&&(vi.bodyA=a.body),c&&(vi.bodyB=c.body),this.dispatchEvent(vi)}vi.bodyA=vi.bodyB=vi.shapeA=vi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new yn;var Jl=new In,Ge=globalThis.performance||{};if(!Ge.now){let i=Date.now();Ge.timing&&Ge.timing.navigationStart&&(i=Ge.timing.navigationStart),Ge.now=()=>Date.now()-i}new C;var Fx={type:"postStep"},Dx={type:"preStep"},Vr={type:Zt.COLLIDE_EVENT_NAME,body:null,contact:null},Bx=[],Ux=[],zx=[],Ox=[],mi=[],gi=[],Gr={type:"beginContact",bodyA:null,bodyB:null},Hr={type:"endContact",bodyA:null,bodyB:null},xi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},vi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var kx=[[90,44],[88,42],[-90,68],[-92,66],[-88,-10],[-90,-48]],dh=1/120;function Vx(i){let t=i.position,e=i.velocity;i.updateAABB();let n=i.aabb.upperBound.x-t.x,s=i.aabb.upperBound.z-t.z;function r(u,d){(d-t[u])*e[u]<0&&(e[u]=0),t[u]=d,i.aabbNeedsUpdate=!0}Math.abs(t.x)>98-n&&r("x",Math.sign(t.x)*(98-n)),Math.abs(t.z)>98-s&&r("z",Math.sign(t.z)*(98-s));let o=60*Math.round(t.x/60),a=60*Math.round(t.z/60),c=22+n-Math.abs(t.x-o),l=22+s-Math.abs(t.z-a);c>0&&l>0&&(c<l?r("x",o+Math.sign(t.x-o)*(22+n)):r("z",a+Math.sign(t.z-a)*(22+s))),i.aabb.lowerBound.y<-.005&&r("y",t.y-i.aabb.lowerBound.y),e.y=Math.min(4,e.y),e.length()>42&&e.scale(42/e.length(),e);let h=i.angularVelocity;h.length()>14&&h.scale(14/h.length(),h)}function $d(){let i=new wa({gravity:new C(0,-9.81,0),allowSleep:!0});Object.assign(i.defaultContactMaterial,{friction:.48,restitution:.09});let t=new Zt({shape:new Ma});t.quaternion.setFromEuler(-Math.PI/2,0,0),i.addBody(t);let e=new Zt({type:Zt.KINEMATIC,shape:new Hs(new C(1.09,.65,2.3)),allowSleep:!1});i.addBody(e);let n=0,s=0,r=kx.map(([a,c])=>{let l=new Zt({mass:9,position:new C(a,.5,c),shape:new Hs(new C(.9,.5,.325)),linearDamping:.7,angularDamping:.88,sleepSpeedLimit:.23,sleepTimeLimit:.35});return l.addEventListener("collide",({body:h,contact:u})=>{h===e&&(l.wakeUp(),n=Math.max(n,Math.abs(u.getImpactVelocityAlongNormal())))}),i.addBody(l),l.sleep(),l});function o(a,c){if(!(c>0&&Number.isFinite(c))||a.race||a.hunt||a.police?.length||a.gates?.length||a.status&&a.status!=="play")return 0;let l=a.walk?0:a.v,h=a.a-(a.slip||0),u=Math.sin(h)*l,d=-Math.cos(h)*l;for(e.velocity.set(u,0,d),e.quaternion.setFromEuler(0,-a.a,0),n=0,s+=Math.min(.1,c);s>=dh;){e.position.set(a.x-u*s,.72,a.z-d*s),e.aabbNeedsUpdate=!0;for(let g of r)if(l&&g.sleepState===Zt.SLEEPING&&e.position.distanceSquared(g.position)<20){let x=g.position.x-e.position.x,m=g.position.z-e.position.z,p=Math.cos(a.a),v=Math.sin(a.a),_=g.quaternion,y=1-2*(_.y*_.y+_.z*_.z),M=2*(_.x*_.z-_.y*_.w),b=2*(_.x*_.y-_.z*_.w),A=2*(_.y*_.z+_.x*_.w),E=2*(_.x*_.z+_.y*_.w),S=1-2*(_.x*_.x+_.y*_.y),w=(P,z)=>.9*Math.abs(P*y+z*M)+.5*Math.abs(P*b+z*A)+.325*Math.abs(P*E+z*S);Math.abs(x*p+m*v)<=1.09+w(p,v)&&Math.abs(m*p-x*v)<=2.3+w(-v,p)&&g.wakeUp()}i.step(dh);for(let g of r)g.sleepState!==Zt.SLEEPING&&Vx(g);s-=dh}let f=Math.min(n,Math.abs(l));return f<.5?0:(a.v-=Math.sign(l)*f*.08,f)}return{bodies:r,step:o}}var jd=new WeakMap,Gx=["\u6D6A\u82B1\u5496\u5561\u9580\u53E3\u6709\u7AE0\uFF0C\u7AD9\u9032\u5149\u5708\u5C31\u597D\u3002","\u897F\u908A\u90A3\u689D\u5927\u8857\uFF0C\u6B63\u4E2D\u592E\u6709\u679A\u6676\u7247\u3002","\u60F3\u63DB\u8ECA\u8272\uFF1F\u5148\u627E\u5169\u679A\u6676\u7247\u5427\u3002","\u96C6\u6EFF\u4E09\u500B\u5E97\u7AE0\uFF0C\u8ECA\u8EAB\u5C31\u6709\u6D77\u6D6A\u4E86\u3002","\u9ED1\u81A0\u5531\u7247\u9580\u53E3\uFF0C\u5225\u5FD8\u4E86\u84CB\u7AE0\uFF01","\u897F\u5317\u908A\u7B2C\u4E00\u500B\u8DEF\u53E3\uFF0C\u7559\u610F\u6676\u7247\u3002","\u5F80\u5317\u8D70\u5230\u5E95\uFF0C\u6B63\u4E2D\u9593\u6709\u679A\u6676\u7247\u3002","\u9019\u689D\u8857\u5F80\u5317\u770B\uFF0C\u9ED1\u81A0\u5531\u7247\u80FD\u96C6\u7AE0\u3002","\u843D\u65E5\u6232\u9662\u7684\u7AE0\uFF0C\u5C31\u5728\u9580\u53E3\u5149\u5708\u88E1\u3002","\u897F\u5357\u908A\u7B2C\u4E00\u500B\u8DEF\u53E3\u6709\u679A\u6676\u7247\u3002","\u6771\u908A\u9760\u6D77\u90A3\u689D\u8857\uFF0C\u4E2D\u6BB5\u6709\u679A\u6676\u7247\u3002","\u9019\u689D\u8857\u5317\u5074\uFF0C\u843D\u65E5\u6232\u9662\u6709\u7AE0\u53EF\u84CB\u3002"];function Hx(i,t){let e=Math.round(t.x/60);if(Math.abs(e)>1)return-1;let n=t.x-60*e,s=t.z,r=4*(e+1);return n>=-15&&n<=-1&&s===18.45&&i.z>=22?r:Math.abs(n+18.18)<1e-8&&s>=-13&&s<=6&&i.x<=60*e-22?r+1:n>=-15&&n<=15&&s===-18.38&&i.z<=-22?r+2:n>=-14&&n<=15&&s===41.5&&i.z<=38?r+3:-1}function Jd(i,t,e,n){let s=i?.walk;if(!s||i.status!=="play"||!i.job||!Number.isInteger(i.stamps)||i.race||i.hunt||i.shop||!(Math.abs(s.v)<=3.6)||!(Math.max(Math.abs(s.x),Math.abs(s.z))<=98)||!Number.isFinite(e)||e<0||!Array.isArray(t))return null;let r=jd.get(i);if(r&&e<r.next)return null;let o=-1,a=5.2;for(let c of t){if(!c)continue;let l=Math.hypot(s.x-c.x,s.z-c.z);if(!(l<=a))continue;let h=Hx(s,c);h<0||r?.seen.has(h)||(o=h,a=l)}return o<0?null:(r||(r={seen:new Set},jd.set(i,r)),r.seen.add(o),r.next=e+12,n?.(o),Gx[o])}var yi={x:-30,z:30};function Kd(i,t){let e=i.hunt;if(!(!e?.safe||i.status==="lose"||e.result)){if(e.cargo){if(e.left=Math.max(0,e.left-t),e.left<1e-8)return e.left=0,e.result="expired","\u52A0\u78BC\u903E\u6642\uFF0C\u4ECD\u53EF\u64A4\u96E2";if(i.status==="win")return e.result="paid","\u52A0\u78BC\u6210\u529F"}else if(i.status==="play"&&Math.hypot(i.x-yi.x,i.z-yi.z)<9)return e.cargo=!0,e.left=8,i.boost=1,"\u53D6\u5F97\u5BC6\u4EF6\uFF018 \u79D2\u5167\u9032\u7DA0\u74B0"}}function Qd(i){let t=Math.round(i*100);return t<=400?"\u91D1\u724C":t<=600?"\u9280\u724C":"\u9285\u724C"}var fh=[["\u6D77\u7063\u885D\u523A",[12,0,3],27],["\u9713\u8679\u6298\u7DDA",[13,9,8,0,2,14],26],["\u74B0\u57CE\u8010\u529B",[12,8,10,6,4,0,3],35]];function tf(i,t,e){let[n,s,r]=fh[t];i.police=[],i.gates=[],i.time=150,i.targets=s.map(o=>({x:Math.floor(o/4)*60-90,z:o%4*60-90,done:!1})),i.race={i:t,carry:0,name:n,gold:r,old:e?.samples?.length&&Array.isArray(e.splits)?e:null,samples:[],splits:[],t:0},ph(i,0)}function ph(i,t){let e=i.race;if(t*20>=e.samples.length&&e.samples.push([+i.x.toFixed(2),+i.z.toFixed(2),+i.a.toFixed(4)]),e.old){let n=t*20,s=Math.floor(n),r=e.old.samples[s],o=e.old.samples[s+1]||r;if(r&&o){let[a,c,l]=r.map((h,u)=>h+(o[u]-h)*(n-s));i.ghost={x:a,z:c,a:l}}else i.ghost=null}if(e.t=+t.toFixed(2),i.status==="win"||i.targets.filter(n=>n.done).length>e.splits.length){let n=e.old?.splits[e.splits.length];return e.splits.push(e.t),n!=null?(n>=e.t?"\u9818\u5148 ":"\u843D\u5F8C ")+Math.abs(n-e.t).toFixed(2)+" \u79D2":"\u5206\u6BB5 "+e.t.toFixed(2)+" \u79D2"}}var mh=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function ef(i){i.hunt={seen:!0,exposure:0,resetFlash:0,hide:0,last:{x:i.x,z:i.z},heat:1,trail:0},i.time=105,i.gates=[],i.targets=[{x:90,z:-30,done:!1},{x:-30,z:-30,done:!1}],i.exit={x:-90,z:90},i.police=[{x:90,z:48,a:Math.PI},{x:-30,z:30,a:0}]}function nf(i,t,e){let n=i.hunt;if(!n.safe){n.heat=1+i.targets.filter(s=>s.done).length,n.seen=!1;for(let s of i.police){let r=mh(s,i),o=((i.x-s.x)*Math.sin(s.a)-(i.z-s.z)*Math.cos(s.a))/Math.max(.01,r);s.sees=r<58+7*n.heat&&(r<19||o>.22)&&e(s,i),s.sees&&(n.seen=!0)}n.evaded=Math.max(0,(n.evaded||0)-t),n.resetFlash=Math.max(0,n.resetFlash-t),n.seen?(n.last={x:i.x,z:i.z},n.exposure+=t,n.hide>0&&n.exposure>=.45-1e-8&&(n.hide=0,n.resetFlash=1.25)):(n.exposure>0&&n.hide>0&&(n.evaded=1),n.exposure=0,n.heat===3&&(n.hide+=t)),n.heat===3&&n.hide>=6&&(n.safe=!0,i.police=[],i.boost=1)}}function sf(i,t,e){if(t.seen||mh(i,t.last)>5&&!i.sweep)return t.last;if(!i.sweep||mh(i,i.sweep)<5){let n=60*Math.round((t.last.x+90)/60)-90,s=60*Math.round((t.last.z+90)/60)-90,r=[{x:n+60,z:s},{x:n-60,z:s},{x:n,z:s+60},{x:n,z:s-60}].filter(o=>Math.abs(o.x)<=90&&Math.abs(o.z)<=90);i.sweep=r[(e+Math.floor(t.hide/2))%r.length]}return i.sweep}function gh(i){return i.safe?i.cargo&&!i.result?"\u5BC6\u4EF6 "+i.left.toFixed(1)+" \u79D2 \xB7 \u9032\u7DA0\u74B0":i.result?"\u9032\u7DA0\u74B0\u64A4\u96E2":"\u7DA0\u74B0\u64A4\u96E2\uFF0F\u7D2B\u74B0\u52A0\u78BC":i.heat<3?"\u2605".repeat(i.heat)+" \u8A0A\u865F "+(i.heat-1)+"/2":i.seen&&i.hide>0?"\u66DD\u5149 "+Math.round(i.exposure/.45*100)+"%":i.seen?"\u2605\u2605\u2605 \u7529\u958B\u8FFD\u5175":"\u641C\u7D22 "+Math.max(0,6-i.hide).toFixed(1)+" s"}var rf=(i,t)=>Math.sign(i)*Math.min(1,Math.max(0,(Math.abs(i)-t)/(1-t)));function Wx(i){let t=rf(i,.21);return t*(.39+.36*Math.abs(t))}function of(i,t,e,n){let s=null,r,o,a;function c(l){s===null||l&&l.pointerId!==s||(s=null,t.removeAttribute("style"),e.removeAttribute("style"),n(null))}return i.onpointerdown=l=>{if(s!==null)return;s=l.pointerId,i.setPointerCapture(s);let h=i.getBoundingClientRect();r=l.clientX,o=l.clientY,a=t.offsetWidth*.34,t.style.left=r-h.left+"px",t.style.top=o-h.top+"px",t.style.opacity=1,n({turn:0,power:0,dx:0,dy:0})},i.onpointermove=l=>{if(l.pointerId!==s)return;let h=(l.clientX-r)/a,u=(o-l.clientY)/a,d=Math.max(1,Math.hypot(h,u));e.style.transform="translate("+h*a/d+"px,"+-u*a/d+"px)",n({dx:h,dy:u,turn:Wx(h),power:rf(u,.15)})},i.onpointercancel=i.onlostpointercapture=i.onpointerup=c,()=>c()}var qs=[],xh=[];for(let i=-90;i<=90;i+=60)for(let t=-90;t<=90;t+=60)qs.push({x:i,z:t});for(let i=-60;i<=60;i+=60)for(let t=-60;t<=60;t+=60)xh.push({x:i,z:t});var Sa=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),af=i=>i&&Math.max(Math.abs(i.x),Math.abs(i.z))<=98&&!xh.some(t=>Math.abs(i.x-t.x)<22&&Math.abs(i.z-t.z)<22);function Ta(i,t){for(let e of xh){let n=0,s=1;for(let r of["x","z"]){let o=t[r]-i[r],a=e[r]-i[r];if(o){let c=(a-22)/o,l=(a+22)/o;n=Math.max(n,Math.min(c,l)),s=Math.min(s,Math.max(c,l))}else if(Math.abs(a)>=22){s=0;break}}if(n<s)return!1}return!0}var qx=qs.map(i=>qs.map(t=>Math.abs(i.x-t.x)+Math.abs(i.z-t.z))),cf=({x:i,z:t})=>({x:i,z:t});function lf(i){let t=i.walk||i,e=i.delivery||i.walk&&i;if(!af(t)||!af(e))return null;let n=cf(e);if(Ta(t,n))return{path:[n],next:n,d:Math.ceil(Sa(t,n))};let s=qs.map(u=>Ta(u,n)?Sa(u,n):1/0),r=1/0,o,a;for(let[u,d]of qs.entries()){if(!Ta(t,d))continue;let f=Sa(t,d);for(let[g,x]of qs.entries()){let m=f+qx[u][g]+s[g];m<r-1e-8&&(r=m,o=d,a=x)}}if(!o)return null;let c=[];function l(u){let d=c.at(-1)||t;(d.x!==u.x||d.z!==u.z)&&c.push(cf(u))}for(l(o),l({x:a.x,z:o.z}),l(a),l(n);c.length>1&&Ta(t,c[1]);)c.shift();let h=c.reduce((u,d,f)=>u+Sa(f?c[f-1]:t,d),0);return{path:c,next:c[0],d:Math.ceil(h)}}var vh=[],yh=[];for(let i=-90;i<=90;i+=60)for(let t=-90;t<=90;t+=60)vh.push({x:i,z:t});for(let i=-60;i<=60;i+=60)for(let t=-60;t<=60;t+=60)yh.push({x:i,z:t});var On=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),_h=(i,t)=>Math.max(-t,Math.min(i,t)),Aa=(i,t,e)=>i+_h(t-i,e),hf=[{time:90,targets:[12,5,3],gates:[[90,0,"x"],[-60,30,"z"]]},{time:85,targets:[8,2,10,13],gates:[[90,0,"x"],[0,-90,"z"],[-30,0,"x"],[60,30,"z"]]},{time:80,targets:[0,9,6,11,14],gates:[[90,0,"x"],[30,0,"x"],[0,-30,"z"],[-90,-60,"x"],[0,30,"z"],[60,90,"z"]]}];function uf(i=0){(!Number.isInteger(i)||!hf[i])&&(i=0);let{time:t,targets:e,gates:n}=hf[i];return{level:i,x:90,z:90,a:0,v:0,time:t,hp:3,targets:e.map(s=>({...vh[s],done:!1})),exit:{x:90,z:90},police:[{x:30,z:30,a:0},{x:-90,z:-30,a:0}],gates:n.map(([s,r,o],a)=>({x:s,z:r,axis:o,warn:2.25+a*(3.5-.5*i)})),status:"play",boost:1,inv:0,steer:0,nitro:!1,drifting:!1,slip:0}}function Xs(i,t){return Math.max(Math.abs(i),Math.abs(t))<=98&&!yh.some(e=>Math.abs(i-e.x)<22&&Math.abs(t-e.z)<22)}function us(i,t){let e=t.x-i.x||1e-8,n=t.z-i.z||1e-8;for(let s of yh){let r=(s.x-i.x)/e,o=(s.z-i.z)/n,a=22/Math.abs(e),c=22/Math.abs(n);if(Math.max(0,r-a,o-c)<Math.min(1,r+a,o+c))return!1}return!0}function Xx(i){let t=_h(i.v*(.65+.16*i.level),24);for(let e=t;Math.abs(e)>4;e*=.5){let n={x:i.x+Math.sin(i.a)*e,z:i.z-Math.cos(i.a)*e};if(Xs(n.x,n.z)&&us(i,n))return n}return i}function Yx(i,t,e,n){let s=t;if(us(i,t))i.goal=null;else{if(i.delay=(i.delay||0)-n,!i.goal||i.delay<=0||On(i,i.goal)<.5){let l=1/0;i.goal=null;for(let h of vh){let u=On(h,i);if(u<.5||!us(i,h))continue;let d=u+(us(h,t)?On(h,t):Math.abs(t.x-h.x)+Math.abs(t.z-h.z));d<l&&(l=d,i.goal=h)}i.delay=.45}s=i.goal||t}let r=Math.atan2(s.x-i.x,i.z-s.z);i.a+=_h(Math.atan2(Math.sin(r-i.a),Math.cos(r-i.a)),n*5);let o=Math.min(e*n,On(i,s)),a=i.x+o*Math.sin(i.a),c=i.z-o*Math.cos(i.a);Xs(a,c)?(i.x=a,i.z=c):(i.a=r,i.delay=0)}function Zx(i,t){for(let e=i.gates.length-1;e>=0;e--){let n=i.gates[e];if(n.warn=Math.max(0,n.warn-t),n.warn>0)continue;let s=Math.abs(i.x-n.x),r=Math.abs(i.z-n.z);(n.axis==="x"?s>6.2||r>2.1:r>6.2||s>2.1)||(i.gates.splice(e,1),i.nitro||(i.time=Math.max(0,i.time-4),i.v*=.36,i.inv=Math.max(i.inv,1.25)))}}function Ea(i,t,e){if(i.status!=="play")return;i.time=Math.max(0,i.time-e),i.inv=Math.max(0,i.inv-e);let n=t.up&&!t.down;i.nitro=!!(t.boost&&n&&i.boost>0),i.boost=Math.max(0,Math.min(1,i.boost+e*(i.nitro?-.32:t.boost?0:.13)));let s=t.turn??(t.right?1:0)-(t.left?1:0);i.drifting=!!(t.drift&&s&&i.v>7);let r=t.brake?0:t.down?-11*(t.power??1):n?i.nitro?37:(i.drifting?15:24)*(t.power??1):0;i.v=Aa(i.v,r,e*(t.brake||i.v*r<0?37:i.nitro?25:r?15:10)),i.steer=Aa(i.steer,s,e*(i.drifting?18:t.turn!=null&&s?5:12));let o=Math.abs(i.v);if(i.a+=i.steer*e*(i.v<-.1?-1:1)*(i.drifting?3.65:2.7-.015*o),!s){let f=Math.round(i.a/(Math.PI/2))*Math.PI/2;Math.abs(i.a-f)<.34&&(i.a=Aa(i.a,f,e*2))}i.slip=Aa(i.slip,i.drifting?i.steer*.32:0,e*2.6);let a=Math.sin(i.a-i.slip),c=-Math.cos(i.a-i.slip),l=a*i.v*e,h=c*i.v*e,u=0;if(Xs(i.x+l,i.z)?i.x+=l:u=Math.abs(a),Xs(i.x,i.z+h)?i.z+=h:u=Math.max(u,Math.abs(c)),u>.65&&(i.v*=Math.exp(-e*14)),Zx(i,e),!i.time){i.status="lose";return}let d=0;for(let f of i.targets)if(!f.done&&On(f,i)<11&&(f.done=!0,i.boost=Math.min(1,i.boost+.5),i.race||(i.inv=Math.max(2,i.inv))),f.done&&d++,i.race&&!f.done)break;if(i.hunt&&nf(i,e,us),(!i.hunt||i.hunt.safe)&&d===i.targets.length&&On(i.exit,i)<10){i.status="win";return}for(let[f,g]of i.police.entries()){i.hunt?.seen&&(g.sweep=null);let x=i.hunt&&!i.hunt.seen?sf(g,i.hunt,f):f&&On(g,i)>13?Xx(i):i;g.cool=Math.max(0,(g.cool||0)-e),g.cool||Yx(g,x,i.hunt?12+i.hunt.heat*1.8+f:9.5+1.3*i.level+d*1.25+f,e);let m=On(g,i)<3.8,p=[i,...i.police.slice(0,f)];if(m){let v=Math.atan2(g.z-i.z,g.x-i.x);for(let _=0;_<32;_++){let y=v+(_%2?1:-1)*Math.ceil(_/2)*Math.PI/16,M=i.x+4.55*Math.cos(y),b=i.z+4.55*Math.sin(y);if(Xs(M,b)&&p.every(A=>On(A,{x:M,z:b})>=3.6)){g.x=M,g.z=b;break}}g.cool=.75,g.delay=0}if(f&&On(g,i.police[0])<3.5){let v=i.police[0],_=Math.atan2(g.z-v.z,g.x-v.x);for(let y=0;y<16;y++){let M=v.x+4.2*Math.cos(_+y*.4),b=v.z+4.2*Math.sin(_+y*.4);if(Xs(M,b)&&On(i,{x:M,z:b})>4){g.x=M,g.z=b;break}}g.cool=.35}m&&!i.inv&&(i.hp--,i.inv=3.5,i.boost=1)}i.hp||(i.status="lose")}var Mh=new WeakMap,$x=.45;function df(i,t,e){if(i.walk||i.status!=="play"||!Number.isFinite(e)||e<=0)return;let n=t;(!t.down||t.up||i.v!==0)&&Mh.delete(i);let s=i.v>0?t.down:i.v<0&&t.up;if(s&&Math.abs(i.v)<=37*e&&(i.v=0),t.down&&!t.up&&i.v===0){let r=Mh.get(i)||0;r<$x-1e-9&&(Mh.set(i,r+e),n={...t,down:!1})}t.up&&t.down&&i.v<0&&(n={...t,down:!1,boost:!1}),(t.up&&t.down&&!i.v||s&&!i.v)&&(n={...t,up:!1,down:!1}),!t.up&&!t.down&&Math.abs(i.v)<=8+1e-9&&(i.v=Math.sign(i.v)*Math.max(0,Math.abs(i.v)-14*e)||0),Ea(i,n,e)}var Ys=[{pick:[96,58],drop:[36,-5],name:"\u6E2F\u7063\u9996\u55AE",fee:100},{pick:[36,-52],drop:[-84,50],name:"\u7063\u57CE\u6025\u4EF6",fee:140,seconds:34},{pick:[-84,5],drop:[96,-57],name:"\u6613\u788E\u5C55\u54C1",fee:180,fragile:!0}];function bh(i,t){let e=Ys[i],[n,s]=t?e.drop:e.pick;return{x:n,z:s,stage:t}}function wh(i){i.job={i:0,start:0,damage:!1,score:0,finished:!1},i.delivery=bh(0,0)}function ff(i){i.delivery?.stage===1&&Ys[i.job.i].fragile&&(i.job.damage=!0)}function pf(i,t){let e=i.job,n=Ys[e.i];return e.finished?"\u4E09\u55AE\u5B8C\u6210 \xB7 "+e.score+" \u5206":i.delivery.stage?n.seconds?t-e.start>n.seconds?"\u5DF2\u903E\u6642\uFF0C\u4ECD\u53EF\u9001\u9054":"\u6025\u4EF6\u734E\u52F5 "+Math.max(0,Math.ceil(n.seconds-t+e.start))+"s":n.fragile?e.damage?"\u5C55\u54C1\u53D7\u640D \xB7 \u4ECD\u53EF\u9001\u9054":"\u6613\u788E \xB7 \u907F\u958B\u8ECA\u8F1B":"\u524D\u5F80\u7DA0\u6AC3\u9001\u4EF6":n.name+" \xB7 \u53D6\u4EF6"}function mf(i,t){let e=i.delivery,n=i.job,s=i.walk;if(!e||!s||Math.hypot(s.x-e.x,s.z-e.z)>=3.1)return null;let r=Ys[n.i];if(!e.stage)return n.start=t,n.damage=!1,i.delivery=bh(n.i,1),{text:r.seconds?"\u5DF2\u53D6\u4EF6\uFF5C34 \u79D2\u5167\u9001\u9054\u53EF\u52A0 100 \u5206":r.fragile?"\u5DF2\u53D6\u4EF6\uFF5C\u907F\u958B\u8ECA\u8F1B\u78B0\u649E\u53EF\u52A0 150 \u5206":"\u5DF2\u53D6\u4EF6\uFF01\u9001\u5230\u7DA0\u8272\u5FEB\u905E\u6AC3",points:0};let o=r.seconds&&t-n.start<=r.seconds?100:r.fragile&&!n.damage?150:0,a=r.fee+o;return n.score+=a,n.i===Ys.length-1?(n.finished=!0,i.delivery=null):i.delivery=bh(++n.i,0),{points:a,text:n.finished?"\u4E09\u55AE\u5B8C\u6210\uFF01\u5171 "+n.score+" \u5206":"\u9001\u9054\u6210\u529F +"+a+"\u3000\u4E0B\u4E00\u55AE\uFF1A"+Ys[n.i].name}}function Oi({x:i,z:t,a:e=0},n,s){return{x:i,z:t,c:Math.cos(e),u:Math.sin(e),w:n,h:s}}function Sh(i,t,e,n){let s=t.x-i.x,r=t.z-i.z,o=s*i.c+r*i.u,a=r*i.c-s*i.u,c=e*i.c+n*i.u,l=n*i.c-e*i.u,h=Math.abs(c)<1e-12,u=Math.abs(l)<1e-12;if(h&&Math.abs(o)>=i.w||u&&Math.abs(a)>=i.h)return!1;let d=h?-1/0:(-i.w-Math.sign(c)*o)/Math.abs(c),f=h?1/0:(i.w-Math.sign(c)*o)/Math.abs(c),g=u?-1/0:(-i.h-Math.sign(l)*a)/Math.abs(l),x=u?1/0:(i.h-Math.sign(l)*a)/Math.abs(l);return Math.max(0,d,g)<Math.min(1,f,x)}var Th=[],gf=[];for(let i of[-60,0,60])for(let t of[-60,0,60])gf.push(Oi({x:i,z:t},22,22)),t!==0?Th.push(Oi({x:i,z:t},22,22)):Th.push(Oi({x:i,z:-1.675},22,20.325),Oi({x:i-7.625,z:20.325},14.375,1.675),Oi({x:i+16.475,z:20.325},5.525,1.675));function xf(i,t,e){let n=i.walk;if(!n)return;let r=(n.z>=18.65&&n.z<22&&Math.abs(n.x-60*Math.round(n.x/60)-8.85)<2.1?Th:gf).slice(),o=[];Number.isFinite(i.x)&&Number.isFinite(i.z)&&r.push(Oi(i,1.65,2.75));function a(d){Sh(d,n,0,0)?o.push(d):r.push(d)}i.delivery&&a(Oi(i.delivery,1.31,1.5));for(let d of t||[])Math.abs(d.x-n.x)<10&&Math.abs(d.z-n.z)<10&&a(Oi(d,1.7,2.9));if(!o.length)return;let c=1/0,l=n.x,h=n.z;function u(d,f){let g=d-n.x,x=f-n.z,m=g*g+x*x;m>=c||Math.max(Math.abs(d),Math.abs(f))>98||o.some(p=>Sh(p,{x:d,z:f},0,0))||r.some(p=>Sh(p,n,g,x))||(c=m,l=d,h=f)}for(let d of o){let _=function(y,M){u(d.x+y*d.c-M*d.u,d.z+y*d.u+M*d.c)},f=n.x-d.x,g=n.z-d.z,x=f*d.c+g*d.u,m=g*d.c-f*d.u,p=d.w+.001,v=d.h+.001;for(let y of[-1,1])_(y*p,m),_(x,y*v);if(!(c<=Math.min(p-Math.abs(x),v-Math.abs(m))**2+1e-9))for(let y of[-1,1]){for(let M=-30;M<=30;M++)_(y*p,M*v/30);for(let M=-18;M<=18;M++)_(M*p/18,y*v)}}n.x=l,n.z=h}var Xf=0,lu=1,Yf=2;var hu=1,Zf=2,hi=3,Ei=0,He=1,tn=2,Ii=0,xs=1,Ss=2,uu=3,du=4,$f=5,Yi=100,jf=101,Jf=102,Kf=103,Qf=104,tp=200,ep=201,np=202,ip=203,tc=204,ec=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,hp=212,up=213,dp=214,Lc=0,Nc=1,Fc=2,vs=3,Dc=4,Bc=5,Uc=6,zc=7,zo=0,fp=1,pp=2,Pi=0,mp=1,gp=2,xp=3,vp=4,yp=5,_p=6,Mp=7;var fu=300,Ts=301,As=302,Oc=303,kc=304,Oo=306,nc=1e3,Xi=1001,ic=1002,mn=1003,bp=1004;var ko=1005;var qn=1006,Vc=1007;var Ki=1008;var $n=1009,pu=1010,mu=1011,Sr=1012,Gc=1013,Qi=1014,jn=1015,Tr=1016,Hc=1017,Wc=1018,Ar=1020,gu=35902,xu=35899,vu=1021,yu=1022,Dn=1023,dr=1026,Er=1027,qc=1028,Xc=1029,_u=1030,Yc=1031;var Zc=1033,Vo=33776,Go=33777,Ho=33778,Wo=33779,$c=35840,jc=35841,Jc=35842,Kc=35843,Qc=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,cl=37814,ll=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,xl=36494,vl=36495,yl=36283,_l=36284,Ml=36285,bl=36286;var ro=2300,sc=2301,Qa=2302,Kh=2400,Qh=2401,tu=2402;var wp=3200,Sp=3201;var wl=0,Tp=1,Li="",Be="srgb",ys="srgb-linear",oo="linear",ge="srgb";var gs=7680;var eu=519,Ap=512,Ep=513,Cp=514,Mu=515,Rp=516,Ip=517,Pp=518,Lp=519,rc=35044,en=35048;var bu="300 es",Wn=2e3,ao=2001;var Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,eo=Math.PI/180,fr=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function jx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jx(i,t,e){return i!==t?(e-i)/(t-i):0}function no(i,t,e){return(1-e)*i+e*t}function Kx(i,t,e,n){return no(i,t,1-Math.exp(-e*n))}function Qx(i,t=1){return t-Math.abs(wu(i,t*2)-t)}function tv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ev(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function iv(i,t){return i+Math.random()*(t-i)}function sv(i){return i*(.5-Math.random())}function rv(i){i!==void 0&&(vf=i);let t=vf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ov(i){return i*eo}function av(i){return i*fr}function cv(i){return(i&i-1)===0&&i!==0}function lv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uv(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sl={DEG2RAD:eo,RAD2DEG:fr,generateUUID:ai,clamp:se,euclideanModulo:wu,mapLinear:jx,inverseLerp:Jx,lerp:no,damp:Kx,pingpong:Qx,smoothstep:tv,smootherstep:ev,randInt:nv,randFloat:iv,randFloatSpread:sv,seededRandom:rv,degToRad:ov,radToDeg:av,isPowerOfTwo:cv,ceilPowerOfTwo:lv,floorPowerOfTwo:hv,setQuaternionFromProperEuler:uv,normalize:me,denormalize:Hn},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,p*v);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let y=a*v;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new O,yf=new Xn,Kt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],M=s[2],b=s[5],A=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*_+c*b,r[6]=o*p+a*y+c*A,r[1]=l*x+h*v+u*M,r[4]=l*m+h*_+u*b,r[7]=l*p+h*y+u*A,r[2]=d*x+f*v+g*M,r[5]=d*m+f*_+g*b,r[8]=d*p+f*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new Kt;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Np(){let i=co("canvas");return i.style.display="block",i}var _f={};function pr(i){i in _f||(_f[i]=!0,console.warn(i))}function Fp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dv(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var le=dv();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=co("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fv=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pv=0,Rh=new O,ln=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=qn,o=Ki,a=Dn,c=$n,l=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ai(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nc:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nc:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=fu;ln.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,M=(p+1)/2,b=(h+d)/4,A=(u+x)/4,E=(g+m)/4;return _>y&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=A/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),Ra.subVectors(this.max,qr),$s.subVectors(t.a,qr),js.subVectors(t.b,qr),Js.subVectors(t.c,qr),ki.subVectors(js,$s),Vi.subVectors(Js,js),ds.subVectors($s,Js);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ds.y,ds.x,0];return!Ih(e,$s,js,Js,Ra)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,$s,js,Js,Ra))?!1:(Ia.crossVectors(ki,Vi),e=[Ia.x,Ia.y,Ia.z],Ih(e,$s,js,Js,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],kn=new O,Ca=new Ln,$s=new O,js=new O,Js=new O,ki=new O,Vi=new O,ds=new O,qr=new O,Ra=new O,Ia=new O,fs=new O;function Ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var mv=new Ln,Xr=new O,Ph=new O,Nn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Ph)),this.expandByPoint(Xr.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new O,Lh=new O,Pa=new O,Gi=new O,Nh=new O,La=new O,Fh=new O,lc=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lh.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=Gi.dot(this.direction),c=-Gi.dot(Pa),l=Gi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lh).addScaledVector(Pa,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){Nh.subVectors(e,t),La.subVectors(n,t),Fh.crossVectors(Nh,La);let o=this.direction.dot(Fh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let c=a*this.direction.dot(La.crossVectors(Gi,La));if(c<0)return null;let l=a*this.direction.dot(Nh.cross(Gi));if(l<0||c+l>o)return null;let h=-a*Gi.dot(Fh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gv,t,xv)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Hi.crossVectors(n,_n),Hi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Hi.crossVectors(n,_n)),Hi.normalize(),Na.crossVectors(_n,Hi),s[0]=Hi.x,s[4]=Na.x,s[8]=_n.x,s[1]=Hi.y,s[5]=Na.y,s[9]=_n.y,s[2]=Hi.z,s[6]=Na.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],M=n[15],b=s[0],A=s[4],E=s[8],S=s[12],w=s[1],P=s[5],z=s[9],F=s[13],D=s[2],N=s[6],U=s[10],Z=s[14],H=s[3],j=s[7],ht=s[11],gt=s[15];return r[0]=o*b+a*w+c*D+l*H,r[4]=o*A+a*P+c*N+l*j,r[8]=o*E+a*z+c*U+l*ht,r[12]=o*S+a*F+c*Z+l*gt,r[1]=h*b+u*w+d*D+f*H,r[5]=h*A+u*P+d*N+f*j,r[9]=h*E+u*z+d*U+f*ht,r[13]=h*S+u*F+d*Z+f*gt,r[2]=g*b+x*w+m*D+p*H,r[6]=g*A+x*P+m*N+p*j,r[10]=g*E+x*z+m*U+p*ht,r[14]=g*S+x*F+m*Z+p*gt,r[3]=v*b+_*w+y*D+M*H,r[7]=v*A+_*P+y*N+M*j,r[11]=v*E+_*z+y*U+M*ht,r[15]=v*S+_*F+y*Z+M*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,_=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,b=e*v+n*_+s*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=v*A,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,t[4]=_*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*A,t[8]=y*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*A,t[12]=M*A,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,_=c*h,y=c*u,M=n.x,b=n.y,A=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+y)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+_)*A,s[9]=(m-v)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Wn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ao)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Wn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ao)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new O,Vn=new $t,gv=new O(0,0,0),xv=new O(1,1,1),Hi=new O,Na=new O,_n=new O,wf=new $t,Sf=new Xn,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vv=0,Tf=new O,Qs=new Xn,bi=new $t,Fa=new O,Yr=new O,yv=new O,_v=new Xn,Af=new O(1,0,0),Ef=new O(0,1,0),Cf=new O(0,0,1),Rf={type:"added"},Mv={type:"removed"},tr={type:"childadded",child:null},Dh={type:"childremoved",child:null},ae=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Fn,n=new Xn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Yr,Fa,this.up):bi.lookAt(Fa,Yr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(bi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mv),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,yv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,_v,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ae.DEFAULT_UP=new O(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new O,wi=new O,Bh=new O,Si=new O,er=new O,nr=new O,If=new O,Uh=new O,zh=new O,Oh=new O,kh=new Te,Vh=new Te,Gh=new Te,Ti=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),wi.subVectors(n,e),Bh.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(wi),c=Gn.dot(Bh),l=wi.dot(wi),h=wi.dot(Bh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return kh.setScalar(0),Vh.setScalar(0),Gh.setScalar(0),kh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,n),Gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),wi.subVectors(t,e),Gn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Gn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),Uh.subVectors(t,n);let c=er.dot(Uh),l=nr.dot(Uh);if(c<=0&&l<=0)return e.copy(n);zh.subVectors(t,s);let h=er.dot(zh),u=nr.dot(zh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(er,o);Oh.subVectors(t,r);let f=er.dot(Oh),g=nr.dot(Oh);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(nr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return If.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(If,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=wu(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hh(o,r,t+1/3),this.g=Hh(o,r,t),this.b=Hh(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(Ke.copy(this),t),Math.round(se(Ke.r*255,0,255))*65536+Math.round(se(Ke.g*255,0,255))*256+Math.round(se(Ke.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Be){le.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Da);let n=no(Wi.h,Da.h,e),s=no(Wi.s,Da.s,e),r=no(Wi.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Et;Et.NAMES=Dp;var bv=0,li=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},de=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new O,Ba=new ut,wv=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}};var uo=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sv=0,Pn=new $t,Wh=new ae,ir=new O,Mn=new Ln,Zr=new Ln,Xe=new O,he=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Mn.min,Zr.min),Mn.expandByPoint(Xe),Xe.addVectors(Mn.max,Zr.max),Mn.expandByPoint(Xe)):(Mn.expandByPoint(Zr.min),Mn.expandByPoint(Zr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),Xe.add(ir)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new O,c[E]=new O;let l=new O,h=new O,u=new O,d=new ut,f=new ut,g=new ut,x=new O,m=new O;function p(E,S,w){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[E].add(x),a[S].add(x),a[w].add(x),c[E].add(m),c[S].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){let w=v[E],P=w.start,z=w.count;for(let F=P,D=P+z;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new O,y=new O,M=new O,b=new O;function A(E){M.fromBufferAttribute(s,E),b.copy(M);let S=a[E];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(b,S);let P=y.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,S=v.length;E<S;++E){let w=v[E],P=w.start,z=w.count;for(let F=P,D=P+z;F<D;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new $t,ps=new lc,Ua=new Nn,Lf=new O,za=new O,Oa=new O,ka=new O,qh=new O,Va=new O,Nf=new O,Ga=new O,Qt=class extends ae{constructor(t=new he,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qh.fromBufferAttribute(u,t),o?Va.addScaledVector(qh,h):Va.addScaledVector(qh.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Ua.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ua,Lf)===null||ps.origin.distanceToSquared(Lf)>(t.far-t.near)**2))&&(Pf.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let b=a.getX(y),A=a.getX(y+1),E=a.getX(y+2);s=Ha(this,p,t,n,l,h,u,b,A,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Ha(this,o,t,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let b=y,A=y+1,E=y+2;s=Ha(this,p,t,n,l,h,u,b,A,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=Ha(this,o,t,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tv(i,t,e,n,s,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ga);return l<e.near||l>e.far?null:{distance:l,point:Ga.clone(),object:i}}function Ha(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,za),i.getVertexPosition(c,Oa),i.getVertexPosition(l,ka);let h=Tv(i,t,e,n,za,Oa,ka,Nf);if(h){let u=new O;Ti.getBarycoord(Nf,za,Oa,ka,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,u,new ut)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Ti.getNormal(za,Oa,ka,d.normal),h.face=d,h.barycoord=u}return h}var _e=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,m,p,v,_,y,M,b,A,E,S){let w=y/A,P=M/E,z=y/2,F=M/2,D=b/2,N=A+1,U=E+1,Z=0,H=0,j=new O;for(let ht=0;ht<U;ht++){let gt=ht*P-F;for(let ct=0;ct<N;ct++){let Ot=ct*w-z;j[x]=Ot*v,j[m]=gt*_,j[p]=D,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(ct/A),u.push(1-ht/E),Z+=1}}for(let ht=0;ht<E;ht++)for(let gt=0;gt<A;gt++){let ct=d+gt+N*ht,Ot=d+gt+N*(ht+1),ne=d+(gt+1)+N*(ht+1),Jt=d+(gt+1)+N*ht;c.push(ct,Ot,Jt),c.push(Ot,ne,Jt),H+=6}a.addGroup(f,H,S),f+=H,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Av(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Bp={clone:Es,merge:nn},Ev=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ev,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},po=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new O,Ff=new ut,Df=new ut,Qe=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Df),e.subVectors(Df,Ff)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,hc=class extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new Qe(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new Qe(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new Qe(sr,rr,t,e);a.layers=this.layers,this.add(a);let c=new Qe(sr,rr,t,e);c.layers=this.layers,this.add(c);let l=new Qe(sr,rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mo=class extends ln{constructor(t=[],e=Ts,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _e(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ii});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=qn),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fe=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rv={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},go=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xo=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new O,xr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vr=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},or,$r=new O,ar=new O,cr=new O,lr=new ut,jr=new ut,Up=new $t,Wa=new O,Jr=new O,qa=new O,Bf=new ut,Xh=new ut,Uf=new ut,yo=class extends ae{constructor(t=new vr){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(e,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new xr(n,3,0,!1)),or.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=or,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xa(Wa.set(-.5,-.5,0),cr,o,ar,s,r),Xa(Jr.set(.5,-.5,0),cr,o,ar,s,r),Xa(qa.set(.5,.5,0),cr,o,ar,s,r),Bf.set(0,0),Xh.set(1,0),Uf.set(1,1);let a=t.ray.intersectTriangle(Wa,Jr,qa,!1,$r);if(a===null&&(Xa(Jr.set(-.5,.5,0),cr,o,ar,s,r),Xh.set(0,1),a=t.ray.intersectTriangle(Wa,qa,Jr,!1,$r),a===null))return;let c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:Ti.getInterpolation($r,Wa,Jr,qa,Bf,Xh,Uf,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xa(i,t,e,n,s,r){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*lr.x-s*lr.y,jr.y=s*lr.x+r*lr.y):jr.copy(lr),i.copy(t),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Up)}var dc=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new $t,zf=new $t,Ya=[],Of=new Ln,Iv=new $t,Kr=new Qt,Qr=new Nn,ke=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Iv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Of.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Qr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),zf.multiplyMatrices(n,hr),Kr.matrixWorld=zf,Kr.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,e.push(c)}Ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(s*this.count),s,this.count,qc,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yh=new O,Pv=new O,Lv=new Kt,ri=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yh.subVectors(n,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lv.getNormalMatrix(t),s=this.coplanarPoint(Yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Nn,Nv=new ut(.5,.5),Za=new O,Zi=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,p-g,M-v).normalize(),s[1].setComponents(l+o,f+h,p+g,M+v).normalize(),s[2].setComponents(l+a,f+u,p+x,M+_).normalize(),s[3].setComponents(l-a,f-u,p-x,M-_).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,M-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,M-y).normalize(),e===Wn)s[5].setComponents(l+c,f+d,p+m,M+y).normalize();else if(e===ao)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Nv.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yn=class extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_o=class extends ln{constructor(t,e,n=Qi,s,r,o,a=mn,c=mn,l,h=dr,u=1){if(h!==dr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mo=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var _s=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){let y=new O,M=new O,b=0,A=(e-t)/n;for(let E=0;E<=r;E++){let S=[],w=E/r,P=w*(e-t)+t;for(let z=0;z<=s;z++){let F=z/s,D=F*c+a,N=Math.sin(D),U=Math.cos(D);M.x=P*N,M.y=-w*n+m,M.z=P*U,u.push(M.x,M.y,M.z),y.set(N,A,U).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-w),S.push(g++)}x.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let w=x[S][E],P=x[S+1][E],z=x[S+1][E+1],F=x[S][E+1];(t>0||S!==0)&&(h.push(w,P,F),b+=3),(e>0||S!==r-1)&&(h.push(P,z,F),b+=3)}l.addGroup(p,b,0),p+=b}function _(y){let M=g,b=new ut,A=new O,E=0,S=y===!0?t:e,w=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let z=0;z<=s;z++){let D=z/s*c+a,N=Math.cos(D),U=Math.sin(D);A.x=S*U,A.y=m*w,A.z=S*N,u.push(A.x,A.y,A.z),d.push(0,w,0),b.x=N*.5+.5,b.y=U*.5*w+.5,f.push(b.x,b.y),g++}for(let z=0;z<s;z++){let F=M+z,D=P+z;y===!0?h.push(D,D+1,F):h.push(D+1,D,F),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fc=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new O,y=new O,M=new O;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],y),f(e[b+2],M),c(_,y,M,v)}function c(v,_,y,M){let b=M+1,A=[];for(let E=0;E<=b;E++){A[E]=[];let S=v.clone().lerp(y,E/b),w=_.clone().lerp(y,E/b),P=b-E;for(let z=0;z<=P;z++)z===0&&E===b?A[E][z]=S:A[E][z]=S.clone().lerp(w,z/P)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){let w=Math.floor(S/2);S%2===0?(d(A[E][w+1]),d(A[E+1][w]),d(A[E][w])):(d(A[E][w+1]),d(A[E+1][w+1]),d(A[E+1][w]))}}function l(v){let _=new O;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new O;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],b=Math.max(_,y,M),A=Math.min(_,y,M);b>.9&&A<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new O,_=new O,y=new O,M=new O,b=new ut,A=new ut,E=new ut;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),b.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),M.copy(v).add(_).add(y).divideScalar(3);let P=m(M);x(b,w+0,v,P),x(A,w+2,_,P),x(E,w+4,y,P)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new $t;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_r=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pc=class extends _r{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $a=new O,Zh=new Au,$h=new Au,jh=new Au,mc=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($a.subVectors(s[0],s[1]).add(s[0]),l=$a);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),$h.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),jh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$h.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),jh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zh.calc(c),$h.calc(c),jh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Fv(i,t){let e=1-i;return e*e*t}function Dv(i,t){return 2*(1-i)*i*t}function Bv(i,t){return i*i*t}function io(i,t,e,n){return Fv(i,t)+Dv(i,e)+Bv(i,n)}function Uv(i,t){let e=1-i;return e*e*e*t}function zv(i,t){let e=1-i;return 3*e*e*i*t}function Ov(i,t){return 3*(1-i)*i*i*t}function kv(i,t){return i*i*i*t}function so(i,t,e,n,s){return Uv(i,t)+zv(i,e)+Ov(i,n)+kv(i,s)}var bo=class extends bn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends bn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y),so(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends bn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends bn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends bn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y),io(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(kf(a,c.x,l.x,h.x,u.x),kf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},nu=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:bo,CubicBezierCurve3:gc,EllipseCurve:_r,LineCurve:wo,LineCurve3:xc,QuadraticBezierCurve:So,QuadraticBezierCurve3:vc,SplineCurve:To}),yc=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nu[s.type]().fromJSON(s))}return this}},Ao=class extends yc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new So(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new bo(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new To(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new _r(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends Ao{constructor(t){super(t),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ao().fromJSON(s))}return this}};function Vv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Xv(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Eo(r,o,e,a,c,l,0),o}function zp(i,t,e,n,s){let r;if(s===iy(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Vf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Vf(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(Ro(r),r=r.next),r}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Hv(i,n,s,r):Gv(i)){t.push(c.i,i.i,l.i),Ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wv(bs(i),t),Eo(i,t,e,n,s,r,2)):o===2&&qv(i,t,e,n,s,r):Eo(bs(i),t,e,n,s,r,1);break}}}function Gv(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&to(s,a,r,c,o,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=iu(f,g,t,e,n),v=iu(x,m,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&to(a,h,c,u,l,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,c,u,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&to(a,h,c,u,l,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,c,u,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&kp(n,e,e.next,s)&&Co(n,s)&&Co(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return bs(e)}function qv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ty(o,a)){let c=Vp(o,a);o=bs(o,o.next),c=bs(c,c.next),Eo(o,t,e,n,s,r,0),Eo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xv(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=zp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qv(l))}s.sort(Yv);for(let r=0;r<s.length;r++)e=Zv(s[r],e);return e}function Yv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zv(i,t){let e=$v(i,t);if(!e)return t;let n=Vp(e,i);return bs(n,n.next),bs(e,e.next)}function $v(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Op(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Co(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jv(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function Jv(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kv(s)}function Kv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function to(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Op(i,t,e,n,s,r,o,a)}function ty(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ey(i,t)&&(Co(i,t)&&Co(t,i)&&ny(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Mr(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function kp(i,t,e,n){let s=Ja(Ie(i,t,e)),r=Ja(Ie(i,t,n)),o=Ja(Ie(e,n,i)),a=Ja(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&ja(i,e,t)||r===0&&ja(i,n,t)||o===0&&ja(e,i,n)||a===0&&ja(e,t,n))}function ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function ey(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Co(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function ny(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vp(i,t){let e=su(i.i,i.x,i.y),n=su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vf(i,t,e,n){let s=su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ru=class{static triangulate(t,e,n=2){return Vv(t,e,n)}},oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gf(t),Hf(n,t);let o=t.length;e.forEach(Gf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Hf(n,e[c]);let a=ru.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Io=class i extends he{constructor(t=new Ri([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:sy,_,y=!1,M,b,A,E;p&&(_=p.getSpacedPoints(h),y=!0,d=!1,M=p.computeFrenetFrames(h,!1),b=new O,A=new O,E=new O),d||(m=0,f=0,g=0,x=0);let S=a.extractPoints(l),w=S.shape,P=S.holes;if(!oi.isClockWise(w)){w=w.reverse();for(let et=0,nt=P.length;et<nt;et++){let Q=P[et];oi.isClockWise(Q)&&(P[et]=Q.reverse())}}function F(et){let Q=10000000000000001e-36,tt=et[0];for(let xt=1;xt<=et.length;xt++){let lt=xt%et.length,vt=et[lt],Gt=vt.x-tt.x,at=vt.y-tt.y,I=Gt*Gt+at*at,T=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(tt.x),Math.abs(tt.y)),G=Q*T*T;if(I<=G){et.splice(lt,1),xt--;continue}tt=vt}}F(w),P.forEach(F);let D=P.length,N=w;for(let et=0;et<D;et++){let nt=P[et];w=w.concat(nt)}function U(et,nt,Q){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(nt,Q)}let Z=w.length;function H(et,nt,Q){let tt,xt,lt,vt=et.x-nt.x,Gt=et.y-nt.y,at=Q.x-et.x,I=Q.y-et.y,T=vt*vt+Gt*Gt,G=vt*I-Gt*at;if(Math.abs(G)>Number.EPSILON){let X=Math.sqrt(T),ot=Math.sqrt(at*at+I*I),K=nt.x-Gt/X,Dt=nt.y+vt/X,yt=Q.x-I/ot,Lt=Q.y+at/ot,Nt=((yt-K)*I-(Lt-Dt)*at)/(vt*I-Gt*at);tt=K+vt*Nt-et.x,xt=Dt+Gt*Nt-et.y;let dt=tt*tt+xt*xt;if(dt<=2)return new ut(tt,xt);lt=Math.sqrt(dt/2)}else{let X=!1;vt>Number.EPSILON?at>Number.EPSILON&&(X=!0):vt<-Number.EPSILON?at<-Number.EPSILON&&(X=!0):Math.sign(Gt)===Math.sign(I)&&(X=!0),X?(tt=-Gt,xt=vt,lt=Math.sqrt(T)):(tt=vt,xt=Gt,lt=Math.sqrt(T/2))}return new ut(tt/lt,xt/lt)}let j=[];for(let et=0,nt=N.length,Q=nt-1,tt=et+1;et<nt;et++,Q++,tt++)Q===nt&&(Q=0),tt===nt&&(tt=0),j[et]=H(N[et],N[Q],N[tt]);let ht=[],gt,ct=j.concat();for(let et=0,nt=D;et<nt;et++){let Q=P[et];gt=[];for(let tt=0,xt=Q.length,lt=xt-1,vt=tt+1;tt<xt;tt++,lt++,vt++)lt===xt&&(lt=0),vt===xt&&(vt=0),gt[tt]=H(Q[tt],Q[lt],Q[vt]);ht.push(gt),ct=ct.concat(gt)}let Ot;if(m===0)Ot=oi.triangulateShape(N,P);else{let et=[],nt=[];for(let Q=0;Q<m;Q++){let tt=Q/m,xt=f*Math.cos(tt*Math.PI/2),lt=g*Math.sin(tt*Math.PI/2)+x;for(let vt=0,Gt=N.length;vt<Gt;vt++){let at=U(N[vt],j[vt],lt);k(at.x,at.y,-xt),tt===0&&et.push(at)}for(let vt=0,Gt=D;vt<Gt;vt++){let at=P[vt];gt=ht[vt];let I=[];for(let T=0,G=at.length;T<G;T++){let X=U(at[T],gt[T],lt);k(X.x,X.y,-xt),tt===0&&I.push(X)}tt===0&&nt.push(I)}}Ot=oi.triangulateShape(et,nt)}let ne=Ot.length,Jt=g+x;for(let et=0;et<Z;et++){let nt=d?U(w[et],ct[et],Jt):w[et];y?(A.copy(M.normals[0]).multiplyScalar(nt.x),b.copy(M.binormals[0]).multiplyScalar(nt.y),E.copy(_[0]).add(A).add(b),k(E.x,E.y,E.z)):k(nt.x,nt.y,0)}for(let et=1;et<=h;et++)for(let nt=0;nt<Z;nt++){let Q=d?U(w[nt],ct[nt],Jt):w[nt];y?(A.copy(M.normals[et]).multiplyScalar(Q.x),b.copy(M.binormals[et]).multiplyScalar(Q.y),E.copy(_[et]).add(A).add(b),k(E.x,E.y,E.z)):k(Q.x,Q.y,u/h*et)}for(let et=m-1;et>=0;et--){let nt=et/m,Q=f*Math.cos(nt*Math.PI/2),tt=g*Math.sin(nt*Math.PI/2)+x;for(let xt=0,lt=N.length;xt<lt;xt++){let vt=U(N[xt],j[xt],tt);k(vt.x,vt.y,u+Q)}for(let xt=0,lt=P.length;xt<lt;xt++){let vt=P[xt];gt=ht[xt];for(let Gt=0,at=vt.length;Gt<at;Gt++){let I=U(vt[Gt],gt[Gt],tt);y?k(I.x,I.y+_[h-1].y,_[h-1].x+Q):k(I.x,I.y,u+Q)}}}J(),st();function J(){let et=s.length/3;if(d){let nt=0,Q=Z*nt;for(let tt=0;tt<ne;tt++){let xt=Ot[tt];it(xt[2]+Q,xt[1]+Q,xt[0]+Q)}nt=h+m*2,Q=Z*nt;for(let tt=0;tt<ne;tt++){let xt=Ot[tt];it(xt[0]+Q,xt[1]+Q,xt[2]+Q)}}else{for(let nt=0;nt<ne;nt++){let Q=Ot[nt];it(Q[2],Q[1],Q[0])}for(let nt=0;nt<ne;nt++){let Q=Ot[nt];it(Q[0]+Z*h,Q[1]+Z*h,Q[2]+Z*h)}}n.addGroup(et,s.length/3-et,0)}function st(){let et=s.length/3,nt=0;At(N,nt),nt+=N.length;for(let Q=0,tt=P.length;Q<tt;Q++){let xt=P[Q];At(xt,nt),nt+=xt.length}n.addGroup(et,s.length/3-et,1)}function At(et,nt){let Q=et.length;for(;--Q>=0;){let tt=Q,xt=Q-1;xt<0&&(xt=et.length-1);for(let lt=0,vt=h+m*2;lt<vt;lt++){let Gt=Z*lt,at=Z*(lt+1),I=nt+tt+Gt,T=nt+xt+Gt,G=nt+xt+at,X=nt+tt+at;_t(I,T,G,X)}}}function k(et,nt,Q){c.push(et),c.push(nt),c.push(Q)}function it(et,nt,Q){Ut(et),Ut(nt),Ut(Q);let tt=s.length/3,xt=v.generateTopUV(n,s,tt-3,tt-2,tt-1);B(xt[0]),B(xt[1]),B(xt[2])}function _t(et,nt,Q,tt){Ut(et),Ut(nt),Ut(tt),Ut(nt),Ut(Q),Ut(tt);let xt=s.length/3,lt=v.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);B(lt[0]),B(lt[1]),B(lt[3]),B(lt[1]),B(lt[2]),B(lt[3])}function Ut(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function B(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ry(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nu[s.type]().fromJSON(s)),new i(n,t.options)}},sy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-u),new ut(d,1-g),new ut(x,1-p)]:[new ut(a,1-c),new ut(h,1-u),new ut(f,1-g),new ut(m,1-p)]}};function ry(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var br=class i extends fc{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hn=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),M=v+1+l*(p+1),b=v+1+l*p;f.push(_,y,b),f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Po=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new O,g=new ut;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,M=v+n+2,b=v+1;a.push(_,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Lo=class i extends he{constructor(t=new Ri([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];oi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=oi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],_=v[0]+u,y=v[1]+u,M=v[2]+u;n.push(_,y,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return oy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function oy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Zn=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],M=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(_,y,b),(p!==n-1||c<Math.PI)&&f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wr=class extends li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ye=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_c=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ka(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,c=2*n-e;break;case tu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[u+M];return r}},wc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Sc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case sc:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ay(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=sc;var ji=class extends wn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ro;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="color";var Ac=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="number";var Ec=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},No=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends wn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ro;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gp=new Rc,Ic=class{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Do=class extends Fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jh=new $t,Wf=new O,qf=new O,ou=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bo=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ou{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eu="\\[\\]\\.:\\/",cy=new RegExp("["+Eu+"]","g"),Cu="[^"+Eu+"]",ly="[^"+Eu.replace("\\.","")+"]",hy=/((?:WC+[\/:])*)/.source.replace("WC",Cu),uy=/(WCOD+)?/.source.replace("WCOD",ly),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),py=new RegExp("^"+hy+uy+dy+fy+"$"),my=["material","materials","bones","map"],cu=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(t){let e=py.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);my.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=cu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dT=new Float32Array(1);function Ru(i,t,e,n){let s=gy(n);switch(e){case vu:return i*t;case qc:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case $c:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case Qc:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gy(i){switch(i){case $n:case pu:return{byteLength:1,components:1};case Sr:case mu:case Tr:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Qi:case Gc:case jn:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function My(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ay=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,By=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,p_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,__=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,M_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,P_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,o1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,C1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,R1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,I1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,k1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,G1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,X1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:by,alphahash_pars_fragment:wy,alphamap_fragment:Sy,alphamap_pars_fragment:Ty,alphatest_fragment:Ay,alphatest_pars_fragment:Ey,aomap_fragment:Cy,aomap_pars_fragment:Ry,batching_pars_vertex:Iy,batching_vertex:Py,begin_vertex:Ly,beginnormal_vertex:Ny,bsdfs:Fy,iridescence_fragment:Dy,bumpmap_pars_fragment:By,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:Oy,clipping_planes_vertex:ky,color_fragment:Vy,color_pars_fragment:Gy,color_pars_vertex:Hy,color_vertex:Wy,common:qy,cube_uv_reflection_fragment:Xy,defaultnormal_vertex:Yy,displacementmap_pars_vertex:Zy,displacementmap_vertex:$y,emissivemap_fragment:jy,emissivemap_pars_fragment:Jy,colorspace_fragment:Ky,colorspace_pars_fragment:Qy,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:c_,gradientmap_pars_fragment:l_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:v_,lights_physical_fragment:y_,lights_physical_pars_fragment:__,lights_fragment_begin:M_,lights_fragment_maps:b_,lights_fragment_end:w_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:E_,map_fragment:C_,map_pars_fragment:R_,map_particle_fragment:I_,map_particle_pars_fragment:P_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:N_,morphinstance_vertex:F_,morphcolor_vertex:D_,morphnormal_vertex:B_,morphtarget_pars_vertex:U_,morphtarget_vertex:z_,normal_fragment_begin:O_,normal_fragment_maps:k_,normal_pars_fragment:V_,normal_pars_vertex:G_,normal_vertex:H_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:Z_,opaque_fragment:$_,packing:j_,premultiplied_alpha_fragment:J_,project_vertex:K_,dithering_fragment:Q_,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:d1,tonemapping_fragment:f1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:x1,uv_pars_vertex:v1,uv_vertex:y1,worldpos_vertex:_1,background_vert:M1,background_frag:b1,backgroundCube_vert:w1,backgroundCube_frag:S1,cube_vert:T1,cube_frag:A1,depth_vert:E1,depth_frag:C1,distanceRGBA_vert:R1,distanceRGBA_frag:I1,equirect_vert:P1,equirect_frag:L1,linedashed_vert:N1,linedashed_frag:F1,meshbasic_vert:D1,meshbasic_frag:B1,meshlambert_vert:U1,meshlambert_frag:z1,meshmatcap_vert:O1,meshmatcap_frag:k1,meshnormal_vert:V1,meshnormal_frag:G1,meshphong_vert:H1,meshphong_frag:W1,meshphysical_vert:q1,meshphysical_frag:X1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:$1,points_frag:j1,shadow_vert:J1,shadow_frag:K1,sprite_vert:Q1,sprite_frag:tM},bt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ui={basic:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:nn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:nn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:nn([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:nn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:nn([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:nn([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:nn([bt.common,bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:nn([bt.lights,bt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ui.physical={uniforms:nn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Tl={r:0,b:0,g:0},Cs=new Fn,eM=new $t;function nM(i,t,e,n,s,r,o){let a=new Et(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Oo)?(h===void 0&&(h=new Qt(new _e(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Es(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(Cs)),h.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qt(new hn(2,2),new Ue({name:"BackgroundMaterial",uniforms:Es(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Tl,Tu(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:v}}function iM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,P,z,F,D){let N=!1,U=u(F,z,P);r!==U&&(r=U,l(r.object)),N=f(w,F,z,D),N&&g(w,F,z,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(w,P,z,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,P,z){let F=z.wireframe===!0,D=n[w.id];D===void 0&&(D={},n[w.id]=D);let N=D[P.id];N===void 0&&(N={},D[P.id]=N);let U=N[F];return U===void 0&&(U=d(c()),N[F]=U),U}function d(w){let P=[],z=[],F=[];for(let D=0;D<e;D++)P[D]=0,z[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,P,z,F){let D=r.attributes,N=P.attributes,U=0,Z=z.getAttributes();for(let H in Z)if(Z[H].location>=0){let ht=D[H],gt=N[H];if(gt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(w,P,z,F){let D={},N=P.attributes,U=0,Z=z.getAttributes();for(let H in Z)if(Z[H].location>=0){let ht=N[H];ht===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor));let gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),D[H]=gt,U++}r.attributes=D,r.attributesNum=U,r.index=F}function x(){let w=r.newAttributes;for(let P=0,z=w.length;P<z;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let z=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;z[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),D[w]!==P&&(i.vertexAttribDivisor(w,P),D[w]=P)}function v(){let w=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==w[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function _(w,P,z,F,D,N,U){U===!0?i.vertexAttribIPointer(w,P,z,D,N):i.vertexAttribPointer(w,P,z,F,D,N)}function y(w,P,z,F){x();let D=F.attributes,N=z.getAttributes(),U=P.defaultAttributeValues;for(let Z in N){let H=N[Z];if(H.location>=0){let j=D[Z];if(j===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let ht=j.normalized,gt=j.itemSize,ct=t.get(j);if(ct===void 0)continue;let Ot=ct.buffer,ne=ct.type,Jt=ct.bytesPerElement,J=ne===i.INT||ne===i.UNSIGNED_INT||j.gpuType===Gc;if(j.isInterleavedBufferAttribute){let st=j.data,At=st.stride,k=j.offset;if(st.isInstancedInterleavedBuffer){for(let it=0;it<H.locationSize;it++)p(H.location+it,st.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<H.locationSize;it++)m(H.location+it);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let it=0;it<H.locationSize;it++)_(H.location+it,gt/H.locationSize,ne,ht,At*Jt,(k+gt/H.locationSize*it)*Jt,J)}else{if(j.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,j.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let st=0;st<H.locationSize;st++)_(H.location+st,gt/H.locationSize,ne,ht,gt*Jt,gt/H.locationSize*st*Jt,J)}}else if(U!==void 0){let ht=U[Z];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(H.location,ht);break;case 3:i.vertexAttrib3fv(H.location,ht);break;case 4:i.vertexAttrib4fv(H.location,ht);break;default:i.vertexAttrib1fv(H.location,ht)}}}}v()}function M(){E();for(let w in n){let P=n[w];for(let z in P){let F=P[z];for(let D in F)h(F[D].object),delete F[D];delete P[z]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let z in P){let F=P[z];for(let D in F)h(F[D].object),delete F[D];delete P[z]}delete n[w.id]}function A(w){for(let P in n){let z=n[P];if(z[w.id]===void 0)continue;let F=z[w.id];for(let D in F)h(F[D].object),delete F[D];delete z[w.id]}}function E(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function sM(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function oM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(g,d,_,f);for(let M=0;M!==_;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function aM(i){let t=new WeakMap;function e(o,a){return a===Oc?o.mapping=Ts:a===kc&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rr=4,Hp=[.125,.215,.35,.446,.526,.582],Ps=20,Iu=new Bo,Wp=new Et,Pu=null,Lu=0,Nu=0,Fu=!1,Is=(1+Math.sqrt(5))/2,Cr=1/Is,qp=[new O(-Is,Cr,0),new O(Is,Cr,0),new O(-Cr,0,Is),new O(Cr,0,Is),new O(0,Is,-Cr),new O(0,Is,Cr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],cM=new O,Cl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cM}=r;Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pu,Lu,Nu),this._renderer.xr.enabled=Fu,t.scissorTest=!1,Al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Tr,format:Dn,colorSpace:ys,depthBuffer:!1},s=Xp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lM(r)),this._blurMaterial=hM(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Iu)}_sceneToCubeUV(t,e,n,s,r){let c=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wp),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new de({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new Qt(new _e,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Wp),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Al(s,y*M,_>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ts||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Al(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Iu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qp[(s-r-1)%qp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let p=[],v=0;for(let A=0;A<Ps;++A){let E=A/x,S=Math.exp(-E*E/2);p.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],M=3*y*(s>_-Rr?s-_+Rr:0),b=4*(this._cubeSize-y);Al(e,M,b,3*y,2*y),c.setRenderTarget(e),c.render(u,Iu)}};function lM(i){let t=[],e=[],n=[],s=i,r=i-Rr+1+Hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Rr?c=Hp[o-i+Rr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){let A=b%3*2/3-1,E=b>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];v.set(S,x*g*b),_.set(d,m*g*b);let w=[b,b,b,b,b,b];y.set(w,p*g*b)}let M=new he;M.setAttribute("position",new xe(v,x)),M.setAttribute("uv",new xe(_,m)),M.setAttribute("faceIndex",new xe(y,p)),t.push(M),s>Rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xp(i,t,e){let n=new ci(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hM(i,t,e){let n=new Float32Array(Ps),s=new O(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Yp(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Zp(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function uM(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oc||c===kc,h=c===Ts||c===As;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Cl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fM(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],b=v[_+1],A=v[_+2];d.push(M,b,b,A,A,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,b=_+1,A=_+2;d.push(M,b,b,A,A,M)}}else return;let m=new(Su(d)?fo:uo)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function pM(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gM(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*M*4*u),A=new lo(b,y,M,u);A.type=jn,A.needsUpdate=!0;let E=_*4;for(let w=0;w<u;w++){let P=m[w],z=p[w],F=v[w],D=y*M*4*w;for(let N=0;N<P.count;N++){let U=N*E;f===!0&&(s.fromBufferAttribute(P,N),b[D+U+0]=s.x,b[D+U+1]=s.y,b[D+U+2]=s.z,b[D+U+3]=0),g===!0&&(s.fromBufferAttribute(z,N),b[D+U+4]=s.x,b[D+U+5]=s.y,b[D+U+6]=s.z,b[D+U+7]=0),x===!0&&(s.fromBufferAttribute(F,N),b[D+U+8]=s.x,b[D+U+9]=s.y,b[D+U+10]=s.z,b[D+U+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ut(y,M)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xM(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fm=new ln,$p=new _o(1,1),pm=new lo,mm=new cc,gm=new mo,jp=[],Jp=[],Kp=new Float32Array(16),Qp=new Float32Array(9),tm=new Float32Array(4);function Pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Il(i,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function _M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function bM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;tm.set(n),i.uniformMatrix2fv(this.addr,!1,tm),qe(e,n)}}function wM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),qe(e,n)}}function SM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Kp.set(n),i.uniformMatrix4fv(this.addr,!1,Kp),qe(e,n)}}function TM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function AM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function CM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function RM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function NM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($p.compareFunction=Mu,r=$p):r=fm,e.setTexture2D(t||r,s)}function FM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mm,s)}function DM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gm,s)}function BM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pm,s)}function UM(i){switch(i){case 5126:return vM;case 35664:return yM;case 35665:return _M;case 35666:return MM;case 35674:return bM;case 35675:return wM;case 35676:return SM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return EM;case 35669:case 35673:return CM;case 5125:return RM;case 36294:return IM;case 36295:return PM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return BM}}function zM(i,t){i.uniform1fv(this.addr,t)}function OM(i,t){let e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function kM(i,t){let e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function VM(i,t){let e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function GM(i,t){let e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function HM(i,t){let e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function WM(i,t){let e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qM(i,t){i.uniform1iv(this.addr,t)}function XM(i,t){i.uniform2iv(this.addr,t)}function YM(i,t){i.uniform3iv(this.addr,t)}function ZM(i,t){i.uniform4iv(this.addr,t)}function $M(i,t){i.uniform1uiv(this.addr,t)}function jM(i,t){i.uniform2uiv(this.addr,t)}function JM(i,t){i.uniform3uiv(this.addr,t)}function KM(i,t){i.uniform4uiv(this.addr,t)}function QM(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fm,r[o])}function tb(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mm,r[o])}function eb(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gm,r[o])}function nb(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pm,r[o])}function ib(i){switch(i){case 5126:return zM;case 35664:return OM;case 35665:return kM;case 35666:return VM;case 35674:return GM;case 35675:return HM;case 35676:return WM;case 5124:case 35670:return qM;case 35667:case 35671:return XM;case 35668:case 35672:return YM;case 35669:case 35673:return ZM;case 5125:return $M;case 36294:return jM;case 36295:return JM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return nb}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=UM(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ib(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function em(i,t){i.seq.push(t),i.map[t.id]=t}function sb(i,t,e){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),o=Du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){em(e,l===void 0?new Bu(a,i,t):new Uu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new zu(a),em(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sb(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rb=37297,ob=0;function ab(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var im=new Kt;function cb(i){le._getMatrix(im,le.workingColorSpace,i);let t=`mat3( ${im.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ab(i.getShaderSource(t),a)}else return r}function lb(i,t){let e=cb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hb(i,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case xp:e="Cineon";break;case vp:e="ACESFilmic";break;case _p:e="AgX";break;case Mp:e="Neutral";break;case yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new O;function ub(){le.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function fb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function rm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function om(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(mb,xb)}var gb=new Map;function xb(i,t){let e=ie[t];if(e===void 0){let n=gb.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ou(e)}var vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(i){return i.replace(vb,yb)}function yb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _b(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Mb(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bb(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function wb(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zo:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function Sb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_b(e),l=Mb(e),h=bb(e),u=wb(e),d=Sb(e),f=db(e),g=fb(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Pi?hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),ub(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Ou(o),o=rm(o,e),o=om(o,e),a=Ou(a),a=rm(a,e),a=om(a,e),o=am(o),a=am(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,M=nm(s,s.VERTEX_SHADER,_),b=nm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(b)||"",N=z.trim(),U=F.trim(),Z=D.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{let ht=sm(s,M,"vertex"),gt=sm(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ht+`
`+gt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||Z==="")&&(j=!1);j&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(M),s.deleteShader(b),E=new Ir(s,x),S=pb(s,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,rb)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ob++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var Ab=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=Ab++,this.code=t,this.usedTimes=0}};function Eb(i,t,e,n,s,r,o){let a=new ho,c=new ku,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,P,z,F){let D=z.fog,N=F.geometry,U=S.isMeshStandardMaterial?z.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),H=Z&&Z.mapping===Oo?Z.image.height:null,j=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ht=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,gt=ht!==void 0?ht.length:0,ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let Ot,ne,Jt,J;if(j){let fe=ui[j];Ot=fe.vertexShader,ne=fe.fragmentShader}else Ot=S.vertexShader,ne=S.fragmentShader,c.update(S),Jt=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);let st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),k=F.isInstancedMesh===!0,it=F.isBatchedMesh===!0,_t=!!S.map,Ut=!!S.matcap,B=!!Z,et=!!S.aoMap,nt=!!S.lightMap,Q=!!S.bumpMap,tt=!!S.normalMap,xt=!!S.displacementMap,lt=!!S.emissiveMap,vt=!!S.metalnessMap,Gt=!!S.roughnessMap,at=S.anisotropy>0,I=S.clearcoat>0,T=S.dispersion>0,G=S.iridescence>0,X=S.sheen>0,ot=S.transmission>0,K=at&&!!S.anisotropyMap,Dt=I&&!!S.clearcoatMap,yt=I&&!!S.clearcoatNormalMap,Lt=I&&!!S.clearcoatRoughnessMap,Nt=G&&!!S.iridescenceMap,dt=G&&!!S.iridescenceThicknessMap,Tt=X&&!!S.sheenColorMap,Wt=X&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,wt=!!S.specularColorMap,te=!!S.specularIntensityMap,V=ot&&!!S.transmissionMap,mt=ot&&!!S.thicknessMap,Mt=!!S.gradientMap,It=!!S.alphaMap,ft=S.alphaTest>0,rt=!!S.alphaHash,Ft=!!S.extensions,Yt=Pi;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let Me={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Ot,fragmentShader:ne,defines:S.defines,customVertexShaderID:Jt,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:it,batchingColor:it&&F._colorsTexture!==null,instancing:k,instancingColor:k&&F.instanceColor!==null,instancingMorph:k&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ys,alphaToCoverage:!!S.alphaToCoverage,map:_t,matcap:Ut,envMap:B,envMapMode:B&&Z.mapping,envMapCubeUVHeight:H,aoMap:et,lightMap:nt,bumpMap:Q,normalMap:tt,displacementMap:d&&xt,emissiveMap:lt,normalMapObjectSpace:tt&&S.normalMapType===Tp,normalMapTangentSpace:tt&&S.normalMapType===wl,metalnessMap:vt,roughnessMap:Gt,anisotropy:at,anisotropyMap:K,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Lt,dispersion:T,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:dt,sheen:X,sheenColorMap:Tt,sheenRoughnessMap:Wt,specularMap:Bt,specularColorMap:wt,specularIntensityMap:te,transmission:ot,transmissionMap:V,thicknessMap:mt,gradientMap:Mt,opaque:S.transparent===!1&&S.blending===xs&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:rt,combine:S.combine,mapUv:_t&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:nt&&x(S.lightMap.channel),bumpMapUv:Q&&x(S.bumpMap.channel),normalMapUv:tt&&x(S.normalMap.channel),displacementMapUv:xt&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:vt&&x(S.metalnessMap.channel),roughnessMapUv:Gt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Dt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(S.sheenRoughnessMap.channel),specularMapUv:Bt&&x(S.specularMap.channel),specularColorMapUv:wt&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:mt&&x(S.thicknessMap.channel),alphaMapUv:It&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(tt||at),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(_t||It),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:ct,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:_t&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(w,S),_(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=g[S.type],P;if(w){let z=ui[w];P=Bp.clone(z.uniforms)}else P=S.uniforms;return P}function M(S,w){let P;for(let z=0,F=h.length;z<F;z++){let D=h[z];if(D.cacheKey===w){P=D,++P.usedTimes;break}}return P===void 0&&(P=new Tb(i,w,S,r),h.push(P)),P}function b(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:E}}function Cb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Rb),n.length>1&&n.sort(d||lm),s.length>1&&s.sort(d||lm)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ib(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hm,i.set(n,[o])):s>=r.length?(o=new hm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Et};break;case"SpotLight":e={position:new O,direction:new O,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Lb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nb=0;function Fb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Db(i){let t=new Pb,e=Lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new $t,o=new $t;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,M=0,b=0,A=0;l.sort(Fb);for(let S=0,w=l.length;S<w;S++){let P=l[S],z=P.color,F=P.intensity,D=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],F);A++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=U,f++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(z).multiplyScalar(F),U.distance=D,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;let Z=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Z.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=N,y++}x++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(z).multiplyScalar(F),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let Z=P.shadow,H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=U,g++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(F),U.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=A,n.version=Nb++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function um(i){let t=new Db(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new um(i),t.set(s,[a])):r>=o.length?(a=new um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ob(i,t,e){let n=new Zi,s=new ut,r=new ut,o=new Te,a=new _c({depthPacking:Sp}),c=new Mc,l={},h=e.maxTextureSize,u={[Ei]:He,[He]:Ei,[tn]:tn},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ub,fragmentShader:zb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let p=this.type;this.render=function(b,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ii),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==hi&&this.type===hi,D=p===hi&&this.type!==hi;for(let N=0,U=b.length;N<U;N++){let Z=b[N],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||F===!0||D===!0){let gt=this.type!==hi?{minFilter:mn,magFilter:mn}:{};H.map!==null&&H.map.dispose(),H.map=new ci(s.x,s.y,gt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ht=H.getViewportCount();for(let gt=0;gt<ht;gt++){let ct=H.getViewport(gt);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),z.viewport(o),H.updateMatrices(Z,gt),n=H.getFrustum(),y(A,E,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===hi&&v(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,P)};function v(b,A){let E=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,E,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,E,f,x,null)}function _(b,A,E,S){let w=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=w.uuid,F=A.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let N=D[F];N===void 0&&(N=w.clone(),D[F]=N,A.addEventListener("dispose",M)),w=N}if(w.visible=A.visible,w.wireframe=A.wireframe,S===hi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=i.properties.get(w);z.light=E}return w}function y(b,A,E,S,w){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===hi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=t.update(b),D=b.material;if(Array.isArray(D)){let N=F.groups;for(let U=0,Z=N.length;U<Z;U++){let H=N[U],j=D[H.materialIndex];if(j&&j.visible){let ht=_(b,j,S,w);b.onBeforeShadow(i,b,A,E,F,ht,H),i.renderBufferDirect(E,null,F,ht,b,H),b.onAfterShadow(i,b,A,E,F,ht,H)}}}else if(D.visible){let N=_(b,D,S,w);b.onBeforeShadow(i,b,A,E,F,N,null),i.renderBufferDirect(E,null,F,N,b,null),b.onAfterShadow(i,b,A,E,F,N,null)}}let z=b.children;for(let F=0,D=z.length;F<D;F++)y(z[F],A,E,S,w)}function M(b){b.target.removeEventListener("dispose",M);for(let E in l){let S=l[E],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var kb={[Lc]:Nc,[Fc]:Uc,[Dc]:zc,[vs]:Bc,[Nc]:Lc,[Uc]:Fc,[zc]:Dc,[Bc]:vs};function Vb(i,t){function e(){let V=!1,mt=new Te,Mt=null,It=new Te(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!V&&(i.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){V=ft},setClear:function(ft,rt,Ft,Yt,Me){Me===!0&&(ft*=Yt,rt*=Yt,Ft*=Yt),mt.set(ft,rt,Ft,Yt),It.equals(mt)===!1&&(i.clearColor(ft,rt,Ft,Yt),It.copy(mt))},reset:function(){V=!1,Mt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,Mt=null,It=null,ft=null;return{setReversed:function(rt){if(mt!==rt){let Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;let Yt=ft;ft=null,this.setClear(Yt)}},getReversed:function(){return mt},setTest:function(rt){rt?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(rt){Mt!==rt&&!V&&(i.depthMask(rt),Mt=rt)},setFunc:function(rt){if(mt&&(rt=kb[rt]),It!==rt){switch(rt){case Lc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=rt}},setLocked:function(rt){V=rt},setClear:function(rt){ft!==rt&&(mt&&(rt=1-rt),i.clearDepth(rt),ft=rt)},reset:function(){V=!1,Mt=null,It=null,ft=null,mt=!1}}}function s(){let V=!1,mt=null,Mt=null,It=null,ft=null,rt=null,Ft=null,Yt=null,Me=null;return{setTest:function(fe){V||(fe?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(fe){mt!==fe&&!V&&(i.stencilMask(fe),mt=fe)},setFunc:function(fe,fi,ti){(Mt!==fe||It!==fi||ft!==ti)&&(i.stencilFunc(fe,fi,ti),Mt=fe,It=fi,ft=ti)},setOp:function(fe,fi,ti){(rt!==fe||Ft!==fi||Yt!==ti)&&(i.stencilOp(fe,fi,ti),rt=fe,Ft=fi,Yt=ti)},setLocked:function(fe){V=fe},setClear:function(fe){Me!==fe&&(i.clearStencil(fe),Me=fe)},reset:function(){V=!1,mt=null,Mt=null,It=null,ft=null,rt=null,Ft=null,Yt=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,b=null,A=new Et(0,0,0),E=0,S=!1,w=null,P=null,z=null,F=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=Z>=2);let j=null,ht={},gt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Ot=new Te().fromArray(gt),ne=new Te().fromArray(ct);function Jt(V,mt,Mt,It){let ft=new Uint8Array(4),rt=i.createTexture();i.bindTexture(V,rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Mt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return rt}let J={};J[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(vs),Q(!1),tt(lu),st(i.CULL_FACE),et(Ii);function st(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function At(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function k(V,mt){return u[V]!==mt?(i.bindFramebuffer(V,mt),u[V]=mt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function it(V,mt){let Mt=f,It=!1;if(V){Mt=d.get(mt),Mt===void 0&&(Mt=[],d.set(mt,Mt));let ft=V.textures;if(Mt.length!==ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ft=ft.length;rt<Ft;rt++)Mt[rt]=i.COLOR_ATTACHMENT0+rt;Mt.length=ft.length,It=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,It=!0);It&&i.drawBuffers(Mt)}function _t(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Ut={[Yi]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};Ut[Kf]=i.MIN,Ut[Qf]=i.MAX;let B={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function et(V,mt,Mt,It,ft,rt,Ft,Yt,Me,fe){if(V===Ii){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),V!==$f){if(V!==m||fe!==S){if((p!==Yi||y!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,y=Yi),fe)switch(V){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,M=null,b=null,A.set(0,0,0),E=0,m=V,S=fe}return}ft=ft||mt,rt=rt||Mt,Ft=Ft||It,(mt!==p||ft!==y)&&(i.blendEquationSeparate(Ut[mt],Ut[ft]),p=mt,y=ft),(Mt!==v||It!==_||rt!==M||Ft!==b)&&(i.blendFuncSeparate(B[Mt],B[It],B[rt],B[Ft]),v=Mt,_=It,M=rt,b=Ft),(Yt.equals(A)===!1||Me!==E)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Me),A.copy(Yt),E=Me),m=V,S=!1}function nt(V,mt){V.side===tn?At(i.CULL_FACE):st(i.CULL_FACE);let Mt=V.side===He;mt&&(Mt=!Mt),Q(Mt),V.blending===xs&&V.transparent===!1?et(Ii):et(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let It=V.stencilWrite;a.setTest(It),It&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),lt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function tt(V){V!==Xf?(st(i.CULL_FACE),V!==P&&(V===lu?i.cullFace(i.BACK):V===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),P=V}function xt(V){V!==z&&(U&&i.lineWidth(V),z=V)}function lt(V,mt,Mt){V?(st(i.POLYGON_OFFSET_FILL),(F!==mt||D!==Mt)&&(i.polygonOffset(mt,Mt),F=mt,D=Mt)):At(i.POLYGON_OFFSET_FILL)}function vt(V){V?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Gt(V){V===void 0&&(V=i.TEXTURE0+N-1),j!==V&&(i.activeTexture(V),j=V)}function at(V,mt,Mt){Mt===void 0&&(j===null?Mt=i.TEXTURE0+N-1:Mt=j);let It=ht[Mt];It===void 0&&(It={type:void 0,texture:void 0},ht[Mt]=It),(It.type!==V||It.texture!==mt)&&(j!==Mt&&(i.activeTexture(Mt),j=Mt),i.bindTexture(V,mt||J[V]),It.type=V,It.texture=mt)}function I(){let V=ht[j];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(V){Ot.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ot.copy(V))}function Wt(V){ne.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function Bt(V,mt){let Mt=l.get(mt);Mt===void 0&&(Mt=new WeakMap,l.set(mt,Mt));let It=Mt.get(V);It===void 0&&(It=i.getUniformBlockIndex(mt,V.name),Mt.set(V,It))}function wt(V,mt){let It=l.get(mt).get(V);c.get(mt)!==It&&(i.uniformBlockBinding(mt,It,V.__bindingPointIndex),c.set(mt,It))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ht={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,b=null,A=new Et(0,0,0),E=0,S=!1,w=null,P=null,z=null,F=null,D=null,Ot.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:k,drawBuffers:it,useProgram:_t,setBlending:et,setMaterial:nt,setFlipSided:Q,setCullFace:tt,setLineWidth:xt,setPolygonOffset:lt,setScissorTest:vt,activeTexture:Gt,bindTexture:at,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Nt,texImage3D:dt,updateUBOMapping:Bt,uniformBlockBinding:wt,texStorage2D:yt,texStorage3D:Lt,texSubImage2D:X,texSubImage3D:ot,compressedTexSubImage2D:K,compressedTexSubImage3D:Dt,scissor:Tt,viewport:Wt,reset:te}}function Gb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):co("canvas")}function x(I,T,G){let X=1,ot=at(I);if((ot.width>G||ot.height>G)&&(X=G/Math.max(ot.width,ot.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(X*ot.width),Dt=Math.floor(X*ot.height);u===void 0&&(u=g(K,Dt));let yt=T?g(K,Dt):u;return yt.width=K,yt.height=Dt,yt.getContext("2d").drawImage(I,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+K+"x"+Dt+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,G,X,ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=T;if(T===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),T===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let Dt=ot?oo:le.getTransfer(X);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Dt===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(I,T){let G;return I?T===null||T===Qi||T===Ar?G=i.DEPTH24_STENCIL8:T===jn?G=i.DEPTH32F_STENCIL8:T===Sr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Ar?G=i.DEPTH_COMPONENT24:T===jn?G=i.DEPTH_COMPONENT32F:T===Sr&&(G=i.DEPTH_COMPONENT16),G}function M(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),E(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),w(T)}function E(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,X=d.get(G);if(X){let ot=X[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(I),Object.keys(X).length===0&&d.delete(G)}n.remove(I)}function S(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,X=d.get(G);delete X[T.__cacheKey],o.memory.textures--}function w(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let ot=0;ot<T.__webglFramebuffer[X].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[X][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=I.textures;for(let X=0,ot=G.length;X<ot;X++){let K=n.get(G[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[X])}n.remove(I)}let P=0;function z(){P=0}function F(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function D(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function N(I,T){let G=n.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function U(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){J(G,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){J(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function H(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){st(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let j={[nc]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},ht={[mn]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},gt={[Ap]:i.NEVER,[Lp]:i.ALWAYS,[Ep]:i.LESS,[Mu]:i.LEQUAL,[Cp]:i.EQUAL,[Pp]:i.GEQUAL,[Rp]:i.GREATER,[Ip]:i.NOTEQUAL};function ct(I,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===Vc||T.magFilter===ko||T.magFilter===Ki||T.minFilter===qn||T.minFilter===Vc||T.minFilter===ko||T.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ht[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==ko&&T.minFilter!==Ki||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ot(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let X=T.source,ot=d.get(X);ot===void 0&&(ot={},d.set(X,ot));let K=D(T);if(K!==I.__cacheKey){ot[K]===void 0&&(ot[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ot[K].usedTimes++;let Dt=ot[I.__cacheKey];Dt!==void 0&&(ot[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(T)),I.__cacheKey=K,I.__webglTexture=ot[K].texture}return G}function ne(I,T,G){return Math.floor(Math.floor(I/G)/T)}function Jt(I,T,G,X){let K=I.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,X,T.data);else{K.sort((dt,Tt)=>dt.start-Tt.start);let Dt=0;for(let dt=1;dt<K.length;dt++){let Tt=K[Dt],Wt=K[dt],Bt=Tt.start+Tt.count,wt=ne(Wt.start,T.width,4),te=ne(Tt.start,T.width,4);Wt.start<=Bt+1&&wt===te&&ne(Wt.start+Wt.count-1,T.width,4)===wt?Tt.count=Math.max(Tt.count,Wt.start+Wt.count-Tt.start):(++Dt,K[Dt]=Wt)}K.length=Dt+1;let yt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let dt=0,Tt=K.length;dt<Tt;dt++){let Wt=K[dt],Bt=Math.floor(Wt.start/4),wt=Math.ceil(Wt.count/4),te=Bt%T.width,V=Math.floor(Bt/T.width),mt=wt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,te,V,mt,Mt,G,X,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,yt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function J(I,T,G){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);let ot=Ot(I,T),K=T.source;e.bindTexture(X,I.__webglTexture,i.TEXTURE0+G);let Dt=n.get(K);if(K.version!==Dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let yt=le.getPrimaries(le.workingColorSpace),Lt=T.colorSpace===Li?null:le.getPrimaries(T.colorSpace),Nt=T.colorSpace===Li||yt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let dt=x(T.image,!1,s.maxTextureSize);dt=Gt(T,dt);let Tt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),Bt=_(T.internalFormat,Tt,Wt,T.colorSpace,T.isVideoTexture);ct(X,T);let wt,te=T.mipmaps,V=T.isVideoTexture!==!0,mt=Dt.__version===void 0||ot===!0,Mt=K.dataReady,It=M(T,dt);if(T.isDepthTexture)Bt=y(T.format===Er,T.type),mt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Bt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,dt.width,dt.height,0,Tt,Wt,null));else if(T.isDataTexture)if(te.length>0){V&&mt&&e.texStorage2D(i.TEXTURE_2D,It,Bt,te[0].width,te[0].height);for(let ft=0,rt=te.length;ft<rt;ft++)wt=te[ft],V?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Wt,wt.data):e.texImage2D(i.TEXTURE_2D,ft,Bt,wt.width,wt.height,0,Tt,Wt,wt.data);T.generateMipmaps=!1}else V?(mt&&e.texStorage2D(i.TEXTURE_2D,It,Bt,dt.width,dt.height),Mt&&Jt(T,dt,Tt,Wt)):e.texImage2D(i.TEXTURE_2D,0,Bt,dt.width,dt.height,0,Tt,Wt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,te[0].width,te[0].height,dt.depth);for(let ft=0,rt=te.length;ft<rt;ft++)if(wt=te[ft],T.format!==Dn)if(Tt!==null)if(V){if(Mt)if(T.layerUpdates.size>0){let Ft=Ru(wt.width,wt.height,T.format,T.type);for(let Yt of T.layerUpdates){let Me=wt.data.subarray(Yt*Ft/wt.data.BYTES_PER_ELEMENT,(Yt+1)*Ft/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Yt,wt.width,wt.height,1,Tt,Me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,dt.depth,Tt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Bt,wt.width,wt.height,dt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,dt.depth,Tt,Wt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Bt,wt.width,wt.height,dt.depth,0,Tt,Wt,wt.data)}else{V&&mt&&e.texStorage2D(i.TEXTURE_2D,It,Bt,te[0].width,te[0].height);for(let ft=0,rt=te.length;ft<rt;ft++)wt=te[ft],T.format!==Dn?Tt!==null?V?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Bt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Wt,wt.data):e.texImage2D(i.TEXTURE_2D,ft,Bt,wt.width,wt.height,0,Tt,Wt,wt.data)}else if(T.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,dt.width,dt.height,dt.depth),Mt)if(T.layerUpdates.size>0){let ft=Ru(dt.width,dt.height,T.format,T.type);for(let rt of T.layerUpdates){let Ft=dt.data.subarray(rt*ft/dt.data.BYTES_PER_ELEMENT,(rt+1)*ft/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,Tt,Wt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Wt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,dt.width,dt.height,dt.depth,0,Tt,Wt,dt.data);else if(T.isData3DTexture)V?(mt&&e.texStorage3D(i.TEXTURE_3D,It,Bt,dt.width,dt.height,dt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Wt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,dt.width,dt.height,dt.depth,0,Tt,Wt,dt.data);else if(T.isFramebufferTexture){if(mt)if(V)e.texStorage2D(i.TEXTURE_2D,It,Bt,dt.width,dt.height);else{let ft=dt.width,rt=dt.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Bt,ft,rt,0,Tt,Wt,null),ft>>=1,rt>>=1}}else if(te.length>0){if(V&&mt){let ft=at(te[0]);e.texStorage2D(i.TEXTURE_2D,It,Bt,ft.width,ft.height)}for(let ft=0,rt=te.length;ft<rt;ft++)wt=te[ft],V?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Tt,Wt,wt):e.texImage2D(i.TEXTURE_2D,ft,Bt,Tt,Wt,wt);T.generateMipmaps=!1}else if(V){if(mt){let ft=at(dt);e.texStorage2D(i.TEXTURE_2D,It,Bt,ft.width,ft.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Wt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Tt,Wt,dt);m(T)&&p(X),Dt.__version=K.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function st(I,T,G){if(T.image.length!==6)return;let X=Ot(I,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let K=n.get(ot);if(ot.version!==K.__version||X===!0){e.activeTexture(i.TEXTURE0+G);let Dt=le.getPrimaries(le.workingColorSpace),yt=T.colorSpace===Li?null:le.getPrimaries(T.colorSpace),Lt=T.colorSpace===Li||Dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let rt=0;rt<6;rt++)!Nt&&!dt?Tt[rt]=x(T.image[rt],!0,s.maxCubemapSize):Tt[rt]=dt?T.image[rt].image:T.image[rt],Tt[rt]=Gt(T,Tt[rt]);let Wt=Tt[0],Bt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),te=_(T.internalFormat,Bt,wt,T.colorSpace),V=T.isVideoTexture!==!0,mt=K.__version===void 0||X===!0,Mt=ot.dataReady,It=M(T,Wt);ct(i.TEXTURE_CUBE_MAP,T);let ft;if(Nt){V&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,te,Wt.width,Wt.height);for(let rt=0;rt<6;rt++){ft=Tt[rt].mipmaps;for(let Ft=0;Ft<ft.length;Ft++){let Yt=ft[Ft];T.format!==Dn?Bt!==null?V?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Yt.width,Yt.height,Bt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,te,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Yt.width,Yt.height,Bt,wt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,te,Yt.width,Yt.height,0,Bt,wt,Yt.data)}}}else{if(ft=T.mipmaps,V&&mt){ft.length>0&&It++;let rt=at(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,te,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt[rt].width,Tt[rt].height,Bt,wt,Tt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,te,Tt[rt].width,Tt[rt].height,0,Bt,wt,Tt[rt].data);for(let Ft=0;Ft<ft.length;Ft++){let Me=ft[Ft].image[rt].image;V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,Me.width,Me.height,Bt,wt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,te,Me.width,Me.height,0,Bt,wt,Me.data)}}else{V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt,wt,Tt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,te,Bt,wt,Tt[rt]);for(let Ft=0;Ft<ft.length;Ft++){let Yt=ft[Ft];V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,Bt,wt,Yt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,te,Bt,wt,Yt.image[rt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),K.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function At(I,T,G,X,ot,K){let Dt=r.convert(G.format,G.colorSpace),yt=r.convert(G.type),Lt=_(G.internalFormat,Dt,yt,G.colorSpace),Nt=n.get(T),dt=n.get(G);if(dt.__renderTarget=T,!Nt.__hasExternalTextures){let Tt=Math.max(1,T.width>>K),Wt=Math.max(1,T.height>>K);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,K,Lt,Tt,Wt,T.depth,0,Dt,yt,null):e.texImage2D(ot,K,Lt,Tt,Wt,0,Dt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ot,dt.__webglTexture,0,xt(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ot,dt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let X=T.depthTexture,ot=X&&X.isDepthTexture?X.type:null,K=y(T.stencilBuffer,ot),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=xt(T);lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,K,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{let X=T.textures;for(let ot=0;ot<X.length;ot++){let K=X[ot],Dt=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),Lt=_(K.internalFormat,Dt,yt,K.colorSpace),Nt=xt(T);G&&lt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Lt,T.width,T.height):lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let ot=X.__webglTexture,K=xt(T);if(T.depthTexture.format===dr)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===Er)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function _t(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",ot)};X.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=X}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?it(T.__webglFramebuffer[0],I):it(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),k(T.__webglDepthbuffer[X],I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,K)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),k(T.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(I,T,G){let X=n.get(I);T!==void 0&&At(X.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&_t(I)}function B(I){let T=I.texture,G=n.get(I),X=n.get(T);I.addEventListener("dispose",A);let ot=I.textures,K=I.isWebGLCubeRenderTarget===!0,Dt=ot.length>1;if(Dt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[yt]=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)G.__webglFramebuffer[yt][Lt]=i.createFramebuffer()}else G.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)G.__webglFramebuffer[yt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let yt=0,Lt=ot.length;yt<Lt;yt++){let Nt=n.get(ot[yt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&lt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){let Lt=ot[yt];G.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);let Nt=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),Tt=_(Lt.internalFormat,Nt,dt,Lt.colorSpace,I.isXRRenderTarget===!0),Wt=xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),k(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)At(G.__webglFramebuffer[yt][Lt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Lt);else At(G.__webglFramebuffer[yt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,Lt=ot.length;yt<Lt;yt++){let Nt=ot[yt],dt=n.get(Nt),Tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,dt.__webglTexture),ct(Tt,Nt),At(G.__webglFramebuffer,I,Nt,i.COLOR_ATTACHMENT0+yt,Tt,0),m(Nt)&&p(Tt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,X.__webglTexture),ct(yt,T),T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)At(G.__webglFramebuffer[Lt],I,T,i.COLOR_ATTACHMENT0,yt,Lt);else At(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,yt,0);m(T)&&p(yt),e.unbindTexture()}I.depthBuffer&&_t(I)}function et(I){let T=I.textures;for(let G=0,X=T.length;G<X;G++){let ot=T[G];if(m(ot)){let K=v(I),Dt=n.get(ot).__webglTexture;e.bindTexture(K,Dt),p(K),e.unbindTexture()}}}let nt=[],Q=[];function tt(I){if(I.samples>0){if(lt(I)===!1){let T=I.textures,G=I.width,X=I.height,ot=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),yt=T.length>1;if(yt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Lt=I.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let dt=n.get(T[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,G,X,0,0,G,X,ot,i.NEAREST),c===!0&&(nt.length=0,Q.length=0,nt.push(i.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(nt.push(K),Q.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let dt=n.get(T[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Gt(I,T){let G=I.colorSpace,X=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ys&&G!==Li&&(le.getTransfer(G)===ge?(X!==Dn||ot!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function at(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ut,this.setupRenderTarget=B,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=At,this.useMultisampledRTT=lt}function Hb(i,t){function e(n,s=Li){let r,o=le.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Tr)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===yu)return i.RGB;if(n===Dn)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Vo||n===Go||n===Ho||n===Wo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===jc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===tl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===_l||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Wb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gu,p={},v=e.getContextAttributes(),_=null,y=null,M=[],b=[],A=new ut,E=null,S=new Qe;S.viewport=new Te;let w=new Qe;w.viewport=new Te;let P=[S,w],z=new Pc,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=M[J];return st===void 0&&(st=new gr,M[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=M[J];return st===void 0&&(st=new gr,M[J]=st),st.getGripSpace()},this.getHand=function(J){let st=M[J];return st===void 0&&(st=new gr,M[J]=st),st.getHandSpace()};function N(J){let st=b.indexOf(J.inputSource);if(st===-1)return;let At=M[st];At!==void 0&&(At.update(J.inputSource,J.frame,l||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<M.length;J++){let st=b[J];st!==null&&(b[J]=null,M[J].disconnect(st))}F=null,D=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(_),f=null,d=null,u=null,s=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,k=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?Er:dr,k=v.stencil?Ar:Qi);let _t={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:Dn,type:$n,depthTexture:new _o(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ci(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let st=0;st<J.removed.length;st++){let At=J.removed[st],k=b.indexOf(At);k>=0&&(b[k]=null,M[k].disconnect(At))}for(let st=0;st<J.added.length;st++){let At=J.added[st],k=b.indexOf(At);if(k===-1){for(let _t=0;_t<M.length;_t++)if(_t>=b.length){b.push(At),k=_t;break}else if(b[_t]===null){b[_t]=At,k=_t;break}if(k===-1)break}let it=M[k];it&&it.connect(At)}}let H=new O,j=new O;function ht(J,st,At){H.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(At.matrixWorld);let k=H.distanceTo(j),it=st.projectionMatrix.elements,_t=At.projectionMatrix.elements,Ut=it[14]/(it[10]-1),B=it[14]/(it[10]+1),et=(it[9]+1)/it[5],nt=(it[9]-1)/it[5],Q=(it[8]-1)/it[0],tt=(_t[8]+1)/_t[0],xt=Ut*Q,lt=Ut*tt,vt=k/(-Q+tt),Gt=vt*-Q;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Gt),J.translateZ(vt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),it[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let at=Ut+vt,I=B+vt,T=xt-Gt,G=lt+(k-Gt),X=et*B/I*at,ot=nt*B/I*at;J.projectionMatrix.makePerspective(T,G,X,ot,at,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function gt(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(At=m.depthFar)),z.near=w.near=S.near=st,z.far=w.far=S.far=At,(F!==z.near||D!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,D=z.far),z.layers.mask=J.layers.mask|6,S.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;let k=J.parent,it=z.cameras;gt(z,k);for(let _t=0;_t<it.length;_t++)gt(it[_t],k);it.length===2?ht(z,S,w):z.projectionMatrix.copy(S.projectionMatrix),ct(J,z,k)};function ct(J,st,At){At===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return p[J]};let Ot=null;function ne(J,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let k=!1;At.length!==z.cameras.length&&(z.cameras.length=0,k=!0);for(let B=0;B<At.length;B++){let et=At[B],nt=null;if(f!==null)nt=f.getViewport(et);else{let tt=u.getViewSubImage(d,et);nt=tt.viewport,B===0&&(t.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(y))}let Q=P[B];Q===void 0&&(Q=new Qe,Q.layers.enable(B),Q.viewport=new Te,P[B]=Q),Q.matrix.fromArray(et.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(et.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(nt.x,nt.y,nt.width,nt.height),B===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),k===!0&&z.cameras.push(Q)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(At[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<At.length;B++){let et=At[B].camera;if(et){let nt=p[et];nt||(nt=new Mo,p[et]=nt);let Q=u.getCameraImage(et);nt.sourceTexture=Q}}}}for(let At=0;At<M.length;At++){let k=b[At],it=M[At];k!==null&&it!==void 0&&it.update(k,st,l||o)}Ot&&Ot(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Jt=new dm;Jt.setAnimationLoop(ne),this.setAnimationLoop=function(J){Ot=J},this.dispose=function(){}}},Rs=new Fn,Xb=new $t;function Yb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(Rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(v,M);let b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=y.length;b<A;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,w=E.length;S<w;S++){let P=E[S];if(f(P,b,S,M)===!0){let z=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],D=0;for(let N=0;N<F.length;N++){let U=F[N],Z=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+D,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,y,M){let b=v.value,A=_+"_"+y;if(M[A]===void 0)return typeof b=="number"||typeof b=="boolean"?M[A]=b:M[A]=b.clone(),!0;{let E=M[A];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[A]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let A=0,E=_.length;A<E;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,P=S.length;w<P;w++){let z=S[w],F=Array.isArray(z.value)?z.value:[z.value];for(let D=0,N=F.length;D<N;D++){let U=F[D],Z=x(U),H=y%M,j=H%Z.boundary,ht=H+j;y+=j,ht!==0&&M-ht<Z.storage&&(y+=M-ht),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=Z.storage}}}let b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Rl=class{constructor(t={}){let{canvas:e=Np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Be;let b=0,A=0,E=null,S=-1,w=null,P=new Te,z=new Te,F=null,D=new Et(0),N=0,U=e.width,Z=e.height,H=1,j=null,ht=null,gt=new Te(0,0,U,Z),ct=new Te(0,0,U,Z),Ot=!1,ne=new Zi,Jt=!1,J=!1,st=new $t,At=new O,k=new Te,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ut(){return E===null?H:1}let B=n;function et(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){let W="webgl2";if(B=et(W,R),B===null)throw et(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let nt,Q,tt,xt,lt,vt,Gt,at,I,T,G,X,ot,K,Dt,yt,Lt,Nt,dt,Tt,Wt,Bt,wt,te;function V(){nt=new dM(B),nt.init(),Bt=new Hb(B,nt),Q=new rM(B,nt,t,Bt),tt=new Vb(B,nt),Q.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),xt=new mM(B),lt=new Cb,vt=new Gb(B,nt,tt,lt,Q,Bt,xt),Gt=new aM(y),at=new uM(y),I=new My(B),wt=new iM(B,I),T=new fM(B,I,xt,wt),G=new xM(B,T,I,xt),dt=new gM(B,Q,vt),yt=new oM(lt),X=new Eb(y,Gt,at,nt,Q,wt,yt),ot=new Yb(y,lt),K=new Ib,Dt=new Bb(nt),Nt=new nM(y,Gt,at,tt,G,f,c),Lt=new Ob(y,G,Q),te=new Zb(B,xt,Q,tt),Tt=new sM(B,nt,xt),Wt=new pM(B,nt,xt),xt.programs=X.programs,y.capabilities=Q,y.extensions=nt,y.properties=lt,y.renderLists=K,y.shadowMap=Lt,y.state=tt,y.info=xt}V();let mt=new Hu(y,B);this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(U,Z,!1))},this.getSize=function(R){return R.set(U,Z)},this.setSize=function(R,W,Y=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,Z=W,e.width=Math.floor(R*H),e.height=Math.floor(W*H),Y===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(U*H,Z*H).floor()},this.setDrawingBufferSize=function(R,W,Y){U=R,Z=W,H=Y,e.width=Math.floor(R*Y),e.height=Math.floor(W*Y),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,W,Y,$){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,W,Y,$),tt.viewport(P.copy(gt).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,W,Y,$){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,Y,$),tt.scissor(z.copy(ct).multiplyScalar(H).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(R){tt.setScissorTest(Ot=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Y=!0){let $=0;if(R){let q=!1;if(E!==null){let pt=E.texture.format;q=pt===Zc||pt===Yc||pt===Xc}if(q){let pt=E.texture.type,St=pt===$n||pt===Qi||pt===Sr||pt===Ar||pt===Hc||pt===Wc,Pt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Ht=Pt.r,qt=Pt.g,zt=Pt.b;St?(g[0]=Ht,g[1]=qt,g[2]=zt,g[3]=Ct,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Ht,x[1]=qt,x[2]=zt,x[3]=Ct,B.clearBufferiv(B.COLOR,0,x))}else $|=B.COLOR_BUFFER_BIT}W&&($|=B.DEPTH_BUFFER_BIT),Y&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Nt.dispose(),K.dispose(),Dt.dispose(),lt.dispose(),Gt.dispose(),at.dispose(),G.dispose(),wt.dispose(),te.dispose(),X.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ti),mt.removeEventListener("sessionend",hd),as.stop()};function Mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=xt.autoReset,W=Lt.enabled,Y=Lt.autoUpdate,$=Lt.needsUpdate,q=Lt.type;V(),xt.autoReset=R,Lt.enabled=W,Lt.autoUpdate=Y,Lt.needsUpdate=$,Lt.type=q}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function rt(R){let W=R.target;W.removeEventListener("dispose",rt),Ft(W)}function Ft(R){Yt(R),lt.remove(R)}function Yt(R){let W=lt.get(R).programs;W!==void 0&&(W.forEach(function(Y){X.releaseProgram(Y)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Y,$,q,pt){W===null&&(W=it);let St=q.isMesh&&q.matrixWorld.determinant()<0,Pt=m0(R,W,Y,$,q);tt.setMaterial($,St);let Ct=Y.index,Ht=1;if($.wireframe===!0){if(Ct=T.getWireframeAttribute(Y),Ct===void 0)return;Ht=2}let qt=Y.drawRange,zt=Y.attributes.position,re=qt.start*Ht,ve=(qt.start+qt.count)*Ht;pt!==null&&(re=Math.max(re,pt.start*Ht),ve=Math.min(ve,(pt.start+pt.count)*Ht)),Ct!==null?(re=Math.max(re,0),ve=Math.min(ve,Ct.count)):zt!=null&&(re=Math.max(re,0),ve=Math.min(ve,zt.count));let Ne=ve-re;if(Ne<0||Ne===1/0)return;wt.setup(q,$,Pt,Y,Ct);let be,ye=Tt;if(Ct!==null&&(be=I.get(Ct),ye=Wt,ye.setIndex(be)),q.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*Ut()),ye.setMode(B.LINES)):ye.setMode(B.TRIANGLES);else if(q.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),tt.setLineWidth(kt*Ut()),q.isLineSegments?ye.setMode(B.LINES):q.isLineLoop?ye.setMode(B.LINE_LOOP):ye.setMode(B.LINE_STRIP)}else q.isPoints?ye.setMode(B.POINTS):q.isSprite&&ye.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,Ce=q._multiDrawCounts,ue=q._multiDrawCount,xn=Ct?I.get(Ct).bytesPerElement:1,ks=lt.get($).currentProgram.getUniforms();for(let vn=0;vn<ue;vn++)ks.setValue(B,"_gl_DrawID",vn),ye.render(kt[vn]/xn,Ce[vn])}else if(q.isInstancedMesh)ye.renderInstances(re,Ne,q.count);else if(Y.isInstancedBufferGeometry){let kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,kt);ye.renderInstances(re,Ne,Ce)}else ye.render(re,Ne)};function Me(R,W,Y){R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=He,R.needsUpdate=!0,ia(R,W,Y),R.side=Ei,R.needsUpdate=!0,ia(R,W,Y),R.side=tn):ia(R,W,Y)}this.compile=function(R,W,Y=null){Y===null&&(Y=R),p=Dt.get(Y),p.init(W),_.push(p),Y.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let $=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pt=q.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let Pt=pt[St];Me(Pt,Y,q),$.add(Pt)}else Me(pt,Y,q),$.add(pt)}),p=_.pop(),$},this.compileAsync=function(R,W,Y=null){let $=this.compile(R,W,Y);return new Promise(q=>{function pt(){if($.forEach(function(St){lt.get(St).currentProgram.isReady()&&$.delete(St)}),$.size===0){q(R);return}setTimeout(pt,10)}nt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fe=null;function fi(R){fe&&fe(R)}function ti(){as.stop()}function hd(){as.start()}let as=new dm;as.setAnimationLoop(fi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(R){fe=R,mt.setAnimationLoop(R),R===null?as.stop():as.start()},mt.addEventListener("sessionstart",ti),mt.addEventListener("sessionend",hd),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,W,E),p=Dt.get(R,_.length),p.init(W),_.push(p),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ne.setFromProjectionMatrix(st,Wn,W.reversedDepth),J=this.localClippingEnabled,Jt=yt.init(this.clippingPlanes,J),m=K.get(R,v.length),m.init(),v.push(m),mt.enabled===!0&&mt.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&Wl(pt,W,-1/0,y.sortObjects)}Wl(R,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,ht),_t=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,_t&&Nt.addToRenderList(m,R),this.info.render.frame++,Jt===!0&&yt.beginShadows();let Y=p.state.shadowsArray;Lt.render(Y,R,W),Jt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){let pt=W.cameras;if(q.length>0)for(let St=0,Pt=pt.length;St<Pt;St++){let Ct=pt[St];dd($,q,R,Ct)}_t&&Nt.render(R);for(let St=0,Pt=pt.length;St<Pt;St++){let Ct=pt[St];ud(m,R,Ct,Ct.viewport)}}else q.length>0&&dd($,q,R,W),_t&&Nt.render(R),ud(m,R,W);E!==null&&A===0&&(vt.updateMultisampleRenderTarget(E),vt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(y,R,W),wt.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],Jt===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wl(R,W,Y,$){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ne.intersectsSprite(R)){$&&k.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let St=G.update(R),Pt=R.material;Pt.visible&&m.push(R,St,Pt,Y,k.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ne.intersectsObject(R))){let St=G.update(R),Pt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),k.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),k.copy(St.boundingSphere.center)),k.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Pt)){let Ct=St.groups;for(let Ht=0,qt=Ct.length;Ht<qt;Ht++){let zt=Ct[Ht],re=Pt[zt.materialIndex];re&&re.visible&&m.push(R,St,re,Y,k.z,zt)}}else Pt.visible&&m.push(R,St,Pt,Y,k.z,null)}}let pt=R.children;for(let St=0,Pt=pt.length;St<Pt;St++)Wl(pt[St],W,Y,$)}function ud(R,W,Y,$){let q=R.opaque,pt=R.transmissive,St=R.transparent;p.setupLightsView(Y),Jt===!0&&yt.setGlobalState(y.clippingPlanes,Y),$&&tt.viewport(P.copy($)),q.length>0&&na(q,W,Y),pt.length>0&&na(pt,W,Y),St.length>0&&na(St,W,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function dd(R,W,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ci(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Tr:$n,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let pt=p.state.transmissionRenderTarget[$.id],St=$.viewport||P;pt.setSize(St.z*y.transmissionResolutionScale,St.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Ct=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(pt),y.getClearColor(D),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),_t&&Nt.render(Y);let qt=y.toneMapping;y.toneMapping=Pi;let zt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Jt===!0&&yt.setGlobalState(y.clippingPlanes,$),na(R,Y,$),vt.updateMultisampleRenderTarget(pt),vt.updateRenderTargetMipmap(pt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ve=0,Ne=W.length;ve<Ne;ve++){let be=W[ve],ye=be.object,kt=be.geometry,Ce=be.material,ue=be.group;if(Ce.side===tn&&ye.layers.test($.layers)){let xn=Ce.side;Ce.side=He,Ce.needsUpdate=!0,fd(ye,Y,$,kt,Ce,ue),Ce.side=xn,Ce.needsUpdate=!0,re=!0}}re===!0&&(vt.updateMultisampleRenderTarget(pt),vt.updateRenderTargetMipmap(pt))}y.setRenderTarget(Pt,Ct,Ht),y.setClearColor(D,N),zt!==void 0&&($.viewport=zt),y.toneMapping=qt}function na(R,W,Y){let $=W.isScene===!0?W.overrideMaterial:null;for(let q=0,pt=R.length;q<pt;q++){let St=R[q],Pt=St.object,Ct=St.geometry,Ht=St.group,qt=St.material;qt.allowOverride===!0&&$!==null&&(qt=$),Pt.layers.test(Y.layers)&&fd(Pt,W,Y,Ct,qt,Ht)}}function fd(R,W,Y,$,q,pt){R.onBeforeRender(y,W,Y,$,q,pt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(y,W,Y,$,R,pt),q.transparent===!0&&q.side===tn&&q.forceSinglePass===!1?(q.side=He,q.needsUpdate=!0,y.renderBufferDirect(Y,W,$,q,R,pt),q.side=Ei,q.needsUpdate=!0,y.renderBufferDirect(Y,W,$,q,R,pt),q.side=tn):y.renderBufferDirect(Y,W,$,q,R,pt),R.onAfterRender(y,W,Y,$,q,pt)}function ia(R,W,Y){W.isScene!==!0&&(W=it);let $=lt.get(R),q=p.state.lights,pt=p.state.shadowsArray,St=q.state.version,Pt=X.getParameters(R,q.state,pt,W,Y),Ct=X.getProgramCacheKey(Pt),Ht=$.programs;$.environment=R.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(R.isMeshStandardMaterial?at:Gt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",rt),Ht=new Map,$.programs=Ht);let qt=Ht.get(Ct);if(qt!==void 0){if($.currentProgram===qt&&$.lightsStateVersion===St)return md(R,Pt),qt}else Pt.uniforms=X.getUniforms(R),R.onBeforeCompile(Pt,y),qt=X.acquireProgram(Pt,Ct),Ht.set(Ct,qt),$.uniforms=Pt.uniforms;let zt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=yt.uniform),md(R,Pt),$.needsLights=x0(R),$.lightsStateVersion=St,$.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=qt,$.uniformsList=null,qt}function pd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function md(R,W){let Y=lt.get(R);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function m0(R,W,Y,$,q){W.isScene!==!0&&(W=it),vt.resetTextureUnits();let pt=W.fog,St=$.isMeshStandardMaterial?W.environment:null,Pt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ys,Ct=($.isMeshStandardMaterial?at:Gt).get($.envMap||St),Ht=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),zt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,ve=!!Y.morphAttributes.color,Ne=Pi;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ne=y.toneMapping);let be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ye=be!==void 0?be.length:0,kt=lt.get($),Ce=p.state.lights;if(Jt===!0&&(J===!0||R!==w)){let on=R===w&&$.id===S;yt.setState($,R,on)}let ue=!1;$.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ce.state.version||kt.outputColorSpace!==Pt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Ct||$.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==yt.numPlanes||kt.numIntersection!==yt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==qt||kt.morphTargets!==zt||kt.morphNormals!==re||kt.morphColors!==ve||kt.toneMapping!==Ne||kt.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,kt.__version=$.version);let xn=kt.currentProgram;ue===!0&&(xn=ia($,W,q));let ks=!1,vn=!1,Or=!1,Re=xn.getUniforms(),Cn=kt.uniforms;if(tt.useProgram(xn.program)&&(ks=!0,vn=!0,Or=!0),$.id!==S&&(S=$.id,vn=!0),ks||w!==R){tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Re.setValue(B,"projectionMatrix",R.projectionMatrix),Re.setValue(B,"viewMatrix",R.matrixWorldInverse);let fn=Re.map.cameraPosition;fn!==void 0&&fn.setValue(B,At.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Re.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,vn=!0,Or=!0)}if(q.isSkinnedMesh){Re.setOptional(B,q,"bindMatrix"),Re.setOptional(B,q,"bindMatrixInverse");let on=q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Re.setValue(B,"boneTexture",on.boneTexture,vt))}q.isBatchedMesh&&(Re.setOptional(B,q,"batchingTexture"),Re.setValue(B,"batchingTexture",q._matricesTexture,vt),Re.setOptional(B,q,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",q._indirectTexture,vt),Re.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",q._colorsTexture,vt));let Rn=Y.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&dt.update(q,Y,xn),(vn||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Re.setValue(B,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Cn.envMap.value=Ct,Cn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(Cn.envMapIntensity.value=W.environmentIntensity),vn&&(Re.setValue(B,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&g0(Cn,Or),pt&&$.fog===!0&&ot.refreshFogUniforms(Cn,pt),ot.refreshMaterialUniforms(Cn,$,H,Z,p.state.transmissionRenderTarget[R.id]),Ir.upload(B,pd(kt),Cn,vt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ir.upload(B,pd(kt),Cn,vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Re.setValue(B,"center",q.center),Re.setValue(B,"modelViewMatrix",q.modelViewMatrix),Re.setValue(B,"normalMatrix",q.normalMatrix),Re.setValue(B,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let on=$.uniformsGroups;for(let fn=0,ql=on.length;fn<ql;fn++){let cs=on[fn];te.update(cs,xn),te.bind(cs,xn)}}return xn}function g0(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function x0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,Y){let $=lt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=W,lt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Y=lt.get(R);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};let v0=B.createFramebuffer();this.setRenderTarget=function(R,W=0,Y=0){E=R,b=W,A=Y;let $=!0,q=null,pt=!1,St=!1;if(R){let Ct=lt.get(R);if(Ct.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(Ct.__webglFramebuffer===void 0)vt.setupRenderTarget(R);else if(Ct.__hasExternalTextures)vt.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(Ct.__boundDepthTexture!==zt){if(zt!==null&&lt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(St=!0);let qt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?q=qt[W][Y]:q=qt[W],pt=!0):R.samples>0&&vt.useMultisampledRTT(R)===!1?q=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[Y]:q=qt,P.copy(R.viewport),z.copy(R.scissor),F=R.scissorTest}else P.copy(gt).multiplyScalar(H).floor(),z.copy(ct).multiplyScalar(H).floor(),F=Ot;if(Y!==0&&(q=v0),tt.bindFramebuffer(B.FRAMEBUFFER,q)&&$&&tt.drawBuffers(R,q),tt.viewport(P),tt.scissor(z),tt.setScissorTest(F),pt){let Ct=lt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,Y)}else if(St){let Ct=W;for(let Ht=0;Ht<R.textures.length;Ht++){let qt=lt.get(R.textures[Ht]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ht,qt.__webglTexture,Y,Ct)}}else if(R!==null&&Y!==0){let Ct=lt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ct.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(R,W,Y,$,q,pt,St,Pt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){tt.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let Ht=R.textures[Pt],qt=Ht.format,zt=Ht.type;if(!Q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-$&&Y>=0&&Y<=R.height-q&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(W,Y,$,q,Bt.convert(qt),Bt.convert(zt),pt))}finally{let Ht=E!==null?lt.get(E).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,W,Y,$,q,pt,St,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct)if(W>=0&&W<=R.width-$&&Y>=0&&Y<=R.height-q){tt.bindFramebuffer(B.FRAMEBUFFER,Ct);let Ht=R.textures[Pt],qt=Ht.format,zt=Ht.type;if(!Q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(W,Y,$,q,Bt.convert(qt),Bt.convert(zt),0);let ve=E!==null?lt.get(E).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,ve);let Ne=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Fp(B,Ne,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.deleteBuffer(re),B.deleteSync(Ne),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Y=0){let $=Math.pow(2,-Y),q=Math.floor(R.image.width*$),pt=Math.floor(R.image.height*$),St=W!==null?W.x:0,Pt=W!==null?W.y:0;vt.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,St,Pt,q,pt),tt.unbindTexture()};let y0=B.createFramebuffer(),_0=B.createFramebuffer();this.copyTextureToTexture=function(R,W,Y=null,$=null,q=0,pt=null){pt===null&&(q!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=q,q=0):pt=0);let St,Pt,Ct,Ht,qt,zt,re,ve,Ne,be=R.isCompressedTexture?R.mipmaps[pt]:R.image;if(Y!==null)St=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,qt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{let Rn=Math.pow(2,-q);St=Math.floor(be.width*Rn),Pt=Math.floor(be.height*Rn),R.isDataArrayTexture?Ct=be.depth:R.isData3DTexture?Ct=Math.floor(be.depth*Rn):Ct=1,Ht=0,qt=0,zt=0}$!==null?(re=$.x,ve=$.y,Ne=$.z):(re=0,ve=0,Ne=0);let ye=Bt.convert(W.format),kt=Bt.convert(W.type),Ce;W.isData3DTexture?(vt.setTexture3D(W,0),Ce=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(vt.setTexture2DArray(W,0),Ce=B.TEXTURE_2D_ARRAY):(vt.setTexture2D(W,0),Ce=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let ue=B.getParameter(B.UNPACK_ROW_LENGTH),xn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ks=B.getParameter(B.UNPACK_SKIP_PIXELS),vn=B.getParameter(B.UNPACK_SKIP_ROWS),Or=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zt);let Re=R.isDataArrayTexture||R.isData3DTexture,Cn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Rn=lt.get(R),on=lt.get(W),fn=lt.get(Rn.__renderTarget),ql=lt.get(on.__renderTarget);tt.bindFramebuffer(B.READ_FRAMEBUFFER,fn.__webglFramebuffer),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let cs=0;cs<Ct;cs++)Re&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,q,zt+cs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.get(W).__webglTexture,pt,Ne+cs)),B.blitFramebuffer(Ht,qt,St,Pt,re,ve,St,Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||lt.has(R)){let Rn=lt.get(R),on=lt.get(W);tt.bindFramebuffer(B.READ_FRAMEBUFFER,y0),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,_0);for(let fn=0;fn<Ct;fn++)Re?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rn.__webglTexture,q,zt+fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rn.__webglTexture,q),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,pt,Ne+fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,pt),q!==0?B.blitFramebuffer(Ht,qt,St,Pt,re,ve,St,Pt,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(Ce,pt,re,ve,Ne+fn,Ht,qt,St,Pt):B.copyTexSubImage2D(Ce,pt,re,ve,Ht,qt,St,Pt);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ce,pt,re,ve,Ne,St,Pt,Ct,ye,kt,be.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Ce,pt,re,ve,Ne,St,Pt,Ct,ye,be.data):B.texSubImage3D(Ce,pt,re,ve,Ne,St,Pt,Ct,ye,kt,be):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,re,ve,St,Pt,ye,kt,be.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,re,ve,be.width,be.height,ye,be.data):B.texSubImage2D(B.TEXTURE_2D,pt,re,ve,St,Pt,ye,kt,be);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ks),B.pixelStorei(B.UNPACK_SKIP_ROWS,vn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Or),pt===0&&W.generateMipmaps&&B.generateMipmap(Ce),tt.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?vt.setTextureCube(R,0):R.isData3DTexture?vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?vt.setTexture2DArray(R,0):vt.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){b=0,A=0,E=null,tt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function xm(i){let t=[];function e(g,x,m,p,v,_){t.push(g,0,x,m,0,p,v,0,_)}function n(g,x,m,p){e(g,x,g,x+p,g+m,x),e(g+m,x,g,x+p,g+m,x+p)}for(let g of[-1,1])n(g<0?-1.9:1.8,-2.55,.1,5.1),n(-1.15,g<0?-3.4:3.3,2.3,.1);let s=t.length/3;for(let g of[-1,1])for(let x of[-1,1])n(g<0?-1.9:1.2,x<0?-3.4:3.16,.7,.24),n(g<0?-1.9:1.66,x<0?-3.16:2.6,.24,.56);let r=t.length/3;e(0,-3.03,-.76,-2.12,.76,-2.12),n(-.19,-2.12,.38,1.14);let o=t.length/3;for(let g=0;g<10;g++)n(-1.225+g*.25,2.65,.2,.38);let a=new he,c=new Vt(new Float32Array(t.length),3);a.setAttribute("position",new Vt(t,3)),a.setAttribute("color",c);let l=new Qt(a,new de({vertexColors:!0,toneMapped:!1}));l.name="bay-lines",l.visible=!1,i.add(l);let h=[16757559,3795711,5504916].map(g=>new Et(g)),u=new Et(16775654),d=new Et(6779019),f=-1;return function(x,m,p=0){if(l.visible=x!=null,!l.visible)return;l.position.set(x.x,.026,x.z),l.rotation.y=-x.a;let v=Math.max(0,Math.min(1,m?.hold||0)),_=m?.done||v===1?2:m?.inside&&m.angle!==!1?1:0,y=_===2?10:_===1?Math.floor(v*10):0,M=_*11+y;if(M!==f){f=M;for(let b=0;b<c.count;b++){let A=b<s?h[_]:b<r?u:b<o?h[_]:b<o+6*y?u:d;c.setXYZ(b,A.r,A.g,A.b)}c.needsUpdate=!0}}}function vm(){let i,t,e,n,s,r,o;function a(){return i=void 0,r=o=void 0,e=!1,t=n=s=0,t}a();function c(h,u,d,{enabled:f=!1,dragging:g=!1}={}){if(!f||h?.status!=="play"||h.walk)return a();if(i!==h&&(a(),i=h),g)return e=!1,n=1,t=0;if(!Number.isFinite(d)||d<=0)return t;if(n>0){let p=Math.min(d,n);if(n-=p,d-=p,d<=0)return t}let x=Math.hypot(h.x-u?.x,h.z-u?.z),m=h.v;if((!Number.isFinite(x)||!Number.isFinite(m)||r!==u?.x||o!==u?.z||x>10||m<-6||m>.25)&&(e=!1),!e&&x<=8&&m>=-5&&m<=-.3&&(e=!0,r=u.x,o=u.z,s=0),e&&m>-.12){let p=Math.min(d,Math.max(0,.7-s));l(1,p),d-=p,s+=p,s>=.7&&(e=!1)}else s=0;return l(e?1:0,d),t}function l(h,u){u&&(t=h+(t-h)*Math.exp(-u/(h?.22:.28)),Math.abs(h-t)<1e-4&&(t=h))}return{update:c,reset:a}}var qu=new WeakMap,$b=.391,jb=Math.PI*2;function Xu(i){if(qu.has(i))return qu.get(i);let t=i.children.find(m=>m.isInstancedMesh&&m.count===20&&m.geometry.type==="CylinderGeometry"),e=i.children.find(m=>m.isInstancedMesh&&m.count===20&&m.geometry.type==="BoxGeometry"),n=()=>{throw Error("rolling requires the sprung player batches from art.car(false, color, true)")};(!i.shell||!t||!e)&&n();let s=[];for(let m of[-1,1])for(let p of[-1.435,1.435])s.push({x:m*1.061,z:p,parts:[]});for(let m of[t,e])for(let p=0;p<m.count;p++){let v=new $t;m.getMatrixAt(p,v);let _=v.elements;if(m===t&&(Math.abs(_[14]-2.299)<.001||Math.abs(_[14]-2.381)<.001))continue;let y=s.find(M=>M.x*_[12]>0&&Math.abs(M.z-_[14])<.2);y||n(),_[12]-=y.x,_[13]-=.389,_[14]-=y.z,y.parts.push({mesh:m,i:p,local:v})}for(let m of s)(m.parts.length!==9||m.parts.filter(p=>p.mesh===e).length!==5)&&n();for(let m of[t,e])m.instanceMatrix.setUsage(en),m.boundingSphere=new Nn(new O(0,.389,0),2.8),m.boundingBox=new Ln(new O(-1.6,-.05,-1.95),new O(1.6,.85,2.45));let r=new Et(16764790);for(let m of s)e.setColorAt(m.parts.find(p=>p.mesh===e).i,r);e.instanceColor.needsUpdate=!0;let o=new $t,a=new $t,c=new $t,l=0,h=0,u;function d(m,p){if(!(m===l&&p===h)){l=m,h=p,a.makeRotationX(l);for(let v of s){o.makeRotationY(v.z<0?h:0).multiply(a).setPosition(v.x,.389,v.z);for(let _ of v.parts)_.mesh.setMatrixAt(_.i,c.multiplyMatrices(o,_.local))}t.instanceMatrix.needsUpdate=e.instanceMatrix.needsUpdate=!0}}function f(){u=void 0,d(0,0)}function g(m,p,v="play"){if(v!=="play"||m.walk||!Number.isFinite(p)||p<=0)return;let _=Number.isFinite(m.v)?m.v:0,y=Number.isFinite(m.steer)?Math.max(-1,Math.min(1,m.steer)):0,M=u===m?l:0;u=m,d((M-_*p/$b)%jb,-.43*y)}let x={update:g,reset:f};return qu.set(i,x),x}var ym=[];for(let i of[-60,0,60])for(let t of[-60,0,60])ym.push([i,t,17.8,17.8],[i+14.8,t+18.97,.62,2.05],[i+18.97,t+8.85,2.05,.62],[i+8.85,t+17.55,7.25,1.02]);function Jb(i,t,e,n,s,r,o){let a=Math.max(Math.abs(i)-s,Math.abs(t)-r);if(a<=0)return 0;if(a>=o)return o;let c=Math.max(7,12/a),l=e<0?-1:1,h=n<0?-1:1;i*=l,t*=h,e*=l,n*=h;function u(d){d>0&&d<o&&(o=Math.min(o,d+c*Math.max(0,Math.abs(i+d*e)-s,Math.abs(t+d*n)-r)))}return e&&u((-s-i)/e),n&&u((-r-t)/n),e!==n&&u((t+r-i-s)/(e-n)),u((r-s-i-t)/(e+n)),u((s-r-i-t)/(e+n)),o}function _m(i,t,e,n,s=0,r=0){let o=n;for(let[a,c,l,h]of ym)o=Jb(i.x-a,i.z-c,-t,-e,l,h,o);return s>0&&r>0&&s<o?o-(o-s)*Math.exp(-7*r):o}var Yu=(i,t)=>Math.max(-t,Math.min(t,i));function Mm(i,t,e,n,s,r){let o=Math.sqrt(n*n-s*s),a=Math.exp(-s*e),c=Math.cos(o*e),l=Math.sin(o*e)/o,h=i.x-t,u=i.v,d=t+a*(h*c+(u+s*h)*l);return i.x=Yu(d,r),i.v=d===i.x?a*(u*c-(s*u+n*n*h)*l):0,i.x}function bm(){let i={x:0,v:0},t={x:0,v:0},e,n,s,r;function o(l){e=l,n=l?.v??0,s=l?.hp,r=l?.impactUntil??0}function a(l){return o(l),i.x=i.v=t.x=t.v=0,{roll:0,pitch:0}}function c(l,h,u="play",d=0){if(e!==l)return a(l);if(u!=="play"||!(h>0)||!Number.isFinite(h))return{roll:i.x,pitch:t.x};let f=(l.v-n)/h,g=Yu(l.steer??0,1),x=.047*g*Math.min(1,Math.abs(l.v)/19),m=Math.abs(n)-Math.abs(l.v)-37*h,p=Math.min(1,Math.max(0,d,m/10,l.hp<s?.85:0,l.impactUntil>r?.55:0));return t.v-=Math.sign(n||l.v||1)*p*1.35,i.v+=g*p*.75,o(l),{roll:Mm(i,x,h,13,7,.062),pitch:Mm(t,Yu(f,37)*72e-5,h,16,7,.04)}}return{update:c,reset:a}}function wm(i){let n=new he,s=[],r=new xe(new Float32Array(512*24),3).setUsage(en),o=new xe(new Float32Array(512*8),1).setUsage(en);for(let v=0;v<512*8;v+=4)s.push(v,v+1,v+2,v+2,v+1,v+3);n.setIndex(s),n.setAttribute("position",r),n.setAttribute("stamp",o);let a={value:0},c=new Qt(n,new Ue({transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,uniforms:{now:a},vertexShader:`attribute float stamp;
      uniform float now;
      varying float edge, opacity;
      void main(){
        edge=float(gl_VertexID%2);
        opacity=1.-smoothstep(1.,6.0,now-stamp);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying float edge, opacity;
      void main(){
        float x=abs(edge-.5);
        float rubber=(1.-smoothstep(.38,.5,x))*(.72+.28*smoothstep(.018,.048,abs(x-.18)));
        gl_FragColor=vec4(.018,.012,.043,.72*rubber*opacity);
      }`}));c.name="Rear tyre marks",c.frustumCulled=!1,i.add(c);let l,h,u,d,f,g;function x(){l=h=a.value=0,u=-1/0,d=f=null,g=0,c.visible=!1,n.setDrawRange(0,0)}x();function m(v,_,y){let M=Math.sin(_.a),b=Math.cos(_.a);for(let A=0;A<2;A++){let E=y*1.061+(A-.5)*.316;r.setXYZ(v+A,_.x-1.435*M+E*b,.012,_.z+1.435*b+E*M),o.setX(v+A,_.time)}}function p(v,_){if(!(_>0))return;a.value+=_,c.visible&&a.value-u>=6&&(c.visible=!1,l=h=0,n.setDrawRange(0,0));let y=_+g-(v.race?.carry||0);if(g=v.race?.carry||0,v.walk||_>.15||!Number.isFinite(v.x+v.z+v.a+v.v)){d=f=null;return}let M={x:v.x,z:v.z,a:v.a,v:v.v,time:a.value},b=d;if(d=M,!b){f=v.drifting?M:null;return}if(Math.hypot(M.x-b.x,M.z-b.z)>Math.max(Math.abs(b.v),Math.abs(M.v))*Math.max(y,0)+.35||Math.cos(M.a-b.a)<.8){f=null;return}if(y<1e-6)return;let E=(b.v-M.v)/y;if(!v.drifting&&!(b.v>=12&&E>29&&E<46)){f=null;return}if(f||(f=b),Math.hypot(M.x-f.x,M.z-f.z)<.16)return;let S=l*8;m(S,f,-1),m(S+2,M,-1),m(S+4,f,1),m(S+6,M,1),r.addUpdateRange(S*3,24),o.addUpdateRange(S,8),r.needsUpdate=o.needsUpdate=!0,l=(l+1)%512,h=Math.min(512,h+1),n.setDrawRange(0,h*12),c.visible=!0,u=a.value,f=M}return{update:p,clear:x}}function Kb(){let i=[],t=[],e=new Et,n=16734485,s=16748086,r=14103563,o=5316918;function a(h,u,d,f,g){e.setHex(g);for(let x of[h,u,d,h,d,f])i.push(...x),t.push(e.r,e.g,e.b)}function c(h,u,d=0,f=0,g=.055){let x;h.forEach(([m,p,v],_)=>{let y=[[p-g,v],[-p+g,v],[-p,v-g],[-p,-v+g],[-p+g,-v],[p-g,-v],[p,-v+g],[p,v-g]].map(([M,b])=>[d+M,m,f+b]);if(x&&y.forEach((M,b)=>{let A=(b+1)%8;a(x[b],M,y[A],x[A],u[_-1])}),!_||_===h.length-1){let M=_?y.slice().reverse():y;for(let b=1;b<7;b+=2)a(M[0],M[b],M[b+1],M[b+2],_?u.at(-1):r)}x=y})}c([[-.4,.86,.29],[-.365,.9,.322],[-.26,.9,.322],[-.13,.85,.174],[-.09,.85,.152],[.315,.85,.152],[.35,.864,.168],[.382,.864,.168],[.41,.835,.14]],[r,n,s,n,n,r,n,s]);for(let h of[-1,1]){let d=function(f,g,x,m,p,v,_){a(u(f,g,v),u(f+x,g,v),u(f+x+p,g+m,v),u(f+p,g+m,v),_)};c([[-.5,.225,.3],[-.464,.25,.322],[-.39,.25,.324],[-.356,.215,.285]],[o,r,n],h*.586);for(let f of[-1,1])c([[.408,.028,.039],[.47,.028,.039]],[r],h*.55+f*.14,0,.009);c([[.46,.168,.039],[.487,.168,.039],[.5,.155,.031]],[n,s],h*.55,0,.012);let u=(f,g,x)=>[h*f,g,h*x];d(-.773,-.047,1.546,.328,0,.154,r),d(-.76,-.035,1.52,.304,0,.156,n);for(let f=0;f<5;f++){let g=-.747+f*.301;d(g,-.035,.15,.304,.132,.158,16775658),d(g+.108,.223,.15,.014,.006,.159,16768954),d(g+.12,.242,.15,.015,.006,.159,16777215)}for(let f=-2;f<=2;f++)d(f*.321-.117,-.335,.234,.041,0,.324,r),d(f*.321-.117,-.34,.234,.009,0,.325,s);c([[-.176,.024,.092],[.326,.024,.092]],[r],h*.844,0,.012)}c([[.408,.086,.086],[.43,.086,.086],[.43,.072,.072],[.466,.072,.072]],[r,o,o],0,0,.045);let l=new he;return l.setAttribute("position",new Vt(i,3)),l.setAttribute("color",new Vt(t,3)),l.computeVertexNormals(),l}function Sm(i){let t=new ke(Kb(),new Ye({vertexColors:!0}),6),e=new ke(new hn(2,2).rotateX(-Math.PI/2),new Ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){vec2 q=max(abs(v)-vec2(.48,.18),0.)/vec2(.52,.82);
      gl_FragColor=vec4(.018,.006,.064,.58*(1.-smoothstep(.0,1.,length(q))));}`}),6);t.name="Water barricades",e.name="Barricade shadows";for(let o of[t,e])o.visible=!1,o.frustumCulled=!1,o.instanceMatrix.setUsage(en),i.add(o);let n=new $t,s=new O,r=new Xn;return function(a){let c=Math.min(6,a.length);t.visible=e.visible=c>0,t.count=e.count=c;for(let l=0;l<c;l++){let{position:h,quaternion:u}=a[l];n.makeRotationFromQuaternion(r.set(u.x,u.y,u.z,u.w)).setPosition(h.x,h.y,h.z),t.setMatrixAt(l,n);let d=n.elements,f=Math.atan2(-d[2],d[0]),g=.9*Math.hypot(d[0],d[2])+.5*Math.abs(d[1]),x=.325+.175*Math.abs(d[9]);n.makeRotationY(f).scale(s.set(g+.34,1,x+.32)).setPosition(h.x,.027,h.z),e.setMatrixAt(l,n)}c&&(t.instanceMatrix.needsUpdate=e.instanceMatrix.needsUpdate=!0)}}function Tm(i){let t=document.createElement("canvas");t.width=128,t.height=96;let e=t.getContext("2d");e.beginPath(),e.moveTo(36,7),e.lineTo(92,7),e.bezierCurveTo(131,7,131,69,92,69),e.lineTo(76,69),e.lineTo(64,89),e.lineTo(56,69),e.lineTo(36,69),e.bezierCurveTo(-3,69,-3,7,36,7),e.closePath(),e.lineJoin="round",e.lineWidth=9,e.strokeStyle="#201832",e.stroke(),e.fillStyle="#81ffe3",e.fill(),e.fillStyle=e.strokeStyle;for(let r of[37,64,91])e.beginPath(),e.arc(r,38,9,0,2*Math.PI),e.fill();let n=new Yn(t);n.colorSpace=Be;let s=new yo(new vr({map:n,sizeAttenuation:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return s.name="Bay speaker",s.center.set(.5,0),s.scale.set(.076,.057,1),s.visible=!1,i.add(s),function(o,a=0){if(s.visible=!!o,!o)return;let{x:c,z:l}=o,u=l>=18.65&&l<22&&Math.abs(c-60*Math.round(c/60)-8.85)<2.1?.3*Math.min(1,22-l):0;s.position.set(c,u+2.12+.025*Math.sin(4*a),l)}}function ts(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Am(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Am(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Qb=[3270337,16751912,11897599,16734312,4766463,15003495,15891385,8972543],tw=[16232842,11363395,16763800,13796953],ew=[3421530,2638427,5843280,2629694],Jn=16777215,Ni=2103346;function Ls(i){let t=[];return i((e,n,s,r,o,a,c,l="box",h=0)=>{let u=l==="oval"?new Zn(.5,8,6):l==="tube"?new Ae(.5,.44,1,8):new _e;u.scale(o,a,c).rotateZ(h).translate(n,s,r);let d=new Et(e),f=new Float32Array(u.attributes.position.count*3);for(let g=0;g<f.length;g+=3)d.toArray(f,g);u.setAttribute("color",new xe(f,3)),t.push(u)}),ts(t)}function Em(i){let t=new Fe;t.name="Bay pedestrians",i.add(t);let e=new Ye({vertexColors:!0,flatShading:!0}),n=[];function s(E,S=1,w=e){let P={geo:E,multiplicity:S,material:w};return n.push(P),P}let r=s(Ls(E=>{E(Jn,0,.29,0,.506,.566,.328,"tube"),E(13290186,0,.04,0,.46,.086,.304,"tube"),E(13421772,0,.552,.05,.39,.148,.32,"oval"),E(Ni,0,.34,-.164,.052,.655,.03,"box",-.62),E(Ni,-.112,.16,-.175,.238,.16,.098,"box",-.13),E(Jn,-.112,.187,-.226,.18,.019,.011,"box",-.13),E(Ni,0,.34,.165,.052,.65,.03,"box",-.62)})),o=s(Ls(E=>{E(Jn,0,.626,0,.16,.19,.16,"tube"),E(Jn,0,.722,-.017,.286,.313,.28,"oval"),E(Jn,0,.71,-.152,.04,.045,.036,"oval"),E(Ni,0,.785,.055,.31,.264,.239,"oval"),E(Ni,0,.83,-.019,.326,.193,.31,"oval"),E(Ni,-.056,.804,-.116,.213,.095,.108,"oval",.29);for(let S of[-1,1])E(Jn,S*.14,.717,0,.046,.071,.052,"oval"),E(Ni,S*.054,.727,-.146,.021,.032,.012),E(Ni,S*.054,.758,-.141,.05,.011,.012)})),a=s(Ls(E=>{E(Jn,0,-.13,0,.164,.412,.18,"oval"),E(Jn,0,-.374,0,.137,.254,.148,"tube"),E(10066329,0,-.497,0,.129,.064,.136,"tube")}),2),c=s(Ls(E=>E(Jn,0,-.57,0,.107,.153,.124,"oval")),2),l=s(Ls(E=>E(Jn,0,-.172,0,.212,.496,.248,"tube")),2),h=s(Ls(E=>E(Jn,0,-.161,0,.171,.399,.187,"tube")),2),u=s(Ls(E=>{E(16774878,0,.055,0,.119,.139,.131,"tube"),E(Ni,0,-.023,-.044,.16,.094,.282),E(16774878,0,-.078,-.047,.166,.044,.303),E(16760137,0,.026,-.094,.115,.012,.046)}),2),d=s(new _s(.45,16).rotateX(-Math.PI/2),1,new de({color:1052200,transparent:!0,opacity:.42,depthWrite:!1})),f=0,g=null,x=[],m=new Et,p=new ae,v=new ae,_=new ae,y=new ae,M=new ae,b=new ae;p.add(v,y),v.add(_),y.add(M),M.add(b),M.position.y=b.position.y=-.42;function A(E,S,w,P){E.mesh.setMatrixAt(S,w.matrixWorld),P!==void 0&&E.mesh.setColorAt(S,m.setHex(P))}return function(S,w,P=null){let z=S.length,F=g===null?0:Sl.clamp(w-g,0,.15);if(g=w,t.visible=z>0,!z){x.length=0;return}if(z>f){f=Sl.ceilPowerOfTwo(Math.max(z,16));for(let N of n){N.mesh&&(t.remove(N.mesh),N.mesh.dispose());let U=N.mesh=new ke(N.geo,N.material,f*N.multiplicity);U.instanceMatrix.setUsage(en),U.frustumCulled=!1,t.add(U)}}x.length=z;let D=0;for(let N=0;N<z;N++){let{x:U,z:Z,a:H,v:j}=S[N],ht=.928+N*7%13*.009,gt=Qb[N%8],ct=tw[(N*3+(N>>3))%4],Ot=ew[N%4],ne=Math.min(1,Math.abs(j)/1.55),Jt=x[N]=(x[N]??N*2.4)+F*Math.sign(j)*Math.min(13,4+Math.abs(j)*1.6);if(P&&(U-P.x)**2+(Z-P.z)**2>3600)continue;let J=D++,st=ne*Math.sin(Jt),At=.302*st,k=Math.sqrt(.84**2-At**2),it=Z>=18.65&&Z<22&&Math.abs(U-60*Math.round(U/60)-8.85)<2.1?.3*Math.min(1,22-Z):0;p.position.set(U,it+.021,Z),p.rotation.y=-H,p.scale.setScalar(ht),p.updateWorldMatrix(!1,!1),A(d,J,p),v.position.y=y.position.y=.1+k-.021/ht,v.rotation.set(-.065*ne,.12*st,.026*st),v.updateWorldMatrix(!1,!1),A(r,J,v,gt),A(o,J,v,ct);for(let _t=0;_t<2;_t++){let Ut=2*_t-1,B=2*J+_t;_.position.set(Ut*.267,.504,0),_.rotation.set(-Ut*.51*st+.035,0,Ut*.066),_.updateWorldMatrix(!1,!1),A(a,B,_,gt),A(c,B,_,ct);let et=k-.135*ne*Math.max(0,Ut*Math.cos(Jt))**2,nt=Math.acos(Math.min(1,Math.hypot(At,et)/.84));y.position.x=Ut*.109,y.rotation.x=Math.atan2(Ut*At,et)+nt,M.rotation.x=-2*nt,b.rotation.x=-y.rotation.x-M.rotation.x,y.updateWorldMatrix(!1,!0),A(l,B,y,Ot),A(h,B,M,Ot),A(u,B,b)}}for(let{mesh:N,multiplicity:U}of n)N.count=D*U,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0)}}var Cm=[];for(let i of[-60,0,60])Cm.push([i-15,18.45,1,14,1.16,2.6,.14],[i-18.18,-13,0,19,1.32,1.9,.62],[i-15,-18.38,1,30,1.46,3.1,.31],[i-14,60-18.5,1,29,1.24,2.3,.81]);function Rm(i){return Cm.map(([t,e,n,s,r,o,a],c)=>{r+=.04*(Math.floor(c/4)-1);let h=s/r+.8,u=h+o,d=i/(2*u)+a+c*.217,f=(d-Math.floor(d))*2*u,g=f>=u,x=g?f-u:f,m=Math.max(0,h-x),p=r*Math.min(1,x/.8,m/.8),v=x<.8?p*x/2:m<.8?s-p*m/2:r*(x-.8/2),_=g?s-v:v,y=Math.max(0,Math.min(1,(x-h-o*.35)/1.1)),M=y*y*(3-2*y),b=(n?Math.PI/2:Math.PI)-(g?1-M:M)*Math.PI;return{x:n?t+_:t,z:n?e:e+_,a:b,v:p}})}function Im(i){let t=new Zi,e=new $t,n=new $t,s=i.filter(r=>r.isInstancedMesh&&r.count>=64).map(r=>{r.updateWorldMatrix(!0,!1),r.computeBoundingSphere(),r.geometry.computeBoundingBox();let o=r.count,a=new Uint8Array(o).fill(1),c=Array.from(a,(h,u)=>(r.getMatrixAt(u,n),r.geometry.boundingBox.clone().applyMatrix4(n.premultiply(r.matrixWorld)).expandByScalar(.02))),l=[r.instanceMatrix,r.instanceColor].filter(Boolean).map(h=>(h.setUsage(en),{a:h,source:h.array.slice()}));return{mesh:r,count:o,mask:a,boxes:c,attrs:l}});return function(o){o&&(o.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)));let a=0;for(let{mesh:c,count:l,mask:h,boxes:u,attrs:d}of s){let f=l,g=0;for(let x=0;x<l;x++){let m=!o||t.intersectsBox(u[x])?1:0;h[x]!==m&&(f=Math.min(f,x),h[x]=m),g+=m}if(f!==l){c.count=g;for(let{a:x,source:m}of d){let p=x.itemSize,v=x.array,_=0;for(let b=0;b<f;b++)_+=h[b];let y=_*p,M=y;for(let b=f;b<l;b++)if(h[b])for(let A=b*p,E=A+p;A<E;A++)v[M++]=m[A];M>y&&(x.clearUpdateRanges(),x.addUpdateRange(y,M-y),x.needsUpdate=!0,a+=(M-y)*v.BYTES_PER_ELEMENT)}}}return a}}function Pm(i){let c=[],l=[],h=new Et,u=new O,d=new _e,f=new $t;function g(y,M,b=0){f.makeRotationY(b).setPosition(y,0,M)}function x(y,M){h.setHex(M);let b=y.attributes.position;for(let A=0;A<(y.index?.count??b.count);A++)u.fromBufferAttribute(b,y.index?y.index.getX(A):A).applyMatrix4(f),c.push(u.x,u.y,u.z),l.push(h.r,h.g,h.b)}function m(y,M,b,A,E,S,w){x(d.clone().scale(E,S,w).translate(M,b,A),y)}function p(y,M,b,A){let E=new Ri(M.map(([S,w])=>new ut(S,w)));x(new Io(E,{depth:A,bevelEnabled:!1}).translate(0,0,b),y)}for(let y of[-1,1]){for(let M of[!1,!0]){let b=M?4456430:16726123,A=M?y:-y;M?g(-100,y*90,Math.PI/2):g(-90,y*100,y<0?0:Math.PI);for(let E of[-1,1])m(1578547,E*2,1,0,.21,1.1,.24),m(b,E*2,.95,0,.23,.16,.26);m(16761164,0,2.16,0,6.1,1.98,.21),m(1578547,0,2.16,.1,5.91,1.79,.09);for(let E of[-1.8,0,1.8])p(E?16761164:16775391,[[-.79,.71],[.05,.71],[.79,0],[.05,-.71],[-.79,-.71],[-.07,0]].map(([S,w])=>[E+S*A,w+2.16]),.15,.04);for(let E of[-1,1]){let S=E*6.6;m(1578547,S,.97,0,.48,.92,.49),m(b,S,1.49,0,.43,.42,.44),m(16775391,S,1.49,0,.45,.16,.46),m(4601191,S,1.75,0,.51,.11,.52)}}g(-100,y*100),m(1578547,0,1,0,.88,1.2,.88),m(16761164,0,1.86,0,.73,.61,.73),m(16775391,0,1.86,0,.77,.22,.77),m(1578547,0,2.24,0,.91,.16,.91)}g(-109,-109,Math.PI/4),m(1578547,0,.35,0,10,2.2,5),m(4456430,0,1.48,0,9.6,.24,4.6),m(4601191,0,1.9,0,8.9,.65,4.3),p(3433646,[[-4,2],[0,6],[-.3,7.7],[-2,8.6],[-.1,8.6],[2,7.6],[3,5],[4,2]],-1,2),p(4456430,[[-4,2],[-.6,5.9],[-.7,7.4],[-2.7,8.6],[0,8.7],[1.3,7.9],[0,8],[.6,5.7],[-2.3,2]],1.01,.15),p(16775391,[[-2,8.6],[-.2,10.7],[1.4,11.2],[2.6,10.4],[1.7,9],[.2,8.45]],-.86,1.72);for(let y of[-1,1]){let M=function(b,A,E,S){p(b,A.map(([w,P])=>[w*y,P]),E,S)};M(16775391,[[0,9],[3,12.8],[6,13.2],[11,11],[5,11.6],[2,9.1],[0,8.5]],-.56,1.12),M(1578547,[[6,13.2],[11,11],[7.3,11.35]],.57,.09),M(9627135,[[0,8.5],[2,9.1],[5,11.6],[3.6,11.5]],.58,.11)}p(1578547,[[.15,10.7],[1.4,11.23],[2.6,10.4],[1.2,10.4]],.87,.09),p(16761164,[[1.9,10.4],[4,9.9],[1.9,9.65]],.89,.25),x(new Ae(.19,.19,.14,10).rotateX(Math.PI/2).translate(1.48,10.15,.93),1578547);let v=new he;v.setAttribute("position",new Vt(c,3)),v.setAttribute("color",new Vt(l,3));let _=new Qt(v,new de({vertexColors:!0}));return _.name="West coast markers",i.add(_),_}var je="#181331",es="#fff1cb",Pl="#43ffee",Ns="#ff386b",Fs="#ffcf76";function nw(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=(o,...a)=>{t.fillStyle=o,t.fillRect(...a)},n=(o,a,c,l)=>{t.fillStyle=o,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()};function s(o,a,c,l){t.fillStyle=o,t.font="900 "+l+"px sans-serif",t.textAlign="center",t.fillText(a,128,c,226)}e("#fff",0,0,1024,1024);for(let o=0;o<2;o++){t.save(),t.translate(256*o,0),e(o?Pl:Fs,0,0,256,256),n(o?je:Ns,128,138,89);for(let c=-6;c<=6;c++){let l=32+86*Math.abs(Math.sin(c*.42+o));e(o?Ns:je,123+17*c,138-l/2,10,l)}s(je,o?"ECHO":"PULSE",38,39),s(je,"SIDE  "+(o?"B":"A")+"   /   33 RPM",247,14),t.restore(),t.save(),t.translate(512+256*o,0),t.beginPath(),t.rect(0,0,256,420),t.clip();let a=t.createLinearGradient(0,0,0,300);a.addColorStop(0,je),a.addColorStop(1,o?"#15ceed":Ns),e(a,0,0,256,420);for(let c=0;c<27;c++)n(es,c*73%256,c*43%153,1+c%3);if(n(o?Pl:Fs,128,167,89),o)n(je,154,139,80),t.strokeStyle=es,t.lineWidth=6,t.beginPath(),t.ellipse(128,167,126,17,-.45,0,Math.PI*2),t.stroke(),t.fillStyle=je,t.fill(new Path2D("M0 206L55 252L89 218L145 265L206 199L256 248V420H0Z"));else{for(let c=0;c<6;c++)e(Ns,35,162+c*15,186,3+c);for(let c=0;c<16;c++)e(je,c*16,175+c*37%72,17,148);e(je,0,298,256,126),t.fillStyle=Ns,t.fill(new Path2D("M117 228H139L231 332H25Z")),t.fillStyle=je,t.fill(new Path2D("M121 228H135L207 332H49Z"));for(let c=1;c<=4;c++)e(Fs,128-c,228+c*c*5,2*c,c*3)}s(es,"B A Y    /    0"+(o+1),35,19),s(o?Pl:Fs,o?"ORBIT":"DUSK",379,60),s(es,o?"BEYOND THE TIDE":"THE LAST HIGHWAY",406,16),t.restore()}let r=new Yn(i);return r.colorSpace=Be,r.anisotropy=4,r}function Lm(i){let t=[];function e(r,o,a,c,l,h){let u=r.attributes.uv,d=new Et(o),f=new xe(new Float32Array(u.count*3),3);for(let g=0;g<u.count;g++)f.setXYZ(g,d.r,d.g,d.b),h===void 0?u.setXY(g,.25,.25):u.setXY(g,(h*256+2+u.getX(g)*252)/1024,1-(2+(1-u.getY(g))*(h<2?252:416))/1024);r.setAttribute("color",f),r.deleteAttribute("normal"),t.push(r.translate(a,c,l))}let n=(r,o,a,c,l,h,u)=>e(new _e(l,h,u),r,o,a,c);for(let[r,o]of[-51.15,8.85,68.85].entries())for(let a of[-2,-1,1,2]){let c=o+2.65*a,l=Math.sign(a),h=Math.abs(a)-1,u=[Pl,Ns,Fs][r];if(r===2){n(je,c,1.76,17.49,1.28,2.06,.12),e(new hn(1.16,1.91),"#fff",c,1.76,17.565,2+h);for(let d of[-1,1]){n(u,c+d*.62,1.76,17.57,.045,2.04,.056);for(let f=-3;f<=3;f++)n(es,c+d*.79,1.76+f*.27,17.39,.082,.104,.08)}continue}if(n(je,c,1.405,17.535,2.26,.14,.45),n(u,c,1.42,17.77,2.2,.04,.04),r===1){let d=c-l*.34,f=c+l*.36;n(je,d,2.1,17.595,1.24,1.25,.062),e(new hn(1.18,1.18),"#fff",d,2.1,17.64,h);for(let[g,x,m]of[[.61,17.495,je],[.545,17.51,"#342955"],[.52,17.525,je],[.234,17.54,h?Ns:Fs],[.04,17.555,je]])e(new _s(g,32),m,f,2.09,x)}else for(let d of[-1,1]){let f=c+d*.525,g=17.54,x=d===l?es:Fs;e(new Ae(.21,.14,.52,16),x,f,1.735,g),e(new Ae(.197,.175,.17,16),je,f,1.75,g),e(new Ae(.225,.225,.057,16),es,f,2.015,g),e(new Ae(.19,.19,.025,16),"#63313c",f,2.051,g),e(new $i(.136,.038,6,16),x,f+d*.212,1.802,g);for(let m=0;m<3;m++)e(new _e(.046,.147,.042).rotateZ(m===1?.44:-.44),es,f+(m===1?.004:0),2.22+.122*m,g)}}let s=new Qt(ts(t),new de({map:nw(),vertexColors:!0}));return s.name="Shop window displays",i.add(s),s}function Nm(i){let t=[];function e(c,l,h,u,d,f,g,x=0,m=0){t.push({color:c,x:l,y:h,z:u,w:d,h:f,d:g,roll:x,yaw:m})}let n=2236735,s=16772306;for(let[c,l]of[-51.15,8.85,68.85].entries()){let h=[4456430,16726123,16764790][c],u=[3694714,7881316,10047572][c];for(let d of[-1,1]){let f=x=>l+d*x;e(n,f(3.7),.251,18.71,5.2,.022,1.96);for(let x=0;x<8;x++)for(let m=0;m<3;m++)e((x+m)%2?u:4208211,f(1.425+x*.65),.27,18.71+(m-1)*.63,.625,.024,.604);e(h,f(3.7),.29,19.59,5.17,.014,.065);for(let x of[1.47,1.94])for(let m of[-1,1])e(x<1.5?s:h,f(x),.297,19.04+m*.16,.42,.019,.105,0,-d*m*.93);let g=f(3.22);e(n,g,.49,18.08,1.48,.43,.58),e(h,g,.61,18.08,1.5,.065,.6),e(5256016,g,.74,18.08,1.57,.1,.65);for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){let p=(x?.46:.65)-Math.abs(m)*.12;e([1602166,3262365,6874292][m+1],g+x*.43+m*.12,.78+p*.4,18.05+m*.095,.145,p,.13,-m*.65-x*.19)}for(let x=-4;x<=4;x++){let m=c===1?.14+.43*Math.abs(Math.sin(2*x+1)):.105;e(x%2?h:s,f(4.95+x*.22),.299,19+(c===0?.17*Math.sin(x):0),c===0?.235:.128,.018,m,0,c===0?-d*.56*Math.cos(x):0)}}}let r=new ke(new _e,new de,t.length),o=new ae,a=new Et;return t.forEach(({color:c,x:l,y:h,z:u,w:d,h:f,d:g,roll:x,yaw:m},p)=>{o.position.set(l,h,u),o.scale.set(d,f,g),o.rotation.set(0,m,x),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,a.setHex(c))}),r.name="Shop forecourts",i.add(r),r}var Zu=new WeakMap,Fm;function iw(){let i=document.createElement("canvas");i.width=512,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,160);e.addColorStop(0,"#281554"),e.addColorStop(.54,"#ff326a"),e.addColorStop(1,"#ff9745"),t.fillStyle=e,t.fillRect(0,0,512,256),t.fillStyle="#ffeb88",t.beginPath(),t.arc(256,138,105,0,Math.PI*2),t.fill(),t.fillStyle="#ff7948";for(let r of[102,125,150])t.fillRect(150,r,212,(r-72)/6);t.fillStyle="#fff9d2";for(let[r,o,a]of[[65,90,20],[112,48,13],[420,72,24]])t.fill(new Path2D(`M${r} ${o-a}l${a*.3} ${a*.7} ${a*.7} ${a*.3} -${a*.7} ${a*.3} -${a*.3} ${a*.7} -${a*.3} -${a*.7} -${a*.7} -${a*.3} ${a*.7} -${a*.3}Z`));function n(r,o){t.fillStyle=r,t.fill(new Path2D(o+" L512 256H0Z"))}n("#191545","M0 127 C119 92 181 205 319 144 S439 94 512 115"),n("#16c8ef","M0 145 C165 116 175 251 376 136 Q433 107 512 137"),n("#fff9dc","M0 161 C154 124 232 310 420 138 Q395 174 433 170 Q474 144 512 158"),n("#27ffe2","M0 173 C150 143 224 314 407 162 Q399 207 449 181 Q480 167 512 174"),n("#17328b","M0 215 C117 150 240 338 422 209 Q461 188 512 200");let s=new Yn(i);return s.colorSpace=Be,s.anisotropy=4,s}function sw(){let i=[],t=[],e=[];function n(r){let o=i.length/3;for(let[a,c,l,h,u]of r){let d=i.length/3;if(i.push(-c,l,a,0,l+h,a,c,l,a),t.push(0,u,.5,u,1,u),d!==o)for(let f of[d,d+1])e.push(f-3,f,f-2,f-2,f,f+1)}}n([[-2.13,.7104,.725,.01375,0],[-1.48,.7424,.855,.01725,.82],[-1.34,.7366,.8573,.0173,1]]),n([[-.28,.71,1.43,0,1],[.52,.71,1.43,0,0]]),n([[1.882,.95,1.002,0,.48],[2.106,.95,1.002,0,.02],[2.106,.95,.937,0,.4]]);let s=new he;return s.setAttribute("position",new Vt(i,3)),s.setAttribute("uv",new Vt(t,2)),s.setIndex(e),new Qt(s,new de({map:iw()}))}function Dm(i){if(Zu.has(i))return Zu.get(i);let t=new Fe;return t.name="Three stamps \xB7 Sunset surf",Fm??=sw(),t.add(Fm.clone()),i.add(t),i.decal=t,Zu.set(i,t),t}var Kn=2169923,Ll=16726123,Nl=16773070,$u=4456430,Bm=16765034,{sin:sn,cos:di,atan2:Um,PI:Xo}=Math;function zm(i){let t=[],e=new Et;function n(m,p,v,_,y=_,M=0,b=0){let A=new Ae(y,_,v,12).translate(M,p+v/2,b),E=new xe(new Float32Array(A.attributes.position.count*3),3);e.setHex(m);for(let S=0;S<E.count;S++)E.setXYZ(S,e.r,e.g,e.b);A.setAttribute("color",E),t.push(A)}for(let m=0;m<11;m++){let p=m*2*Xo/11;n(m%2?5653095:4338259,-1,1.85+.8*sn(m*4),3.6,1.7,8*di(p),6*sn(p))}n(Kn,-1,3,8,6),n($u,2,.26,6);for(let m=0;m<5;m++)n(m%2?Ll:Nl,2.26+m*4,4,4-m*.34,4-(m+1)*.34);n(Kn,22.26,1.5,2.3,4),n(Ll,23.76,.42,4),n(Kn,24.18,.5,4),n(16775338,24.68,3.3,2.08);for(let m=0;m<8;m++)n(Kn,24.68,3.3,.12,.12,2.1*di(m*Xo/4),2.1*sn(m*Xo/4));n(Kn,27.98,.6,3.25),n(Ll,28.58,2.8,3.25,.35),n(Kn,31.38,2,.13),n(Bm,33.38,.6,.32);let s=new Qt(ts(t),new Ye({vertexColors:!0}));s.position.set(113,0,-142),i.add(s);let r=new Ae(3.4,.78,48,12,1,!0).translate(0,24,0).rotateZ(-Xo/2),o=r.attributes.position,a=new xe(new Float32Array(o.count*4),4);for(let m=0;m<o.count;m++)a.setXYZW(m,1,.85,.36,o.getX(m)>24?0:.56);r.setAttribute("color",a);let c=new Qt(r,new de({transparent:!0,vertexColors:!0,side:He,depthWrite:!1,blending:Ss}));c.position.copy(s.position),c.position.y=26.33,i.add(c);let l=new ke(new _e,new de,70);l.instanceMatrix.setUsage(en),l.boundingSphere=new Nn(new O(50,4,-25),225),i.add(l);let h=new ae,u=0,d=!0;function f(m,p,v,_,y,M,b,A=0,E=0){h.position.set(p,v,_),h.rotation.set(0,A,E,"YXZ"),h.scale.set(y,M,b),h.updateMatrix(),d&&l.setColorAt(u,e.setHex(m)),l.setMatrixAt(u++,h.matrix)}function g(m,p,v,_,y,M,b){let A=v+y*di(p),E=_+M*sn(p),S=Um(-y*sn(p),M*di(p)),w=sn(S),P=di(S),z=.085*sn(m*2.2+p);f(Kn,A,-.24,E,4.8,1.5,14,S),f(b,A,.5,E,4.95,.56,14.1,S),f(Nl,A,1.46+z,E,4.32,1.5,10,S),f(2307421,A,1.86+z,E,4.43,.8,10.12,S),f(Nl,A,2.38+z,E,4.8,.28,10.6,S),f(Kn,A-3*w,3.12+z,E-3*P,1.35,1.3,1.42,S),f(b,A-3*w,3.78+z,E-3*P,1.38,.43,1.45,S);for(let F=-1;F<=1;F+=2){f(Bm,A+F*P*2+w*7.08,.54,E-F*w*2+P*7.08,.53,.28,.15,S);for(let D=0;D<3;D++){let N=8+3.5*D,U=F*(2.75+D*.82);f(D?$u:Nl,A+U*P-N*w,-.61,E-U*w-N*P,.55-.12*D,.06,3+.58*sn(5*m+D),S-F*.23)}}}function x(m){u=0,c.rotation.y=m*.86,g(m,m*.065+.95,-8,-137,84,18,Ll),g(m,m*.054+Xo,181,0,16,110,$u);for(let p=0;p<8;p++){let v=m*.114-p*.083,_=p%2?1:-1,y=24+_*p*1.96,M=125+y*di(v),b=64*sn(v),A=15+_*p*.63+1.36*sn(v*3+p),E=Um(-y*sn(v),64*di(v)),S=sn(E),w=di(E),P=.24+.54*sn(m*5+p*1.3);f(Kn,M,A,b,.31,.28,1.14,E);for(let z=-1;z<=1;z+=2){let F=z*di(P);f(Kn,M+F*.6*w,A+.6*sn(P),b-F*.6*S,1.23,.15,.51,E,z*P);let D=P-.64,N=F*1.2+z*.48*di(D);f(Kn,M+N*w-S*.16,A+1.2*sn(P)+.48*sn(D),b-N*S-w*.16,.99,.105,.34,E,z*D)}}l.count=u,l.instanceMatrix.needsUpdate=!0,d=!1}return x(0),x}function Om(i){let l=(M,b=0,A=0,E=0)=>{let S=new Fe;return S.position.set(b,A,E),M.add(S),S},h=l(i),u=l(h,0,.94),d=l(u),f=l(d,0,.68);h.visible=!1;let g=new Map,x=new Ye({vertexColors:!0,flatShading:!0});function m(M,b,A,E,S,w,P,z,F="box",D=0){let N=F==="box"?new _e:F==="round"?new Zn(.5,8,6):new Ae(.5,.43,1,8);N.scale(w,P,z).rotateZ(D).translate(A,E,S);let U=new Et(b),Z=N.attributes.position.count,H=new Float32Array(Z*3);for(let j=0;j<Z;j++)U.toArray(H,j*3);N.setAttribute("color",new xe(H,3)),g.has(M)||g.set(M,[]),g.get(M).push(N)}m(u,3224163,0,.018,0,.41,.21,.29,"round"),m(d,16726123,0,.316,0,.51,.55,.333,"tube"),m(d,1513009,0,.059,0,.455,.082,.31,"tube"),m(d,16774618,0,.299,-.159,.019,.43,.024),m(d,13072726,0,.624,0,.155,.18,.16,"tube"),m(d,16758327,0,.587,.032,.362,.122,.31,"round"),m(d,4521962,-.084,.42,-.15,.077,.04,.023),m(d,1513009,0,.318,.236,.447,.533,.246),m(d,16758327,0,.313,.255,.417,.483,.238),m(d,16726123,0,.525,.255,.455,.111,.263),m(d,1513009,0,.265,.375,.42,.159,.014),m(d,16774618,0,.116,.375,.342,.023,.012),m(f,13072726,0,.046,-.02,.275,.278,.268,"round"),m(f,13072726,0,.023,-.151,.04,.05,.038,"round"),m(f,2693685,0,.132,.049,.314,.223,.254,"round"),m(f,2693685,0,.184,-.025,.318,.192,.312,"round"),m(f,2693685,.045,.135,-.129,.225,.077,.088,"round",.25),m(f,4521962,0,.163,.159,.096,.085,.079,"tube"),m(f,2693685,0,.174,.217,.167,.168,.151,"round");let p=[];for(let M of[-1,1]){m(f,13072726,M*.134,.033,0,.055,.075,.045,"round"),m(f,1513009,M*.053,.055,-.143,.022,.029,.014),m(f,2693685,M*.058,.087,-.14,.052,.012,.016,"box",M*.1),m(d,1513009,M*.167,.362,-.111,.05,.482,.059,"box",-M*.1),m(d,4521962,M*.17,.387,-.145,.054,.061,.017),m(d,1513009,M*.19,.58,.021,.064,.053,.284),m(d,1513009,M*.151,.478,.391,.048,.136,.023),m(d,4521962,M*.05,.269,.389,.14,.041,.015,"box",-M*.59);let b=l(d,M*.278,.53),A=l(b,0,-.319);m(b,16726123,0,-.108,0,.174,.358,.194,"round"),m(b,16758327,0,-.199,0,.16,.047,.17,"tube"),m(b,1513009,0,-.28,0,.13,.167,.134,"tube"),m(A,1513009,0,-.111,0,.129,.275,.132,"tube"),m(A,4521962,0,-.234,0,.127,.038,.13,"tube"),m(A,13072726,0,-.303,0,.112,.148,.13,"round");let E=l(u,M*.111),S=l(E,0,-.42),w=l(S,0,-.42);m(E,3224163,0,-.187,0,.208,.476,.244,"tube"),m(E,1513009,M*.089,-.205,0,.039,.17,.158),m(E,16758327,M*.11,-.158,0,.008,.02,.095),m(S,3224163,0,-.153,0,.16,.392,.184,"tube"),m(S,16774618,0,-.365,0,.116,.13,.122,"tube"),m(w,16774618,0,-.078,-.05,.166,.044,.312),m(w,1513009,0,-.024,-.045,.155,.085,.297),m(w,16726123,0,.018,.016,.157,.07,.175),m(w,4521962,M*.079,-.023,-.063,.01,.029,.142);for(let P of[-.103,-.144])m(w,16774618,0,.019,P,.106,.012,.013);p.push({s:M,arm:b,fore:A,thigh:E,shin:S,shoe:w})}for(let[M,b]of g)M.add(new Qt(ts(b),x)),b.forEach(A=>A.dispose());g.clear();let v=new Qt(new hn(1.06,1.37),new Ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.025,.015,.08,.62*(1.-smoothstep(.08,1.,length(q))));}"}));v.rotation.x=-Math.PI/2,v.position.y=.028,h.add(v);let _=null,y=0;return(M,b)=>{if(h.visible=!!M,!M){_=null,y=0;return}h.position.set(M.x,M.z>=18.65&&M.z<22&&Math.abs(M.x-60*Math.round(M.x/60)-8.85)<2.1?.3*Math.min(1,22-M.z):0,M.z),h.rotation.y=-M.a;let A=Math.abs(M.v),E=Math.min(1,A/2.2),S=_===null?0:Math.max(0,Math.min(.15,b-_));y+=Math.sign(M.v)*S*Math.min(15,5+A*1.5),_=b;let w=E*Math.sin(y),P=.322*w,z=Math.sqrt(.84**2-P**2);u.position.y=.1+z,d.rotation.set(-.117*E,.135*w,.025*w),f.rotation.set(.09*E,-.1*w,0);for(let{s:F,arm:D,fore:N,thigh:U,shin:Z,shoe:H}of p){let j=z-.19*E*Math.max(0,F*Math.cos(y))**2,ht=Math.acos(Math.min(1,Math.hypot(P,j)/.84));U.rotation.x=Math.atan2(F*P,j)+ht,Z.rotation.x=-2*ht,H.rotation.x=-(U.rotation.x+Z.rotation.x),D.rotation.x=-F*.63*w-.12,N.rotation.x=.24+.67*E}}}function km(i){let t=new Fe;t.visible=!1,t.rotation.y=-Math.PI/2,i.add(t);let e=1644850,n=4539747,s=16774108,r=new _e,o=new Ye,a=new de,c=new de,l=new Map,h=new ae;function u(x,m,p,v,_,y,M,b=0,A=o){l.has(A)||l.set(A,[]),h.position.set(m,p,v),h.scale.set(_,y,M),h.rotation.z=b,h.updateMatrix(),l.get(A).push([h.matrix.clone(),new Et(x)])}let d=(...x)=>u(16777215,...x,0,c);u(e,0,.13,-.39,1.78,.26,.83),u(e,0,1.19,-.42,1.92,2.02,.8),u(n,0,2.21,-.29,2.08,.16,1.18),d(0,2.19,.315,2.02,.07,.04);for(let x of[-1,1]){d(x*.965,1.22,-.62,.03,1.87,.095),u(s,x*.9,1.19,-.03,.07,1.88,.1);for(let m=0;m<4;m++){let p=.49+m*.45;u(m%2?n:5724279,x*.586,p,0,.51,.417,.09),u(e,x*.435,p,.055,.14,.08,.03),d(x*.435,p,.073,.086,.028,.012)}}u(s,0,1.19,0,.6,1.79,.1),u(e,0,1.61,.065,.48,.56,.06),d(0,1.51,.104,.29,.04,.025);for(let x of[-1,1])u(s,.068*x,1.69,.11,.185,.05,.03,.62*x,a);u(e,0,.89,.06,.52,.5,.05),u(n,0,.68,.4,1.13,.12,.83),d(0,.68,.824,1.08,.055,.024),u(14125636,0,1,.43,.79,.52,.6),u(16760173,0,1.245,.43,.804,.055,.61),u(16767637,0,1.277,.43,.11,.014,.62),u(16767637,0,1.01,.737,.11,.53,.013),u(s,.212,1.06,.743,.225,.157,.012);for(let x=0;x<5;x++)u(e,.14+x*.035,1.06,.752,x%2?.011:.022,.086,.008);for(let[x,m]of l){let p=new ke(r,x,m.length);m.forEach(([v,_],y)=>{p.setMatrixAt(y,v),p.setColorAt(y,_)}),t.add(p)}let f=new Qt(new Po(1.34,1.44,64),c);f.rotation.x=-Math.PI/2,f.position.y=.17,t.add(f);let g=new Fe;t.add(g);for(let[x,m,p,v]of[[0,.61,.74,c],[.53,.31,.13,a]]){let _=new Qt(new Ms(m,p,4),v);_.rotation.x=Math.PI,_.position.y=x,g.add(_)}return(x,m)=>{let p=x.delivery;t.visible=!!p,p&&(t.position.set(p.x,0,p.z),c.color.setHex(p.stage===0?16760632:4456430),g.position.y=3.12+.16*Math.sin(m*3.8),g.rotation.y=m*1.6,f.scale.setScalar(.96+.035*Math.sin(m*3.8)))}}function Fl(i,t,e,n,s,r){let o=Math.PI/2,a=s*o,c=2*(e+n)+4*a,l=[e,n,e,n];return(h,u,d)=>{let f=((h*r/c+u)%1+1)%1*c,g=i-e/2,x=t-n/2-s,m=o;for(let p of l){let v=Math.sin(m),_=-Math.cos(m),y=Math.min(f,p);if(g+=v*y,x+=_*y,f-=y,f<=0)break;let M=Math.min(f,a)/s;if(m+=M,g+=s*(Math.cos(m-M)-Math.cos(m)),x+=s*(Math.sin(m-M)-Math.sin(m)),f-=a,f<=0)break}d.x=g,d.z=x,d.a=m}}function Vm(i){let t=Fl(90,60,0,60,6.65,9),e=Fl(-90,0,0,60,6.65,8),n=Fl(-60,90,60,0,6.65,10),s=Fl(60,-60,38,38,4.35,10),r=[[t,.23,16759844,"taxi"],[t,.71,4968163],[e,.16,16745050],[e,.62,13025791,"van"],[n,.15,10848511],[n,.67,5299884],[s,.12,16768071,"taxi"],[s,.47,16740747],[s,.81,16773089,"van"]],o=r.map(()=>({x:0,z:0,a:0})),a=[[],[],[]],c=new ae,l=1446959;r.forEach(([,,m,p],v)=>{let _=p==="van",y=p==="taxi",M=_?4.8:4.32;function b(w,P,z,F,D,N,U,Z){c.position.set(z,F,D),c.scale.set(N,U,Z),c.rotation.z=w===2?Math.PI/2:0,c.updateMatrix(),a[w].push({id:v,color:P,local:c.matrix.clone()})}b(0,l,0,.05,0,2.32,.025,M+.12),b(0,l,0,.32,0,2.07,.22,M),b(0,m,0,.68,0,2.14,.64,M);let A=_?1.97:1.52,E=_?3.88:2.32,S=_?.33:.12;b(0,2696006,0,(1+A)/2,S,1.89,A-1,E),b(0,m,0,A,S,1.92,.13,E+.04),_&&b(0,m,0,1.44,1.24,2,1,1.91),y&&b(1,16773814,0,1.7,.05,.78,.24,.38),b(0,l,0,.57,-M/2,.86,.23,.05),b(1,16767629,0,.54,M/2,.49,.15,.04);for(let w of[-1,1]){b(0,m,w*.944,(1+A)/2,_?-.28:.12,.08,A-1,.13),b(0,l,w*1.1,1.04,-.84,.26,.14,.26),y&&b(0,l,w*1.076,.83,0,.025,.14,3.94),b(1,16774380,w*.71,.77,-M/2,.52,.18,.06),b(1,16720973,w*.75,.74,M/2,.48,.22,.06);for(let P of[-M*.316,M*.316])b(2,1052704,w*1.01,.36,P,.72,.28,.72),b(2,12103364,w*1.16,.36,P,.42,.04,.42)}});let h=new _e,u=new Ye,d=a.map((m,p)=>{let v=new ke(p===2?new Ae(.5,.5,1,10):h,p===1?new de:u,m.length);return v.instanceMatrix.setUsage(en),v.frustumCulled=!1,m.forEach(({color:_},y)=>v.setColorAt(y,new Et(_))),i.add(v),v}),f=r.map(()=>new $t),g=new $t;function x(m){for(let p=0;p<r.length;p++){let[v,_]=r[p],y=o[p];v(m,_,y),f[p].makeRotationY(-y.a).setPosition(y.x,0,y.z)}for(let p=0;p<a.length;p++){let v=d[p],_=a[p];for(let y=0;y<_.length;y++){let{id:M,local:b}=_[y];v.setMatrixAt(y,g.multiplyMatrices(f[M],b))}v.instanceMatrix.needsUpdate=!0}return o}return x(0),x}var ce=1446959,gn=16726123,Bn=4456430,Fi=16764790,un=16774380,ju=new _e,rw=new Ae(.5,.5,1,8),Sn=[-1,1],Yo=Math.PI*2,ow=new Ye,Wm=new de;function Di(i,t=ju,e=ow){let n=new ae,s=[];return(r,o,a,c,l,h,u,d=0,f=0,g=0)=>{if(r===void 0){let x=new ke(t,e,s.length);return s.forEach(([m,p],v)=>{x.setMatrixAt(v,m),x.setColorAt(v,p)}),i.add(x),x}n.position.set(o,a,c),n.scale.set(l,h,u),n.rotation.set(f,g,d,"YXZ"),n.updateMatrix(),s.push([n.matrix.clone(),new Et(r)])}}function aw(i){let t=new Qt(new Zn(1,32,16),new Ue({side:He,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}",uniforms:{lightMode:{value:0}},fragmentShader:`uniform float lightMode;varying vec3 v;
    void main(){
      vec3 p=normalize(v);float y=max(p.y,0.),a=atan(p.x,-p.z),d=distance(p,normalize(vec3(.048,.15,-1.)));
      vec3 c=mix(vec3(1.,.66,.40),vec3(.995,.22,.44),smoothstep(.0,.26,y));
      c=mix(c,vec3(.16,.075,.40),smoothstep(.15,.54,y));
      c+=vec3(.54,.36,.04)*exp(-7.*d);
      float veil=sin(94.*y+sin(6.*a))+sin(213.*y+3.*a)+cos(a*12.+y*42.);
      c+=vec3(.11,.064,.045)*smoothstep(1.72,2.8,veil)*smoothstep(.02,.20,y);
      float stripe=smoothstep(.06,.12,fract(y*57.)) + step(.154,y);
      c=mix(c,vec3(1.,.79+y,.40+1.45*y),(1.-smoothstep(.105,.107,d))*min(1.,stripe));
      float ridge=.055+.032*sin(9.*a)+.02*cos(23.*a)+.011*sin(51.*a)+.004*sin(143.*a);
      if(y<ridge*(1.-.76*exp(-8.*abs(a)))) c=mix(vec3(.87,.48,.55),vec3(.57,.29,.55),y*7.);
      if(y<.028+.016*sin(a*14.)+.006*cos(40.*a)+.004*sin(77.*a))c=vec3(.58,.36,.57);
      if(lightMode==1.){
        c=mix(vec3(.28,.13,.49),vec3(.016,.028,.126),smoothstep(0.,.39,y));
        float star=fract(sin(dot(floor(p.xy*360.),vec2(17.13,91.7)))*4213.);
        c+=step(.998,star)*smoothstep(.09,.32,y)*.62;
        c+=vec3(.65,.83,.99)*(1.-smoothstep(.052,.054,d))+.16*exp(-12.*d);
      }else if(lightMode==2.)c=mix(c,vec3(.13,.63,.87),smoothstep(-.04,.35,y)*.87);
      gl_FragColor=vec4(c,1.);
    }`}));i.userData.sky=t.material.uniforms.lightMode,t.frustumCulled=!1,t.renderOrder=-10,i.add(t)}function Gm(i,t,e,n){let s=new Qt(new hn(t,t),new Ue({vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",uniforms:{lightMode:i.userData.sky,driver:i.userData.driver},fragmentShader:`uniform float lightMode; uniform vec4 driver;varying vec3 v;
    float hash(vec2 q){vec3 p=fract(q.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    void main(){
      vec2 p=v.xz;vec3 ray=v-cameraPosition;float dist=length(ray);ray/=dist;
      float sun=exp(-abs(ray.x-.048)*10.)*max(0.,-ray.z);vec3 c;
      ${n}
      gl_FragColor=vec4(mix(c,lightMode==1.?vec3(.22,.15,.38):vec3(.99,.55,.56),1.-exp(-.000037*dist*dist)),1.);
    }`}));s.rotation.x=-Math.PI/2,s.position.y=e,i.add(s)}function cw(i){i.userData.driver={value:new Te},Gm(i,202,0,`
    vec2 q=abs(mod(p,60.)-30.);
    float w=min(q.x,q.y),t=max(q.x,q.y);
    float grit=hash(floor(p*32.))-.5;
    c=vec3(.166,.145,.257)+grit*.052;
    c+=vec3(.37,.13,.105)*sun*(.75+grit*.54)*(1.-smoothstep(.02,.40,abs(ray.y)));
    c-=.023*step(abs(mod(w,4.6)-2.3),1.05);
    if(t>10.){
      if(abs(w-.19)<.068)c=vec3(1.,.70,.30);
      if(abs(w-4.65)<.09&&mod(t,6.)<3.)c=vec3(.81,.76,.86);
      if(abs(w-9.2)<.10)c=vec3(.98,.82,.69);
      if(t<13.2&&w<8.8&&mod(w,1.48)<.77)c=vec3(.74,.66,.77);
      if(abs(t-14.)<.17&&w<8.8)c=vec3(.88,.79,.81);
    }
    c+=vec3(.21,.035,.13)*exp(-abs(w-9.)*.68)*(.8+.4*cos(.32*t));
    c+=vec3(.035,.22,.26)*exp(-abs(w-8.8)*.53)*pow(max(0.,cos(.33*t)),6.);
    float night=lightMode==1.?1.:0.;
    float ripple=hash(floor(p*vec2(4.,24.)))-.5;
    float band=hash(floor(p*vec2(16.,2.)))-.5;
    float edge=w+(ripple+band)*.48;
    float stripes=smoothstep(.15,.94,cos(t*.93+edge*.24+band*.4));
    c*=1.-night*.36;
    c+=grit*.034;
    vec3 hue=mix(vec3(.08,.77,.95),vec3(1.,.1,.48),smoothstep(-.22,.4,sin(t*.37)));
    c+=hue*(.17+.56*night)*exp(-abs(edge-7.)*.49)*stripes*(.8+ripple*.6);
    c+=vec3(.98,.59,.31)*exp(-.086*((t-26.)*(t-26.)+(w-7.)*(w-7.)))*(.21+.24*night);
    vec2 delta=p-driver.xy;
    float f=dot(delta,driver.zw),side=abs(dot(delta,vec2(-driver.w,driver.z)));
    float head=smoothstep(1.7,4.,f)*(1.-smoothstep(5.,21.,f))*(1.-smoothstep(.34,1.1,abs(side-.74)/max(.1,.8+f*.21)));
    float rear=exp(-abs(side-.71)*2.7)*smoothstep(1.9,2.6,-f)*(1.-smoothstep(2.6,5.8,-f));
    c+=vec3(.78,.88,1.)*head*(.075+night*.26)*(1.+grit*.28);
    c+=vec3(1.,.014,.12)*rear*(.38+.23*night)*(1.+ripple*.6);
    
  `),Gm(i,940,-.68,`
    float wave=hash(floor(p*vec2(.45,3.5)+sin(p.y*4.)));
    c=mix(vec3(.02,.62,.68),vec3(.125,.25,.55),min(1.,(max(abs(p.x),abs(p.y))-99.)*.023));
    c+=vec3(.085,.115,.15)*wave;
    if(lightMode==1.)c*=vec3(.18,.2,.56);
    c+=(lightMode==1.?vec3(.42,.52,.88):vec3(.91,.42,.19))*sun*(wave+.42);
    if(wave>.963)c+=vec3(.4,.43,.36);
    if(abs(p.x-117.+.66*sin(p.y*.7))<wave*.95&&abs(p.y)<100.)c=vec3(.94,.93,.74);
  `)}function lw(i,t,e){if(typeof document>"u")return;let n=document.createElement("canvas");n.width=768,n.height=1280;let s=n.getContext("2d");["SOLARA","MIRAGE","CLUB 88","REWIND","AZURE","PACIFICA","PALMS","VISTA"].forEach((u,d)=>{let f=d*128;s.fillStyle="#16142f",s.fillRect(0,f,512,128),s.shadowColor=s.strokeStyle=d%2?"#40fff3":"#ff396b",s.shadowBlur=12,s.lineWidth=5,s.strokeRect(8,f+8,496,112),s.fillStyle="#fff4dc",s.font="italic 900 83px sans-serif",s.textAlign="center",s.fillText(u,256,f+94,460),s.shadowBlur=0}),["#43ffee","#ff386b","#ffcf76"].forEach((u,d)=>{if(s.save(),s.translate(128+256*d,1152),s.fillStyle="#16142f",s.fillRect(-128,-128,256,256),s.shadowColor=s.strokeStyle=u,s.shadowBlur=9,s.lineWidth=6,s.strokeRect(-115,-115,230,230),s.lineWidth=12,s.lineCap="round",d===0)for(let f=-1;f<=1;f++){s.strokeStyle=f?u:"#fff4ec",s.beginPath();for(let g=-86;g<=86;g++)s.lineTo(g,f*42+16*Math.sin(g*.056));s.stroke()}else if(d===1)s.beginPath(),s.arc(0,0,78,0,Yo),s.stroke(),s.fillStyle="#ffcf76",s.beginPath(),s.arc(0,0,28,0,Yo),s.fill(),s.strokeStyle="#fff4ec",s.beginPath(),s.moveTo(27,-61),s.lineTo(78,36),s.stroke();else{for(let f=-5;f<=5;f++){let g=13*Math.sqrt(36-f*f);s.fillStyle=f>0?"#ff386b":u,s.fillRect(-g,f*14-5,2*g,10)}for(let f of Sn)s.fillRect(f*94-4,-42,8,84)}s.restore()});let o=new Yn(n);o.colorSpace=Be;let a=[],c=[],l=[];t.forEach(([u,d,f,g,x],m)=>{for(let p of[-1,1])for(let v of[-1,1])a.push(u,d+p*1.15,f-g*v*4.6),c.push((.5+v*.495)*2/3,1-(x+.5-p*.493)/10);l.push(...[0,1,2,2,1,3].map(p=>m*4+p))});for(let[u,d,f,g,x]of e)for(let m of Sn){let p=a.length/3,v=Math.cos(g),_=-Math.sin(g);for(let y of Sn)for(let M of Sn)a.push(u+m*(M*1.52*v-.205*_),d+y*1.52,f+m*(M*1.52*_+.205*v)),c.push((x+.5+M*.496)/3,(.5+y*.496)/5);l.push(p,p+1,p+2,p+2,p+1,p+3)}let h=new he;h.setAttribute("position",new Vt(a,3)),h.setAttribute("uv",new Vt(c,2)),h.setIndex(l),i.add(new Qt(h,new de({map:o})))}function qm(i){let t=704,e=()=>(t=t*16807%2147483647)/2147483647,n=Di(i),s=Di(i,ju,Wm),r=Di(i,rw),o=[],a=[];function c(p,v,_,y){let b=Math.cos(_),A=-Math.sin(_);a.push([p,6.25,v,_,y]),n(ce,p,6.25,v,3.16,3.16,.38,0,0,_);for(let E of Sn)n(ce,p-1.97*b,6.25+E*1.03,v-1.97*A,1.05,.16,.21,0,0,_),s([Bn,gn,Fi][y],p+1.59*b,6.25+E*.81,v+1.59*A,.06,1.42,.32,0,0,_)}i.fog=new go(16747662,.0061),i.add(new Do(16771838,10058226,1.84));let l=new Uo(16760199,2.28);l.position.set(58,50,-60),i.add(l),aw(i),cw(i),n(4404826,0,-.66,0,202,1.28,202);let h=new he;h.setAttribute("position",new Vt([0,0,0,.38,.15,-.47,.44,.22,0,.38,.15,.47,.76,.06,-.32,.76,.11,0,.76,.06,.32,1,-.18,0],3)),h.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),h.computeVertexNormals();let u=Di(i,h,new Ye({side:tn}));function d(p,v){let _=5.6+e()*3.4,y=e()*.18-.09;r(6239301,p,_/2,v,.39,_,.39,y);let M=p-Math.sin(y)*_*.5;for(let b=0;b<10;b++){let A=2.6+e()*1.55;u([545116,733759,1209447][b%3],M,_-.1,v,A,A,1.27,b%2?-.24:.17,0,b*2.4+y)}r(4661304,M,_-.28,v,.62,.64,.62)}function f(p,v,_){r(ce,p,3,v,.135,6,.135),r(ce,p,.48,v,.32,.96,.32),n(ce,p+_*.88,6.18,v,2.08,.16,.23,_*.23),n(ce,p+_*2.05,6.41,v,1.35,.18,.56),s(un,p+_*2.05,6.29,v,1.24,.095,.47),s(Bn,p,4.97,v,.15,1.34,.15)}for(let p of[-60,0,60])for(let v of[-60,0,60]){n(9988231,p,.12,v,40,.24,40);for(let _ of Sn){n(16759705,p+_*19.85,.18,v,.28,.34,40),n(16759705,p,.18,v+_*19.85,39.6,.34,.28),d(p+_*18.25,v+_*16),d(p+_*18.25,v-_*9),f(p+_*19.5,v+_*2,_);for(let y of Sn){let M=p+_*8.85,b=v+y*8.85,A=8+3*Math.floor(e()*(p===60?5:12)),E=[gn,Bn,Fi,13596415][Math.floor(e()*4)],S=[11169937,6248338,15707027,4482441,9853314][Math.floor(e()*5)];n(S,M,A*.5,b,15.8,A,15.8),n(ce,M,2.2,b,15.98,3.8,15.98),n(S,M,4.25,b,17,.44,17),s(E,M,4.06,b,17.04,.13,17.04);for(let w=-6;w<=6;w+=3)n(S,M+_*8,2.1,b+w,.38,3.8,.29),n(S,M+w,2.1,b+y*8,.29,3.8,.38),s(w===0?un:E,M+w,2.97,b+y*8,1.92,.17,.08);for(let w=6;w<A-1;w+=3){n(2106187,M,w,b,15.92,1.91,15.92);for(let P=-6;P<=6;P+=3)e()<.48&&s(e()<.65?16758135:E,M+P,w,b+y*7.98,2.13,1.43,.06),e()<.43&&s(e()<.6?16755847:E,M+_*7.98,w,b+P,.06,1.43,2.13);p===60&&n(S,M,w-1.12,b,16.88,.28,16.88)}if(n(S,M,A-.3,b,16.65,.64,16.65),s(E,M,A,b,16.75,.19,16.75),n(3683669,M,A+1,b,9,2,8),s(E,M+_*8.06,A/2+2.3,b+y*7.81,.19,A-4.5,.22),(y===1||p===60)&&o.push([M+_*8.11,2.5,b,_,Math.floor(e()*8)]),_===1&&y===1){let w=(p+60)/60,P=[Bn,gn,Fi][w],z=b+8.25;c(M+5.95,v+18.97,-Math.PI/2,w),c(p+18.97,b,0,w),n(ce,M,2.18,z,14,3.78,.32);for(let D=-2;D<=2;D++){let N=M+D*2.65;s(D===0?3694713:[3242897,8467292,11954497][w],N,1.85,z+.18,2.48,2.98,.05),n(ce,N,1.4,z+.24,2.5,.09,.06),s(un,N,2.95,z+.26,1.92,.08,.05),w===1&&D&&n(ce,N,1.88,z+.32,1.1,1.1,.08,.18*D),w===2&&D&&s(D%2?gn:Bn,N,1.76,z+.31,1.18,1.94,.06)}for(let D=-8;D<=8;D++)n(D%2?P:w===0?un:ce,M+D*.8,3.58,z+.64,.8,.23,1.48,0,.24),s(w===2?un:P,M+D*.8,3.34,z+1.33,w===2?.23:.79,.18,.12);let F=z+.51;n(ce,M,6.6,F,10,4.6,.32);for(let D of[-1,1])s(P,M,6.6+D*2.21,F+.19,10,.09,.12);if(w===0)for(let D of[-1,0,1])for(let N=-14;N<=14;N++)s(D?Bn:un,M+N*.29,6.6+D*.92+.41*Math.sin(N*.55),F+.25,.38,.16,.12,.65*Math.cos(N*.55));else if(w===1){for(let D=0;D<36;D++){let N=D*Yo/36;s(gn,M+1.8*Math.cos(N),6.6+1.8*Math.sin(N),F+.24,.14,.36,.1,N)}r(Fi,M,6.6,F+.3,1.2,.2,1.2,0,Math.PI/2),s(un,M+1.34,6.65,F+.5,.16,3,.14,-.54)}else{for(let D=-5;D<=5;D++)s(D<0?gn:Fi,M,6.6+D*.34,F+.28,Math.sqrt(36-D*D)*.78,.25,.12);for(let D of[-1,1])for(let N=0;N<3;N++)s(Fi,M+D*(3+N*.6),6.6,F+.28,.21,3-N*.6,.1)}}A>23&&(r(ce,M,A+4,b,.22,7,.22),s(gn,M,A+7.5,b,.32,.49,.32))}}}lw(i,o,a);let g=-Math.PI*.66;function x(p,v,_,y,M,b,A,E=0,S=0){p(v,114+_*Math.cos(g)+E*Math.sin(g),y,88-_*Math.sin(g)+E*Math.cos(g),M,b,A,S,0,g)}for(let p=-2;p<=2;p++){let v=13-Math.abs(p)*2.15;x(n,ce,p*1.65,v/2-.6,1.64,v+1.2,1.25),x(s,Bn,p*1.65,v,1.62,.18,1.29),p&&x(s,Fi,p*1.65,v/2,.17,v-.8,1.31)}for(let p=-6;p<=6;p++)x(s,p<0?gn:Fi,0,10+p*.6,1.18*Math.sqrt(45-p*p),.46,.42,.88);for(let p=-10;p<=10;p++)for(let v of[0,1])x(s,v?un:Bn,p*.45,4.2+v*.88+.45*Math.sin(p*.55),.57,.23,.27,.94,.5*Math.cos(p*.55));for(let p=-96;p<=96;p+=16){d(101,p),f(100.25,p+7,-1);for(let v of Sn)n(5519190,v*100,.28,p,.55,.55,16),s(Bn,v*100,.6,p,.23,.085,16),n(5519190,p,.28,v*100,16,.55,.55),s(gn,p,.6,v*100,16,.085,.23)}n(16035203,109,-.8,0,16,1.12,201,-.051);let m=Di(i,new Ms(1,.68,10));for(let p=-88;p<97;p+=12){let v=106+e()*6;r(un,v,.85,p,.09,2.38,.09),m(p%24===8?Bn:gn,v,2.28,p,2,1,2);for(let _ of Sn)n(un,v+1,.06,p+_,2.4,.26,.78)}for(let p of[-88,-17,34,69]){let v=128+e()*16;n(un,v,.12,p,5.3,1.56,14),n(ce,v,.22,p,5.35,.34,14.08),n(un,v,1.5,p+1,4.4,1.28,8),n(1522778,v,2,p+1,4.49,.83,8.06),n(un,v,2.5,p+1,4.7,.25,8.7),r(ce,v,3.7,p,.13,3,.13),s(gn,v,5.2,p,.2,.23,.2);for(let _ of Sn)n(un,v+_*1.31,.14,p-8.25,2.75,1.51,3.79,0,0,-_*.44)}n(6699609,124,.15,-49,48,.7,11);for(let p=105;p<149;p+=5)r(ce,p,-.12,-45,.46,1.98,.46);for(let p of Sn)n(ce,129+p*4,9,-49,.6,19,.8,p*.46);for(let p=0;p<48;p++){let v=p*Yo/48,_=Math.cos(v),y=Math.sin(v);for(let M of[14.7,15.6])s(M>15?Bn:gn,129+M*_,17+M*y,-49,.21,2.1,.22,v);p%3===0&&(n(ce,129+7.5*_,17+7.5*y,-49,15,.17,.16,v),n(ce,129+15*_,16.4+15*y,-48.2,1.87,1.45,1.5),s(p%2?Fi:gn,129+15*_,16.5+15*y,-48.2,1.91,.71,1.54))}for(let p=0;p<68;p++){let v=p<35?-130-e()*32:e()*185-130,_=p<35?e()*250-125:135+e()*43,y=8+e()*50;n(4666984,v,y*.5,_,10,y,11),s(p%2?Bn:gn,v,y,_,10.1,.47,11.1)}n(),r(),s(),u(),m()}function Xm(i){let t=[],e=[];for(let[s,r,o,a]of i){let c=t.length/3,l=a-o;for(let[h,u]of[[-.87,0],[.87,0],[1,.31],[.99,.69],[.88,.94],[.64,1],[0,1.025],[-.64,1],[-.88,.94],[-.99,.69],[-1,.31]])t.push(h*r,o+l*u,s);for(let h=0;h<11;h++){let u=c+h,d=c+(h+1)%11;c&&e.push(u-11,d-11,u,d-11,d,u),h>0&&h<10&&(c||e.push(c,d,u),c===11*(i.length-1)&&e.push(c,u,d))}}let n=new he;return n.setAttribute("position",new Vt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}var hw=Xm([[-2.29,.94,.19,.58],[-2.13,1.11,.17,.72],[-1.48,1.16,.16,.85],[-.86,1.12,.16,.86],[0,1.075,.16,.82],[.96,1.14,.16,.91],[1.5,1.17,.16,.94],[2.09,1.14,.18,.91],[2.27,1.05,.23,.82]]),uw=Xm([[-1.32,.91,.74,.8],[-.48,.93,.76,1.31],[-.18,.92,.76,1.4],[.59,.92,.76,1.39],[1.52,.96,.81,.91]]),R2=new wr({color:1581636,specular:16430520,shininess:14}),dw=new Ae(.5,.5,1,18),fw=new Ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;void main(){
    float a=1.-smoothstep(.43,1.,length(pow(abs(q),vec2(1.6))));
    float tail=1.-smoothstep(.0,1.,length((vec2(abs(q.x),q.y)-vec2(.36,-.72))*vec2(3.,4.)));
    gl_FragColor=vec4(mix(vec3(.035,.02,.11),vec3(1.,.035,.14),tail),max(a*.86,.48*tail));
  }`}),pw=new hn(3.88,6.66);function Hm(i,t=!1){let e=new wr({color:i,specular:16768447,shininess:55});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 reflected=reflect(-normalize(vViewPosition),normal);
   float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
   float shine=smoothstep(.74,.985,cos(12.*reflected.x+3.*reflected.y));
   vec3 gleam=mix(vec3(.22,.58,.95),vec3(1.,.32,.16),smoothstep(-.4,.45,reflected.x));
   outgoingLight+=gleam*(.045+rim*.42+shine*.11)*${t?"1.0":"0.64"};
   #include <opaque_fragment>
 `)},e.customProgramCacheKey=()=>t?"tinted":"pearl",e}function Zo(i=!1,t=16718166,e=!1){let n=new Fe,s=e?new Fe:n,r=Di(s),o=e?Di(n):r,a=Di(s,ju,Wm),c=Di(n,dw),l=i?15068159:t;e&&(n.add(s),n.shell=s),s.add(new Qt(hw,Hm(l)),new Qt(uw,Hm(529451,!0)));let h=new Qt(pw,fw);if(h.rotation.x=-Math.PI/2,h.position.y=.028,n.add(h),r(l,0,1.39,.12,1.46,.07,.84),r(ce,0,.24,0,2.18,.21,4.55),r(ce,0,.616,2.264,1.97,.31,.075),r(ce,0,.39,-2.26,1.77,.2,.12),r(ce,0,.965,1.99,2.28,.065,.225),r(1578281,0,.43,2.29,.6,.185,.055),a(16767629,0,.43,2.325,.33,.087,.02),!i){a(16393540,0,.67,2.329,.4,.029,.014),a(16773055,0,.757,2.32,.15,.035,.022);for(let u of Sn){r(ce,u*.995,1.01,1.99,.066,.17,.34),a(16734304,u*.94,.954,2.114,.21,.021,.022);for(let d=0;d<4;d++)a(16728904,u*(.44+d*.13),.574,2.328,.082,.038,.02)}}for(let u=-3;u<=3;u++)r(ce,u*.153,.23,2.27,.036,.176,.26);for(let u=0;u<5;u++)r(ce,0,1.355-u*.082,.705+u*.153,1.4,.045,.09);for(let u of Sn){r(ce,u*.78,.9,1.97,.072,.19,.13),r(l,u*.853,1.12,-.768,.092,.083,1.06,0,-.535),r(l,u*.852,1.13,.99,.122,.107,1.12,0,.5),r(ce,u*1.092,.92,-.7,.325,.13,.193),r(l,u*1.125,.971,-.7,.268,.062,.203),r(ce,u*1.09,.216,0,.114,.13,2.05),r(ce,u*1.11,.54,.69,.054,.31,.41,0,.26),a(16720708,u*.57,.664,2.314,.78,.102,.027),a(16748661,u*.57,.683,2.331,.767,.031,.017),a(16720708,u*.91,.589,2.314,.091,.12,.028),a(un,u*.699,.622,-2.239,.596,.102,.049,0,0,u*.117),c(8750751,u*.79,.338,2.299,.192,.148,.192,0,Math.PI/2),c(ce,u*.79,.338,2.381,.139,.025,.139,0,Math.PI/2),i&&(r(ce,u*1.075,.596,-.08,.082,.373,1.34),a(u>0?1473279:16716066,u*.36,1.54,0,.7,.22,.37));for(let d of[-1.435,1.435]){c(1052704,u*1.061,.389,d,.782,.316,.782,Math.PI/2),c(12103364,u*1.22,.389,d,.552,.035,.552,Math.PI/2),c(ce,u*1.24,.389,d,.456,.018,.456,Math.PI/2);for(let f=0;f<5;f++){let g=f*Yo/5;o(14212846,u*1.253,.389+.113*Math.cos(g),d+.113*Math.sin(g),.02,.225,.045,0,g+.14)}c(l,u*1.263,.389,d,.117,.025,.117,Math.PI/2)}}return r(),a(),c(),e&&o(),n}var Ju=new _e,Ym=new $i(9,.18,6,56);function Un(i,t,e,n,s,r,o,a,c=Ju,l=1){let h=new Qt(c,new de({color:t,transparent:l<1,opacity:l,depthWrite:l===1}));return h.position.set(e,n,s),h.scale.set(r,o,a),i.add(h),h}function Zm(i){let t=new xo,e=new Qe(62,1,.12,650);qm(t);let n=Im(t.children.slice()),s=!1;Pm(t),Nm(t),Lm(t);let r=zm(t),o=Vm(t),a=Om(t),c=km(t),l=xm(t),h=vm(),u=Sm(t),d=wm(t),f=bm(),g=Em(t),x=Tm(t),m=-1,p=[];function v(k){return k!==m&&(m=k,p=Rm(k)),p}let _=[16718166,1242591,16756265,11301631].map(k=>Zo(!1,k,!0)),y=[_[0],Zo(!0),Zo(!0)];t.add(...y);let M=Zo(!1,4390911),b=new de({color:4259839,transparent:!0,opacity:.27,depthWrite:!1,blending:Ss});M.traverse(k=>{k.isMesh&&(k.material=b)}),t.add(M);let A=ei.map(k=>{let it=Un(t,k.color,k.x,.14,k.z,1,1,1,new $i(.85,.07,6,32));return it.rotation.x=Math.PI/2,it}),E=Array.from({length:6},()=>Un(t,5439482,0,1,0,1,1,1,new br(1.3))),S=y.slice(1).map(k=>[-1,1].map(it=>Un(k,it===1?5348095:16722252,it*.38,1.68,0,.65,.16,.28))),w=[-1,1].map(k=>Un(y[0],5308410,k*.77,.39,2.59,.23,.19,1,new Zn(1,8,6))),P=Un(y[0],6356198,0,.12,0,.32,.32,.6,Ym,.72);P.rotation.x=Math.PI/2;let z=Array.from({length:9},(k,it)=>{let _t=new Fe,Ut=it===8?12544255:it===7?5373913:16764740;return Un(_t,Ut,0,.17,0,1,1,1,Ym).rotation.x=Math.PI/2,Un(_t,Ut,0,6,0,1,1,1,new Ae(.9,2.3,12,16),.26),Un(_t,Ut,0,4,0,1.45,1.9,1.45,new br),t.add(_t),_t}),F=Array.from({length:8},()=>{let k=new Fe;t.add(k);let it=Un(k,14165058,0,.8,0,12.5,1,.36);for(let _t=-5;_t<=5;_t+=2)Un(k,16772553,_t,.8,0,.65,1,.41,Ju).rotation.z=-.48;for(let _t of[-5,5])Un(k,2299954,_t,.45,0,.32,.9,1.6);return{g:k,board:it}}),D=Array.from({length:44},()=>{let k=Un(t,16760161,0,0,0,.18,.18,.18,Ju,.9);return k.visible=!1,k}),N=0,U=0,Z=0,H=0,j=!1;function ht(k,it=!1){for(let _t=0;_t<(it?2:25);_t++){let Ut=D[N++%D.length];Ut.visible=!0,Ut.position.set(k.x+(Math.random()-.5)*(it?2:5),.35,k.z),Ut.material.color.setHex(it?13161444:_t%2?16761395:16725851),Ut.userData={t:0,smoke:it,dx:(Math.random()-.5)*(it?2:19),dz:(Math.random()-.5)*8,dy:it?1.8:Math.random()*9}}it||(Z=.21)}let gt=t.children.filter(k=>k.isLight).map(k=>[k,k.intensity]),ct=new Ri;ct.moveTo(-1,-.55);for(let[k,it]of[[0,.12],[1,-.55],[1,0],[0,.75],[-1,0]])ct.lineTo(k,it);let Ot=new ke(new Lo(ct).rotateX(-Math.PI/2),new de({color:16768852,side:tn,transparent:!0,opacity:.78}),12),ne=new $t;Ot.frustumCulled=!1,t.add(Ot);function Jt(k,it){let _t=k.walk||k,Ut=0,B=k.walk?3:6;Ot.material.color.setHex(k.hunt?.detour&&!k.hunt.cargo?13399551:k.back?16741551:k.delivery?.stage||k.targets.every(et=>et.done)?5439451:16768597);for(let et of it?.path||[]){let nt=et.x-_t.x,Q=et.z-_t.z,tt=Math.hypot(nt,Q);for(;B<tt&&Ut<12;)Ot.setMatrixAt(Ut++,ne.makeRotationY(-Math.atan2(nt,-Q)).setPosition(_t.x+B*nt/tt,.21,_t.z+B*Q/tt)),B+=k.walk?3:5;if(B-=tt,_t=et,Ut===12)break}Ot.count=Ut,Ot.instanceMatrix.needsUpdate=!0}let J=0,st=0;function At(k,it,_t,Ut,B,et,nt,Q={yaw:0,tilt:0}){Xu(y[0]).update(k,it,Ut);let tt=f.update(k,it,Ut);y[0].shell.rotation.set(tt.pitch,0,tt.roll),y[0].decal&&y[0].decal.quaternion.copy(y[0].shell.quaternion),Ut==="play"&&d.update(k,it);let xt=0;if(et&&!k.walk&&!B&&Ut==="play"&&k.physics)for(let{position:at}of k.physics.bodies){let I=at.x-k.x,T=at.z-k.z,G=Math.sin(k.a),X=-Math.cos(k.a),ot=I*G+T*X;ot>-3&&Math.abs(I*X-T*G)<2.8&&(xt=Math.max(xt,Math.min(1,(21-ot)/12)))}it&&(J+=(xt-J)*(1-Math.exp(-it*(xt>J?7:3)))),(!et||k.walk||B)&&(J=0),l(Ut==="home"?null:k.bay,k.tour?.result,_t);let lt=h.update(k,k.bay,it,{enabled:!!k.bay,dragging:Q.dragging||Math.abs(Q.yaw)>.03||Math.abs(Q.tilt)>.02});Jt(k,k.bay&&k.tour.result?null:nt);let vt=k.hunt?1:k.race?.i||0;t.userData.driver.value.set(k.x,k.z,Math.sin(k.a),-Math.cos(k.a)),t.userData.sky.value=vt,t.fog.color.setHex([16747662,4335733,16759958][vt]);for(let[at,I]of gt)at.intensity=I*(vt===1?at.isDirectionalLight?.24:.56:1);M.visible=!!k.ghost&&Math.hypot(k.x-k.ghost.x,k.z-k.ghost.z)>2.8,M.visible&&(M.position.set(k.ghost.x,0,k.ghost.z),M.rotation.y=-k.ghost.a),u(et&&Ut!=="home"?k.physics?.bodies||[]:[]),g(et&&Ut!=="home"?v(_t):[],_t,s?k.walk||k:null),x(et&&k.walk&&_t<k.talkEnd&&!k.shop?v(_t)[k.talker]:null,_t),r(_t),o(_t),a(k.walk||null,_t),c(k,_t);let Gt=Ut==="home";A.forEach((at,I)=>{at.visible=et&&!Gt&&!(k.stamps&1<<I),at.position.y=.48+.05*Math.sin(_t*4)}),E.forEach((at,I)=>{let T=k.chips?.[I];at.visible=!!T&&!T.done&&et&&!Gt,at.visible&&(at.position.set(T.x,1.6+Math.sin(_t*3)*.4,T.z),at.rotation.y=_t*2)}),y.forEach((at,I)=>{let T=I?k.police[I-1]:k;at.visible=!!T&&(!I||!et),at.visible&&(at.position.set(T.x,0,T.z),at.rotation.y=-T.a,I&&S[I-1].forEach((G,X)=>G.visible=(Math.floor(_t*8)+X)%2===0))}),w.forEach(at=>{at.visible=k.nitro,at.scale.z=.72+Math.random()*.52}),P.visible=k.inv>0,z.forEach((at,I)=>{let T=I===8?k.hunt?.safe&&!k.hunt.cargo?yi:null:I===7?k.exit:k.targets[I];at.visible=!!T&&!et&&!Gt&&(I===7?(!k.hunt||k.hunt.safe)&&k.targets.every(G=>G.done):!T.done&&(!k.race||!I||k.targets[I-1].done)),at.visible&&(at.position.set(T.x,0,T.z),at.rotation.y=_t,at.children[2].position.y=4+Math.sin(_t*3)*.55)}),F.forEach(({g:at,board:I},T)=>{let G=k.gates[T];at.visible=!!G&&!Gt&&!et,at.visible&&(at.position.set(G.x,G.warn>0?-.95:0,G.z),at.rotation.y=G.axis==="x"?0:Math.PI/2,I.material.color.setHex(G.warn>0?16758045:15868486))}),k.drifting&&it&&ht({x:k.x-1.8*Math.sin(k.a),z:k.z+1.8*Math.cos(k.a)},!0);for(let at of D)if(at.visible){let I=at.userData;I.t+=it,at.position.x+=I.dx*it,at.position.z+=I.dz*it,at.position.y+=I.dy*it,I.smoke||(I.dy-=19*it),at.rotation.x+=it*5,at.rotation.z+=it*3,at.scale.setScalar(I.smoke?.18+I.t*.9:.21),at.material.opacity=(I.smoke?.38:1)*(1-I.t/.72),at.visible=I.t<.72&&at.position.y>0}if(e.aspect=innerWidth/innerHeight,Gt){let at=e.aspect<.87;e.position.set(k.x-4.2,2.45,k.z+5.7),e.lookAt(k.x+(at?0:-2.35),at?-.9:1.22,k.z-.5),e.fov=at?63:52,U=k.a}else{let at=k.walk,I=!!at!==j;j=!!at,at&&(k=at),(I||!Q.fixed)&&(U+=Math.atan2(Math.sin(k.a-U),Math.cos(k.a-U))*(it&&!I?1-Math.exp(-12*it):1)),st=U+Q.yaw;let T=Math.sin(U+Q.yaw),G=-Math.cos(U+Q.yaw),X=(at?B?7:4.6:B?11:7.5)+(e.aspect<.85?1:0);X+=(1.4-X)*lt,X=_m(k,T,G,X,I?0:H,it),H=X,Z=Math.max(0,Z-it),e.position.set(k.x-T*X+(Math.random()-.5)*Z,Math.max(at?1.22:1.5,(at?B?5:3.55:B?7:3.95+J*2.25)+X*Q.tilt+lt*6),k.z-G*X);let ot=at?Math.min(1,X*.2):Math.min(5,Math.max(0,X-3));e.lookAt(k.x+T*ot,at?1.05:1.18,k.z+G*ot),e.fov+=((at?60:k.nitro?78:64)-e.fov)*(it?1-Math.exp(-7*it):1)}e.updateProjectionMatrix(),s&&n(e),i.render(t,e)}return{cameraYaw:()=>st,flow:o,draw:At,burst:ht,people:v,eco(k){s&&!k&&n(null),s=k},wrap(){for(let k of _)Dm(k).visible=!0},paint(k){let it=_[k]||_[0];it!==y[0]&&(t.remove(y[0]),y[0]=it,t.add(it),it.add(...w,P))},clear(){h.reset(),Xu(y[0]).reset(),d.clear(),f.reset(),D.forEach(k=>k.visible=!1),J=U=Z=H=0,j=!1}}}var $o=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Ds=[];for(let i=-90;i<=90;i+=60)for(let t=-90;t<=90;t+=60)Ds.push({x:i,z:t});var mw=Ds.map(i=>Ds.map((t,e)=>$o(i,t)===60?e:-1).filter(t=>t>=0));function $m(i){let t=i.targets.filter(a=>!a.done);i.race&&t.splice(1),t.length||t.push(i.exit);let e=Ds.map(a=>Math.min(Math.abs(i.x-a.x),Math.abs(i.z-a.z))<11&&Math.max(Math.abs(i.x-a.x),Math.abs(i.z-a.z))<=60?$o(i,a):1/0),n=Ds.map(()=>-1);for(let a=0;a<6;a++)for(let[c,l]of mw.entries())for(let h of l)e[c]+60<e[h]&&(e[h]=e[c]+60,n[h]=c);let s=1/0,r=-1;for(let a of t){let c=Ds.findIndex(l=>$o(a,l)<1);e[c]<s&&(r=c,s=e[c])}let o=[];for(;r>=0;)o.unshift(Ds[r]),r=n[r];return o.length||(o=[t[0]],s=$o(i,o[0])),{path:o,d:Math.ceil(s),next:o.length>1&&$o(i,o[0])<11?o[1]:o[0]}}function jm(i,t,e,n,s){i.save(),i.setTransform(2,0,0,2,210,210),i.fillStyle="#101429ed",i.fillRect(-105,-105,210,210),i.fillStyle="#494965";for(let a of[-90,-30,30,90])i.fillRect(a-9,-99,18,198),i.fillRect(-99,a-9,198,18);function r(a,c,l){i.fillStyle=c,i.beginPath(),i.arc(a.x,a.z,l,0,7),i.fill()}if(n&&e){let a=t.walk||t;i.strokeStyle=t.bay?"#79ffda":!t.back&&t.delivery?t.delivery.stage?"#70ffaf":"#ffcf42":"#ff74af",i.lineWidth=4,i.beginPath(),i.moveTo(a.x,a.z);for(let c of e.path)i.lineTo(c.x,c.z);i.stroke()}if(n){for(let a of ei)t.stamps&1<<a.id||(i.save(),i.strokeStyle="#"+a.color.toString(16),i.lineWidth=3,i.strokeRect(a.x-5,a.z-5,10,10),i.restore());t.bay&&r(t.bay,"#79ffda",8),t.delivery&&r(t.delivery,t.delivery.stage?"#70ffaf":"#ffcf42",8),t.walk&&r(t,"#ff74af",6);for(let a of t.chips)a.done||r(a,"#6bffed",6)}else{if(t.hunt){t.hunt.safe&&!t.hunt.cargo&&(r(yi,"#c056ff",9),r(yi,"#fff",3));for(let a of t.police){i.fillStyle=a.sees?"#ff304a70":"#ff996344",i.beginPath();for(let c=-32;c<=32;c++){let l=c*Math.PI/32,h=Math.sin(a.a+l),u=-Math.cos(a.a+l),d=0,f=Math.abs(l)<1.35?58+7*t.hunt.heat:19;for(let g=0;g<7;g++){let x=(d+f)/2,m=a.x+x*h,p=a.z+x*u;Math.max(Math.abs(m),Math.abs(p))<=99&&us(a,{x:m,z:p})?d=x:f=x}i.lineTo(a.x+h*d,a.z+u*d)}i.closePath(),i.fill()}!t.hunt.seen&&!t.hunt.safe&&(i.strokeStyle="#ff7569",i.lineWidth=3,i.beginPath(),i.arc(t.hunt.last.x,t.hunt.last.z,9,0,7),i.stroke())}if(!t.hunt||t.hunt.safe||t.hunt.heat<3){i.strokeStyle=t.hunt?.safe?t.hunt.detour&&!t.hunt.cargo?"#cf78ff":"#69ffdb":"#f8cb66",i.lineWidth=4,i.beginPath(),i.moveTo(t.x,t.z);for(let a of e.path)i.lineTo(a.x,a.z);if(i.stroke(),t.race){i.strokeStyle="#b4a6ff",i.lineWidth=2,i.setLineDash([4,4]),i.beginPath();for(let a of[...t.targets.filter(c=>!c.done),t.exit])i.lineTo(a.x,a.z);i.stroke(),i.setLineDash([]),t.ghost&&r(t.ghost,"#4fffff",6)}for(let a of t.gates)i.fillStyle=a.warn>0?"#fc9349":"#ff4258",a.axis==="x"?i.fillRect(a.x-9,a.z-2,18,4):i.fillRect(a.x-2,a.z-9,4,18);if(t.targets.every(a=>a.done))r(t.exit,"#69ffdb",9);else for(let a of t.targets)if(!a.done&&(r(a,"#ffcc44",8),r(a,"#40254e",3),t.race))break}t.police.forEach(a=>r(a,"#ff3057",6))}let o=t.walk||t;i.translate(o.x,o.z),Number.isFinite(s)&&(i.save(),i.rotate(s),i.beginPath(),i.moveTo(0,0),i.arc(0,0,27,-Math.PI/2-.48,-Math.PI/2+.48),i.closePath(),i.fillStyle="#80faff55",i.fill(),i.beginPath(),i.arc(0,0,27,-Math.PI/2-.48,-Math.PI/2+.48),i.lineWidth=2,i.strokeStyle="#98fffa",i.stroke(),i.restore()),i.rotate(o.a),i.fillStyle="#fff",i.strokeStyle="#131b2e",i.lineWidth=2,i.beginPath(),i.moveTo(0,-12),i.lineTo(9,10),i.lineTo(0,6),i.lineTo(-9,10),i.closePath(),i.fill(),i.stroke(),i.restore()}var Jm={pickup:[.105,480,1670,.24,.19],warning:[.064,1320,970,.09,.16],success:[.17,310,86,.48,.23],timeout:[.23,530,112,.28,.18]};function gw(i,t){let[e,n,s,r,o]=Jm[t],a=i.sampleRate,c=i.createBuffer(1,Math.ceil(a*e),a),l=c.getChannelData(0),h=0,u=517,d=0;for(let f=0;f<l.length;f++){let g=f/a,x=g/e;h+=2*Math.PI*n*Math.pow(s/n,x)/a,u=Math.imul(u,1664525)+1013904223>>>0,d=.45*d+.55*(u/2147483648-1);let m=v=>v<=0?0:Math.min(1,v/.003)*Math.exp(-v*26),p=t==="success"?Math.max(m(g),.82*m(g-.068)):Math.min(1,g/.004)*Math.exp(-2*x)*(t==="timeout"?.72+.28*Math.cos(g*230):1);l[f]=o*p*Math.min(1,(l.length-1-f)/(.012*a))*((1-r)*Math.sin(h)+r*d)}return c}function Km(i){let t=i?.context,e=new Map,n,s="",r=4,o=!1;return function(c,l){if(!Object.hasOwn(Jm,c))return!1;if(c==="warning"){let f=Math.ceil(l);if(o||!(f>=1&&f<r))return!1;r=f}else if(c==="pickup"){if(s==="pickup")return!1;r=4,o=!1}else{if(o&&!(s==="timeout"&&c==="success"))return!1;o=!0}if(s=c,t?.state!=="running")return!1;e.has(c)||e.set(c,gw(t,c));let h=t.createBufferSource(),u=t.createGain(),d=t.currentTime;return h.buffer=e.get(c),h.connect(u),u.connect(i),n&&(n.gain.gain.setValueAtTime(1,d),n.gain.gain.linearRampToValueAtTime(0,d+.004),n.src.stop(d+.004)),h.onended=()=>{h.disconnect(),u.disconnect(),n?.src===h&&(n=null)},n={src:h,gain:u},h.start(d),!0}}var Ee,Bs,Dl,Qu,td,Ul,Qm,ed,Bl;function Bi(i){try{let t=function(n,s){let r=n==="noise"?Ee.createBufferSource():Ee.createOscillator(),o=Ee.createGain();n==="noise"?(r.buffer=Bl,r.loop=!0):(r.type=n,r.frequency.value=s);let a=Ee.createBiquadFilter();return a.type="lowpass",a.frequency.value=n==="noise"?1400:550,r.connect(a),a.connect(o),o.gain.value=0,o.connect(Bs),r.start(),{a:r,g:o.gain,l:a}};if(!i){Ee&&Ee.suspend().catch(()=>{});return}if(Ee){Ee.resume().catch(()=>{});return}Ee=new AudioContext,Bs=Ee.createGain(),Bs.gain.value=.48,Bs.connect(Ee.destination),Bl=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let e=Bl.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;Dl=t("sawtooth",50),Qu=t("triangle",48),td=t("sine",900),Ul=t("sine",500),Ul.l.frequency.value=1500,Qm=t("noise"),ed=t("noise"),ed.l.frequency.value=340}catch{Ee=null}}function t0(i,t,e){if(!Ee||Ee.state!=="running")return;let n=Ee.currentTime,s=Math.abs(i.v),r=42+s%10*4+s*1.5;function o(a,c){a.setTargetAtTime(c,n,.065)}o(Dl.a.frequency,r),o(Qu.a.frequency,r*.51),o(Dl.g,e.up?.115:.044),o(Qu.g,.18),o(Dl.l.frequency,135+s*9),o(ed.g,i.nitro?.75:s*.005),o(Qm.g,i.drifting?.32:e.down&&i.v>2?.14:0),o(td.g,i.drifting?.038:0),o(td.a.frequency,870+Math.sin(n*44)*90),o(Ul.g,Math.max(0,1-t/50)*.09),o(Ul.a.frequency,650+Math.sin(6*n)*242)}function Tn(i=!1,t=1){if(!Ee||Ee.state!=="running")return;let e=i?Ee.createBufferSource():Ee.createOscillator(),n=Ee.createGain(),s=Ee.currentTime;i?e.buffer=Bl:(e.frequency.value=410,e.frequency.exponentialRampToValueAtTime(1240,s+.12)),e.connect(n),n.connect(Bs),n.gain.value=i?.47*t:.19,n.gain.exponentialRampToValueAtTime(.001,s+.24),e.start(),e.stop(s+.25)}var Ku;function nd(i,t){Bs&&((i==="pickup"||!Ku)&&(Ku=Km(Bs)),Ku(i,t))}function e0(i,t,e){if(!t)return 0;let n=Math.max(-.075,Math.min(.075,i-t)),s=t+n*Math.exp(-Math.max(0,e)/.055);return Math.abs(s-t)<1e-6?t:s}function n0(i){let t=null,e=0;function n(){return t=null,e=0,i(null),e}function s(o){return o==null?n():(t=o,e=e0(e,o.turn,0),i({...o,turn:e}),e)}function r(o){return t&&e!==t.turn&&(e=e0(e,t.turn,o),i({...t,turn:e})),e}return{input:s,tick:r,release:n}}function i0(){let i=0,t=!1,e=!1;function n(r,o,a){if(i=r&&o?.power||0,t=!1,!i)e=!1;else for(let c of a.values())c==="down"&&(t=!0)}function s(r,o,a,c){if(!i||o.walk||(i<0&&o.v>0&&(e=!0),!e&&!t))return r(o,a,c);let l=r(o,{...a,up:!1,down:o.v!==0,brake:!0},c);return t&&o.v===0&&(e=!0),l}return{sync:n,drive:s,get locked(){return e}}}var Ko=location.hash==="#park",Ur=0,ee=i=>document.getElementById(i),Xt=(i,t)=>ee(i).textContent=t,Le=(i,t)=>ee(i).hidden=!t,Us,ze;try{Us=new Rl({antialias:!0,powerPreference:"high-performance"}),document.body.prepend(Us.domElement),ze=Zm(Us)}catch(i){throw Xt("desc","\u7121\u6CD5\u958B\u555F 3D \u5834\u666F\uFF0C\u8ACB\u4F7F\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002"),i}var xw=ee("map").getContext("2d"),o0=[...ee("levels").children],vw=["\u6D77\u5CB8\u7A81\u570D","\u8857\u5340\u7A7F\u68AD","\u5168\u9762\u5C01\u9396","\u81EA\u7531\u99D5\u99DB","\u5E7D\u9748\u7AF6\u901F","\u591C\u9003"],$e=(i,t)=>{try{return JSON.parse(localStorage.getItem("bay2-"+i))??t}catch{return t}};function dn(i,t){try{localStorage.setItem("bay2-"+i,JSON.stringify(t))}catch{}}var a0=["\u8594\u8587\u7D05","\u8584\u8377\u7DA0","\u7425\u73C0\u91D1","\u661F\u96F2\u7D2B"],os=$e("paint",0),Ol=$e("chips",0)|0;function Qo(){return Ol.toString(2).split("1").length-1}function sd(){ze.paint(os),Xt("paint",a0[os]+" \u21BB")}ee("paint").onclick=()=>{os=(os+1)%(1+Math.floor(Qo()/2)),dn("paint",os),sd(),Qo()<2&&Xt("best","\u81EA\u7531\u99D5\u99DB\u6536\u96C6 2 \u679A\u6676\u7247\uFF0C\u89E3\u9396\u8584\u8377\u7DA0\u3002"),ze.draw(L,0,jt,De,rs,oe)};var Qn=$e("audio",!0),rs=$e("wide",!1),Dr=$e("low",!1),Lr=1,jo=[],An=0,L,rn={},De="home",id=0,jt=0,Ve="",Pe=0,zs=0,oe=!1,Vl=0,zl=0,Jo=0,Nr,ns=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ss=()=>L.targets.filter(i=>i.done).length;function rd(){ze.eco(Dr),Lr=Dr?.8:Math.min(devicePixelRatio,1.5,Math.sqrt(19e5/(innerWidth*innerHeight))),Us.setPixelRatio(Lr),Us.setSize(innerWidth,innerHeight),ze.draw(L,0,jt,De,rs,oe)}function Gl(){Xt("sound","\u97F3\u6548\uFF1A"+(Qn?"\u958B":"\u95DC")),Xt("view",rs?"\u9AD8\u8996\u89D2":"\u8FFD\u8ECA\u93E1\u982D"),Xt("quality",Dr?"\u7701\u96FB\u756B\u8CEA":"\u81EA\u52D5\u756B\u8CEA")}ee("sound").onclick=()=>{Qn=!Qn,dn("audio",Qn),Gl(),Qn?(Bi(!0),Tn(),setTimeout(()=>{De!=="play"&&Bi(!1)},300)):Bi(!1)};ee("quality").onclick=()=>{Dr=!Dr,dn("low",Dr),Gl(),rd()};ee("view").onclick=()=>{rs=!rs,dn("wide",rs),Gl(),ze.draw(L,0,jt,De,rs,oe)};var Os=$e("assist",!1)===!0;function c0(){Xt("assist","\u6B65\u884C\u8F14\u52A9\uFF1A"+(Os?"\u958B":"\u95DC")),ee("assist").setAttribute("aria-pressed",Os)}ee("assist").onclick=()=>{Os=!Os,dn("assist",Os),c0()};var En=$e("stick",!0),is=null;function l0(){document.body.classList.toggle("analog",En),Xt("layout",En?"\u6416\u687F \u21BB":"\u6309\u9375 \u21BB")}l0();ee("layout").onclick=()=>{En=!En,dn("stick",En),l0(),zr(De)};var od=i0(),h0=n0(i=>{is=i,ta()}),yw=of(ee("zone"),ee("pad"),ee("knob"),h0.input),kl=new Map,Br=new Map;function ta(){rn={};for(let i of[...kl.values(),...Br.values()])rn[i]=!0;is&&En?(rn.turn=is.turn,rn.power=Math.abs(is.power),rn.down&&!L.walk?(rn.brake=!0,rn.power=1):is.power>0?rn.up=!0:is.power<0&&(rn.down=!0)):En&&!L.walk&&Br.size&&rn.down&&(rn.brake=!0),od.sync(En&&!L.walk,is,Br),document.querySelectorAll("#controls button").forEach(i=>i.classList.toggle("held",!!rn[i.id]))}var ad=Ad(Us.domElement,()=>De==="play");function Hl(){ad.reset(),yw(),kl.clear(),Br.clear(),ta()}function u0(){jo=[],L=uf(An%3),oe=An===3,An===5&&ef(L),An===4&&tf(L,Ur,$e("ghost1-"+Ur,null)),Nr=L.time,L.chips=[[90,0],[0,-90],[-30,-30],[-90,0],[0,30],[30,90]].map(([i,t],e)=>({x:i,z:t,done:!!(Ol&1<<e)})),oe&&(L.physics=$d(),L.stamps=$e("stamps",0)&7,wh(L),L.gates=[],L.police=[],L.targets=[{x:9e3,z:9e3,done:!1}]),oe&&Ko&&(vd(L),L.delivery=null,L.bay=sa[0]),jt=Vl=Pe=zs=zl=Jo=0,ze.clear(),Hl(),ee("flash").style.opacity=0}function zr(i){De=i,Hl(),i==="win"&&L.hunt?.result==="paid"&&Qn?setTimeout(()=>{De==="win"&&Bi(!1)},200):Bi(!1),Le("menu",!0),Le("hud",!1),Le("controls",!1);let t=De==="home",e=De==="pause",n=De==="win";Le("again",e&&oe&&L.job?.finished),Le("levels",t),Le("home",!t),Le("restart",e||n&&An<2);let s=$e("best"+An,null),r=!1;if(n&&!L.tour&&!L.race&&L.hunt?.result!=="paid"){let o=+(Nr-L.time).toFixed(2);(!s||o<s)&&(s=o,dn("best"+An,s),r=!0)}if(Xt("title",t?"\u843D\u65E5\u8FFD\u7DDD":e?"\u5DF2\u66AB\u505C":n?"\u6210\u529F\u64A4\u96E2":L.hp?"\u6642\u9593\u5230":"\u88AB\u6514\u622A\u4E86"),Xt("brief",vw[An]+"\u3000"+(oe?"\u7121\u9650\u6642":Nr+" \u79D2")),Xt("desc",t?oe?"\u5728\u91D1\u8272\u5FEB\u905E\u6AC3\u65C1\u505C\u8ECA\uFF0C\u6309 E \u6216\u300C\u4E0B\u8ECA\u300D\u6B65\u884C\u53D6\u4EF6\uFF0C\u518D\u9001\u5230\u7DA0\u8272\u6AC3\u3002\u65B9\u6846\u8655\u4E0B\u8ECA\u96C6\u7AE0\uFF0C\u96C6\u6EFF\u4E09\u679A\u89E3\u9396\u5F69\u7E6A\u3002":"\u7A7F\u904E "+L.targets.length+" \u9053\u91D1\u74B0\uFF0C\u518D\u56DE\u7DA0\u74B0\u64A4\u96E2\u3002\u907F\u958B\u8B66\u8ECA\uFF0C\u649E\u8DEF\u969C\u6263 4 \u79D2\uFF0C\u958B\u6C2E\u6C23\u53EF\u76F4\u63A5\u649E\u7834\u3002":oe?(L.walk?"\u6B65\u884C\u66AB\u505C\u3000\xB7\u3000":"")+d0()+"\u3000\uFF0F\u3000\u5DF2\u884C\u99DB "+Math.floor(Vl)+" \u516C\u5C3A":"\u91D1\u74B0 "+ss()+" / "+L.targets.length+"\u3000\u5269\u9918\u8ECA\u6CC1 "+L.hp+" / 3\u3000\u8A08\u6642 "+(Nr-L.time).toFixed(2)+" \u79D2"),Xt("best",oe?"\u6676\u7247 "+Qo()+" / 6\u3000\u5E97\u7AE0 "+oa(L.stamps)+"/3\u3000\u6700\u4F73 "+$e("dispatchBest",0)+" \u5206":(r?"\u5237\u65B0\u7D00\u9304\uFF01\u3000":"")+(s?"\u500B\u4EBA\u6700\u4F73\uFF08\u542B\u7F70\u6642\uFF09 "+s.toFixed(2)+" \u79D2":"\u5C1A\u7121\u7D00\u9304\u3000\uFF0F\u3000\u4F9D\u91D1\u8272\u5C0E\u822A\u7DDA\u524D\u9032")),Xt("start",t?"\u767C\u52D5\u5F15\u64CE\u3000\u2192":e?L.walk?"\u7E7C\u7E8C\u6B65\u884C":"\u7E7C\u7E8C\u99D5\u99DB":n&&An<2?"\u4E0B\u4E00\u95DC\u3000\u2192":"\u518D\u8DD1\u4E00\u8D9F"),Xt("tips",e&&L.walk?Fr()?"\u6309\u4F4F\u524D\u9032\u8207\u8DD1\u6B65\u53EF\u52A0\u901F\uFF1B\u9760\u8FD1\u539F\u8ECA\u518D\u6309\u4E0A\u8ECA\u3002":"WASD \u6216\u65B9\u5411\u9375\u6B65\u884C\u3000\u7A7A\u767D\u9375\u8DD1\u6B65\u3000E \u4E0A\u8ECA\u3000Esc \u66AB\u505C":Fr()?"\u6309\u4F4F\u6CB9\u9580\uFF0C\u5DE6\u53F3\u8F49\u5411\u3002\u9577\u6309\u715E\u8ECA\u5012\u8ECA\u3002":"WASD \u6216\u65B9\u5411\u9375\u99D5\u99DB\u3000\u7A7A\u767D\u9375\u6C2E\u6C23\u3000Shift \u7529\u5C3E\u3000Esc \u66AB\u505C"),Le("course",t&&!!L.race),L.race){let{name:o,gold:a,t:c,old:l,samples:h,splits:u}=L.race,d=l?.t;n&&(!d||c<d)&&(dn("ghost1-"+Ur,{t:c,samples:h,splits:u}),$e("ghost1-"+Ur,null)?.t===c&&(d=c,r=!0)),Xt("course",o+"\u3000\u63DB\u8CFD\u9053 \u21BB"),Xt("brief",t?"\u5E7D\u9748\u7AF6\u901F\u3000\xB7\u3000\u91D1\u724C "+a+" \u79D2":o+"\u3000"+c.toFixed(2)+" \u79D2"),Xt("desc",t?"\u4F9D\u5E8F\u7A7F\u904E\u91D1\u74B0\uFF0C\u56DE\u7DA0\u74B0\u5B8C\u8CFD\u3002\u7B2C\u4E8C\u8D9F\u6311\u6230\u81EA\u5DF1\u7684\u85CD\u8272\u5E7D\u9748\u8ECA\u3002":n?(r?"\u5237\u65B0\u7D00\u9304\uFF01 ":"")+(l?"\u6BD4\u4E0A\u6B21\u6700\u4F73"+(l.t>=c?"\u5FEB ":"\u6162 ")+Math.abs(l.t-c).toFixed(2)+" \u79D2":"\u9996\u5708\u5B8C\u6210"):"\u91D1\u74B0 "+ss()+" / "+L.targets.length),n&&Xt("title",c<=a?"\u91D1\u724C\u5B8C\u8CFD":c<=a*1.3?"\u9280\u724C\u5B8C\u8CFD":"\u9285\u724C\u5B8C\u8CFD"),Xt("best",(d?"\u6700\u4F73 "+d.toFixed(2)+" \u79D2":"\u5C1A\u7121\u7D00\u9304")+"\u3000\uFF0F\u3000"+(t?"\u9650\u6642 150 \u79D2":"\u91D1\u724C "+a+" \u79D2"))}if(L.hunt){let o=L.hunt.result==="paid",a=$e("cacheBest",null);n&&o&&(Xt("brief",Qd(8-L.hunt.left)+"\u3000\u91D1\u724C \u2264 4 \u79D2 \xB7 \u9280\u724C \u2264 6 \u79D2"),a=Math.min(a||1/0,+(8-L.hunt.left).toFixed(2)),dn("cacheBest",a)),Xt("best","\u76F4\u9054 "+(s?s+" \u79D2":"\u2014")+"\u3000\u5BC6\u4EF6\u6700\u5FEB "+(a?a+" \u79D2":"\u2014")),Xt("title",t?"\u7063\u57CE\u591C\u9003":n?o?"\u5BC6\u4EF6\u9001\u9054":"\u6210\u529F\u812B\u8EAB":e?"\u5DF2\u66AB\u505C":L.hp?"\u6642\u9593\u5230":"\u88AB\u6514\u622A\u4E86"),Xt("desc",t?"\u7A7F\u904E\u5169\u500B\u91D1\u74B0\uFF0C\u907F\u958B\u7D05\u8272\u8996\u91CE 6 \u79D2\u3002\u9032\u7DA0\u74B0\u64A4\u96E2\uFF0C\u6216\u5148\u62FF\u7D2B\u74B0\u5BC6\u4EF6\uFF0C8 \u79D2\u5167\u9001\u56DE\u7DA0\u74B0\u3002":n?"\u5168\u7A0B "+(Nr-L.time).toFixed(2)+" \u79D2\u3000\u8ECA\u6CC1 "+L.hp+(o?"\uFF5C\u672C\u8D9F\u5BC6\u4EF6 "+(8-L.hunt.left).toFixed(2)+" \u79D2":L.hunt.result==="expired"?"\uFF5C\u5BC6\u4EF6\u903E\u6642":""):gh(L.hunt))}if(Le("assist",oe&&(t||e)),c0(),Le("layout",t||e),Fr()&&En&&Xt("tips",L.walk?"\u63A8\u4E0A\u5F80\u756B\u9762\u524D\u65B9\u8D70\uFF0C\u63A8\u5230\u5E95\u8DD1\u6B65":"\u4E0B\u62C9\u715E\u505C\uFF0C\u56DE\u4E2D\u518D\u4E0B\u62C9\u5012\u8ECA"),(t||e)&&(ee("tips").textContent+=Fr()?"\uFF5C\u62D6\u66F3\u7A7A\u767D\u8655\u74B0\u8996\uFF0C\u96D9\u9EDE\u56DE\u6B63":"\uFF5C\u6ED1\u9F20\u62D6\u66F3\u74B0\u8996\uFF0CC \u56DE\u6B63"),Le("tour",oe&&t),Xt("tour",Ko?"\u5207\u56DE\u5FEB\u905E":"\u505C\u8ECA\u6311\u6230"),L.tour){let o=L.tour;Xt("brief","\u505C\u8ECA\u6311\u6230\u3000"+(n?"\u5B8C\u6210":o.i+1+"/3")),Xt("desc",n?"\u4E09\u683C\u5F97\u5206\uFF1A"+o.points.join(" \uFF0B ")+" \uFF1D "+o.total+" \u5206":"\u6CBF\u7DDA\u9032\u5165\u8ECA\u683C\uFF0C\u8ECA\u982D\u5C0D\u6E96\u7BAD\u982D\uFF0C\u505C\u7A69\u4E00\u79D2\u3002\u8D8A\u9760\u8FD1\u4E2D\u5FC3\u5206\u6578\u8D8A\u9AD8\u3002"),Xt("best","\u500B\u4EBA\u6700\u4F73 "+$e("tourBest",0)+" / 300"),n&&Xt("title",o.total>=270?"\u91D1\u724C\u8ECA\u624B":"\u4E09\u683C\u5B8C\u6210")}ee("start").disabled=!1}function ea(i){An=i,o0.forEach((t,e)=>t.classList.toggle("sel",[0,1,2,4,5,3][e]===i)),u0(),zr("home"),rd()}o0.forEach((i,t)=>i.onclick=()=>ea([0,1,2,4,5,3][t]));ee("home").onclick=()=>ea(An);ee("tour").onclick=()=>{Ko=!Ko,ea(3)};ee("course").onclick=()=>{Ur=(Ur+1)%fh.length,ea(4)};function cd(i=!1){i||u0(),De="play",id=performance.now(),Le("menu",!1),Le("hud",!0),Le("controls",!0),Le("nav",!oe),Bi(Qn&&!L.walk),f0(0)}ee("start").onclick=()=>{De==="win"&&An<2&&An++,cd(De==="pause")};ee("again").onclick=()=>{oe&&L.job?.finished&&De==="pause"&&(wh(L),Ve="\u65B0\u4E00\u8F2A\u5FEB\u905E",Pe=jt+1.5,cd(!0))};ee("restart").onclick=()=>cd();ee("pause").onclick=()=>zr("pause");onblur=()=>{De==="play"&&zr("pause")};document.onvisibilitychange=()=>{document.hidden&&onblur()};var Fr=()=>matchMedia("(pointer:coarse)").matches;function d0(){return L.back?"\u8DDF\u7C89\u7D05\u7DDA\u56DE\u8ECA\uFF0C\u9760\u8FD1\u5F8C\u6309\u4E0A\u8ECA":L.delivery?L.walk?L.delivery.stage?"\u6B65\u884C\u9760\u8FD1\u7DA0\u8272\u6AC3\u9001\u9054":"\u6B65\u884C\u9760\u8FD1\u91D1\u8272\u6AC3\u53D6\u4EF6":L.delivery.stage?"\u5230\u7DA0\u8272\u6AC3\u65C1\uFF0C\u4E0B\u8ECA\u9001\u9054":"\u5230\u91D1\u8272\u6AC3\u65C1\uFF0C\u4E0B\u8ECA\u53D6\u4EF6":"\u4E09\u55AE\u5B8C\u6210\uFF0C\u53EF\u6309\u300C\u518D\u63A5\u55AE\u300D"}ee("nav").onclick=()=>{De==="play"&&L.hunt?.safe&&!L.hunt.cargo&&(L.hunt.detour=!L.hunt.detour,Ve=L.hunt.detour?"\u7D2B\u7DDA\u53D6\u5BC6\u4EF6":"\u7DA0\u7DDA\u76F4\u63A5\u64A4\u96E2",Pe=jt+1.3),De==="play"&&oe&&L.walk&&L.delivery&&(L.back=!L.back,Ve=L.back?"\u5C0E\u822A\u56DE\u8ECA\uFF5C\u518D\u9EDE\u5207\u56DE\u4EFB\u52D9":"\u5DF2\u5207\u56DE\u4EFB\u52D9\u5C0E\u822A",Pe=jt+2)};function ld(){if(!oe||L.tour||De!=="play")return;let i=!!L.walk;Ve=Sd(L),Pe=jt+1.5,i!==!!L.walk&&(Hl(),L.back=!1,L.walk?(L.nitro=L.drifting=!1,Bi(!1)):Bi(Qn))}ee("enter").onpointerup=i=>{if(i.pointerType==="touch"){let t=i.currentTarget.getBoundingClientRect();i.clientX>=t.left&&i.clientX<=t.right&&i.clientY>=t.top&&i.clientY<=t.bottom&&ld()}};ee("enter").onclick=i=>{i.pointerType!=="touch"&&ld()};onkeydown=onkeyup=i=>{if(De!=="play")return;i.code==="KeyC"&&ad.reset(),i.code==="KeyQ"&&!i.repeat&&i.type==="keydown"&&L.hunt&&ee("nav").click(),i.code==="KeyE"&&!i.repeat&&i.type==="keydown"&&ld();let t={ArrowUp:"up",KeyW:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"boost",ShiftLeft:"drift",ShiftRight:"drift"}[i.code];t&&(i.preventDefault(),i.type==="keyup"?kl.delete(i.code):i.repeat||kl.set(i.code,t),ta()),i.code==="Escape"&&i.type==="keydown"&&zr("pause")};for(let i of document.querySelectorAll("#controls button"))i.onpointerdown=t=>{i.setPointerCapture(t.pointerId),Br.set(t.pointerId,i.id),ta()},i.onlostpointercapture=i.onpointercancel=i.onpointerup=t=>{Br.delete(t.pointerId)&&ta()};oncontextmenu=i=>i.preventDefault();function f0(i){let t=L.hunt?.safe&&!L.hunt.cargo,e=t&&L.hunt.detour,n=ss(),s=oe?lf(L.bay?{...L,delivery:L.bay}:L.back?{...L,delivery:null}:L):$m(e?{...L,exit:yi}:L),r=n===L.targets.length,o=L.hunt&&r&&!L.hunt.safe;if(L.hunt&&Le("nav",!o),ze.draw(L,i,jt,De,rs,oe,o?null:s,{...ad.update(i,L.walk&&En?0:(L.walk||L).v),fixed:!!(L.walk&&En&&Fr())}),jm(xw,L,s,oe,ze.cameraYaw()),oe||ee("nav").classList.toggle("switchable",!!t),Le("enter",oe&&!L.tour),oe){let u=L.walk?ns(L.walk,L):0,d=L.walk?u<=4.5?"\u8ECA\u8F1B\u5C31\u5728\u65C1\u908A":"\u8ACB\u9760\u8FD1\u8ECA\u8F1B":Math.abs(L.v)>1.5?"\u5148\u505C\u8ECA":"\u53EF\u4E0B\u8ECA";Xt("enter",L.walk?"\u4E0A\u8ECA":"\u4E0B\u8ECA"),ee("enter").dataset.help=d,ee("enter").setAttribute("aria-description",d),ee("enter").setAttribute("aria-keyshortcuts","E")}if(ee("dash").toggleAttribute("data-walk",!!L.walk),Le("tank",!L.walk),Le("gauge",!L.walk),Le("pace",!!L.walk),L.walk&&Xt("pace",Math.abs(L.walk.v)<.05?"\u7AD9\u5B9A":Math.abs(L.walk.v)>3.6?"\u8DD1\u6B65":"\u6B65\u884C"),Xt("motion",L.walk?"\u96E2\u8ECA "+Math.ceil(ns(L.walk,L))+"m":"NITRO"),Xt("up",L.walk?"\u524D\u9032":"\u6CB9\u9580"),Xt("down",L.walk?"\u5F8C\u9000":"\u715E\u8ECA"),Xt("boost",L.walk?"\u8DD1\u6B65":"\u6C2E\u6C23"),Le("down",!L.walk||!En),Le("drift",!L.walk),oe){let u=L.walk||L,d=L.bay||(L.back?L:L.delivery||L.walk&&L);if(ee("nav").classList.toggle("switchable",!!(L.walk&&L.delivery)),Le("nav",!!d),d){let f=s?.next||d;Xt("dist",(L.bay?"\u505C\u8ECA":d!==L?d.stage?"\u9001\u9054":"\u53D6\u4EF6":"\u56DE\u8ECA")+" "+(s?.d??Math.ceil(ns(u,d)))+" m"),ee("arrow").style.transform="rotate("+(Math.atan2(f.x-u.x,u.z-f.z)-ze.cameraYaw())+"rad)",ee("nav").style.color=d===L?"#ff99bf":d.stage?"#6bffed":"#ffcb51"}}Xt("speed",Math.round(Math.abs((L.walk||L).v)*3.6)),ee("fuel").style.transform="scaleX("+L.boost+")",Xt("hp",L.race?L.race.t.toFixed(2)+"s":oe?L.job.score+"\u5206":"\u2665".repeat(L.hp)),Xt("time",oe?Math.floor(Vl)+" m":Math.ceil(L.time)+" s"),Xt("goal",L.hunt?gh(L.hunt):L.tour?"\u505C\u8ECA\u6311\u6230":oe?pf(L,jt):r?"\u7DA0\u74B0\u64A4\u96E2":"\u91D1\u74B0 "+n+" / "+L.targets.length),oe||(Xt("dist",s.d+" m"),ee("arrow").style.transform="rotate("+(Math.atan2(s.next.x-L.x,L.z-s.next.z)-ze.cameraYaw())+"rad)",ee("nav").style.color=e?"#e1a1ff":r?"#72ffda":"#ffcc66"),zs=Math.max(0,zs-i*2),ee("flash").style.opacity=zs;let a=Math.min(...L.police.map(u=>ns(u,L))),c=L.gates.find(u=>ns(u,L)<34&&(u.x-L.x)*Math.sin(L.a)-(u.z-L.z)*Math.cos(L.a)>0),l=oe&&ei.find(u=>!(L.stamps&1<<u.id)&&ns(L.walk||L,u)<8);l&&L.walk&&!L.delivery?.stage&&Xt("goal","\u8857\u5340\u63A2\u7D22 \xB7 \u5E97\u7AE0 "+oa(L.stamps)+"/3");let h=l&&l.name+(L.walk?L.shop?"\uFF5C\u96C6\u7AE0 "+Math.floor(L.stand/.7*100)+"%":"\uFF5C\u8D70\u5165\u5149\u5708\u7AD9\u5B9A":"\uFF5C\u4E0B\u8ECA\u96C6\u7AE0");if(Xt("toast",od.locked&&L.v===0?"\u715E\u505C\uFF5C\u6416\u687F\u56DE\u4E2D\u518D\u64CD\u4F5C":L.shop&&h?h:o&&L.hunt.seen&&L.hunt.hide>0?"\u5FEB\u8EB2\u958B\uFF01\u5012\u6578\u66AB\u505C":o&&L.hunt.resetFlash>0?"\u88AB\u767C\u73FE\uFF01\u91CD\u65B0\u8EB2\u85CF 6 \u79D2":jt<Pe?Ve:h||(o&&L.hunt.evaded>0?"\u907F\u958B\u8996\u7DDA\uFF01\u5012\u6578\u7E7C\u7E8C":o?L.hunt.seen?"\u8F49\u5F4E\uFF0C\u8B93\u5927\u6A13\u64CB\u4F4F\u8996\u7DDA":"\u4FDD\u6301\u96B1\u853D\uFF01":c?"\u8DEF\u969C\uFF01\u6CB9\u9580\uFF0B\u6C2E\u6C23\u7A81\u7834":L.inv?"\u8B77\u76FE "+L.inv.toFixed(1)+" s":L.drifting?"\u7529\u5C3E":L.nitro?"N I T R O":a<14?"\u8FFD\u5175\u903C\u8FD1\uFF01":oe&&L.delivery?d0():oe&&L.job.finished&&jt<Pe+6?"\u66AB\u505C\u53EF\u518D\u63A5\u55AE":"")),L.tour){let u=L.tour,d=u.result;Xt("hp",u.total+" \u5206"),Xt("goal","\u505C\u8ECA "+(u.i+1)+"/3 \xB7 "+(u.i===1?"\u671D\u897F":"\u671D\u5317")),Xt("toast",u.wait||u.finished?"\u505C\u59A5 \uFF0B"+u.points.at(-1)+" \u5206":gd(L,L.bay,d)),ee("nav").style.color="#79ffda"}t0(L,a,rn)}function s0(){if(L.walk)return;ze.flow(jt).forEach((t,e)=>{let n=ns(t,L);if(n<3.35){let s=Math.atan2(L.z-t.z,L.x-t.x);for(let r=0;r<24;r++){let o=s+(r%2?1:-1)*Math.ceil(r/2)*Math.PI/12,a=t.x+3.5*Math.cos(o),c=t.z+3.5*Math.sin(o);if(Math.max(Math.abs(a),Math.abs(c))<=98&&[a,c].some(l=>Math.abs(l-60*Math.round(l/60))>=22)){L.x=a,L.z=c;break}}jo[e]>jt||(oe&&ff(L),L.v*=.59,Ve="\u64E6\u649E\u6E1B\u901F",Pe=jt+.7,Tn(!0),ze.burst(L)),jo[e]=jt+1.2}else n<5.2&&Math.abs(L.v)>18&&!(jo[e]>jt)&&(jo[e]=jt+3,L.boost=Math.min(1,L.boost+.18),Ve="\u64E6\u8EAB\u800C\u904E\u3000\u6C2E\u6C23 +18%",Pe=jt+.8)})}function r0(i){h0.tick(i);let t=L.hp,e=L.gates.length,n=ss(),s=L.x,r=L.z;if(L.walk){Td(L,En?is:null,ze.cameraYaw(),i,rn.boost,Os)||ca(L,aa(L,rn,Os),i),jt+=i,L.physics?.step(L,i),xf(L,ze.flow(jt),i);let a=mf(L,jt),c=!a&&Md(L,i);if(c&&(dn("stamps",L.stamps),L.stamps===7&&ze.wrap(),Ve=L.stamps===7?"\u4E09\u7AE0\u96C6\u6EFF\uFF01\u65E5\u843D\u6D77\u6D6A\u5F69\u7E6A\u5DF2\u88DD\u4E0A":c,Pe=jt+2.5,Tn()),a&&(L.back=!1,Ve=a.text,Pe=jt+3,a.points&&(dn("deliveries",$e("deliveries",0)+1),L.job.finished&&dn("dispatchBest",Math.max(L.job.score,$e("dispatchBest",0))))),oe&&!a&&!c&&jt>=Pe&&!L.shop&&!L.delivery?.stage){let l=Jd(L,ze.people(jt),jt,h=>{L.talker=h,L.talkEnd=jt+3});l&&(Ve="\u8857\u574A\uFF5C"+l,Pe=jt+3)}return}let o=L.hunt?.safe;if(od.drive(oe?df:Ea,L,rn,i),jt+=i,Vl+=Math.hypot(s-L.x,r-L.z),oe){let a=L.physics.step(L,i);a>2&&jt>=(L.impactUntil||0)&&(L.impactUntil=jt+.28,zs=Math.max(zs,Math.min(.36,a/90)),Qn&&Tn(!0,Math.min(1,a/20)),a>9&&ze.burst(L),jt>=Pe&&(Ve=a>16?"\u649E\u958B\u6C34\u99AC\uFF01":"\u64E6\u78B0\u6C34\u99AC",Pe=jt+.85))}if(L.race){let a=ph(L,jt);a&&(Ve=a,Pe=jt+2,Tn())}if(oe&&(L.time=Nr,L.chips.forEach((a,c)=>{!a.done&&ns(a,L)<6&&(Ol|=1<<c,a.done=!0,dn("chips",Ol),Tn(),Pe=jt+2,Ve="\u6676\u7247\u5230\u624B\uFF01",Qo()%2===0&&(os=Qo()/2,dn("paint",os),sd(),Ve="\u89E3\u9396\u8ECA\u6F06\uFF1A"+a0[os]))})),L.tour){let a=xd(L,sa,_d,i);L.bay=sa[L.tour.i],a&&(Tn(),a.finished&&(dn("tourBest",Math.max($e("tourBest",0),a.total)),L.status="win"))}if(L.hp<t&&(Ve="\u906D\u649E\u64CA\u3000\u8ECA\u6CC1 \u22121",Pe=jt+1,zs=1,ze.burst(L),Tn(!0)),e>L.gates.length&&(Ve=L.nitro?"\u7A81\u7834\u5C01\u9396\uFF01":"\u649E\u4E0A\u8DEF\u969C\u3000\u22124 \u79D2",Pe=jt+1.3,ze.burst(L),Tn(!0)),!o&&L.hunt?.safe&&(Ve=Fr()?"\u9EDE\u5C0E\u822A\u5207\u63DB\u7D2B\u74B0":"\u6309 Q \u5207\u63DB\u7D2B\u74B0",Pe=jt+2,Tn()),L.hunt){let a=Kd(L,i);a?(Ve=a,Pe=jt+2,Qn&&nd(L.hunt.result==="paid"?"success":L.hunt.result==="expired"?"timeout":"pickup")):Qn&&L.hunt.cargo&&!L.hunt.result&&L.hunt.left<=3&&nd("warning",L.hunt.left)}L.hunt&&n<ss()&&(Ve=ss()===2?"\u5207\u65B7\u8996\u7DDA\uFF0C\u8EB2\u85CF 6 \u79D2":"\u8FFD\u7DDD\u5347\u7D1A\uFF01",Pe=jt+1.3,Tn()),!L.hunt&&!L.race&&n<ss()&&(Ve=ss()===L.targets.length?"\u8FD4\u56DE\u7DA0\u74B0\u64A4\u96E2\uFF01":"\u91D1\u74B0\u5230\u624B\u3000\u6C2E\u6C23\u88DC\u5145",Pe=jt+1.3,Tn())}function p0(i){if(requestAnimationFrame(p0),De!=="play")return;let t=Math.max(0,Math.min(.25,(i-id)/1e3));if(id=i,L.race)for(L.race.carry+=t;L.race.carry>=1/60&&L.status==="play";)r0(1/60),s0(),L.race.carry-=1/60;else{for(let e=t;e>1e-8&&L.status==="play";e-=1/60)r0(Math.min(e,1/60));s0()}f0(t),zl++,Jo+=t,Jo>=2&&(zl/Jo<38&&Lr>.81&&(Lr=Math.max(.8,Lr*.8),Us.setPixelRatio(Lr)),Jo=zl=0),L.status!=="play"&&zr(L.status)}($e("stamps",0)&7)===7&&ze.wrap();sd();Gl();ea(location.hash==="#hunt"?5:location.hash==="#race"?4:location.hash==="#free"||Ko?3:0);onresize=()=>{Hl(),rd()};requestAnimationFrame(p0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
