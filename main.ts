import fs from'fs';
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',W,M,Y,T,J;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const E=v=>v&&v.e,Q=v=>typeof v=='number',S=v=>typeof v=='string',G=v=>typeof v=='boolean',K=v=>Q(v)?0:S(v)?1:2;
const H=v=>{if(Q(v))return v;if(v==null)return 0;if(E(v))throw v;if(G(v))return+v;let m=/^([+-]?\d*\.?\d+(e[+-]?\d+)?)(%?)$/i.exec(v.trim());if(!m)throw V;return m[3]?+m[1]/100:+m[1]};
const F=v=>{if(S(v))return v;if(v==null)return'';if(E(v))throw v;return G(v)?v?'TRUE':'FALSE':(+v.toPrecision(15))+''};
const B=v=>{if(G(v))return v;if(E(v))throw v;if(v==null)return false;if(Q(v))return v!==0;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw V};
const P=(a,b)=>{a=a??(Q(b)?0:S(b)?'':false);b=b??(Q(a)?0:S(a)?'':false);let x=K(a),y=K(b);if(x!==y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const Z=s=>{s=s.replace(/\$/g,'');return[s.charCodeAt(0)-65,+s.slice(1)]};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const L=x=>{if(!Array.isArray(x))return x;if(x[0]=='r'){let v=X(x[1],x[2]);if(E(v))throw v;return v}throw V};
function X(c,r){let k=c+','+r;if(M[k]!==undefined)return M[k];let l=W[k],v;if(Y[k])v=C;else if(!l||!l.f)v=l?l.v:null;else try{v=L(PS(TK(l.f)))}catch(e){v=E(e)?e:V}return M[k]=v}
const TR=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?[0-9]+)|([A-Za-z][A-Za-z0-9_]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
function TK(s){let o=[],m;TR.lastIndex=0;while(TR.lastIndex<s.length){m=TR.exec(s);if(!m)throw 0;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].toUpperCase()]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const OP=s=>{let k=T[J];return k&&k[0]==4&&s.includes(k[1])?(J++,k[1]):0};
function PP(m){let l=UN();for(;;){let k=T[J];if(!k||k[0]!=4)break;let q=BP[k[1]];if(!q||q<m)break;l=OP2(k[1],l,(J++,PP(q+1)))}return l}
const UN=()=>{let o=OP('-+');if(o){let v=L(UN());return o=='-'?-H(v):v}let l=PR();while(OP('%'))l=H(L(l))/100;return l};
function PS(t){let o=T,p=J;T=t;J=0;try{let v=PP(1);if(J!=t.length)throw V;return v}finally{T=o;J=p}}
function SCAN(a){let d=0;for(let e=a;e<T.length;e++){let k=T[e];if(k[0]==4){if(k[1]=='(')d++;else if(k[1]==')'){if(!d)return[e,0];d--}else if(k[1]==','&&!d)return[e,1]}}return[T.length,0]}
function PR(){let k=T[J++];if(!k)throw 0;
if(k[0]<2)return k[1];
if(k[0]==2){let a=Z(k[1]);if(OP(':')){let k2=T[J++];if(k2?.[0]!=2)throw V;let b=Z(k2[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return['r',a[0],a[1]]}
if(k[1]=='('){let l=PP(1);if(!OP(')'))throw 0;return l}
if(k[0]==3){let w=k[1];if(w=='TRUE'||w=='FALSE')return w=='TRUE';
if(OP('(')){if(w=='IF')return IFX();if(!FD[w])throw N;let a=[];while(!OP(')')){a.push(PP(1));OP(',')}return FN(w,a)}
return N}throw 0}
function IFX(){let c=B(L(PP(1)));if(!OP(','))throw V;let s=J,[a,cm]=SCAN(s),b=cm?SCAN(a+1)[0]:a;let v=c?PS(T.slice(s,a)):cm?PS(T.slice(a+1,b)):false;J=b+1;return v}
function OP2(o,a,b){a=L(a);b=L(b);if(o=='&')return F(a)+F(b);if(BP[o]==1){let d=P(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}let x=H(a),y=H(b);if(o=='/'){if(!y)throw D;return x/y}if(o=='^'){if(x==0&&y<=0)throw y?D:U;let r=Math.pow(x,y);if(!isFinite(r))throw U;return r}return{'+':x+y,'-':x-y,'*':x*y}[o]}
function CL(a,f){if(!Array.isArray(a))return null;if(a[0]=='r')return[X(a[1],a[2])];if(a[0]!='g')return null;let o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++){o.push(X(c,r));if(f)break}return o}
function IT(a,f){for(let q of a){let cs=CL(q);if(cs)for(let v of cs)f(v,1);else f(q,0)}}
function AG(a,f){let s=0,n=0,mn=1/0,mx=-1/0;const ac=v=>{s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v};IT(a,(v,r)=>{if(E(v))throw v;if(r){if(Q(v))ac(v)}else ac(H(v))});if(f=='s'){if(!isFinite(s))throw U;return s}if(f=='a')return n?s/n:D;return f=='n'?n?mn:0:n?mx:0}
function TB2(t){if(!Array.isArray(t)||(t[0]!='r'&&t[0]!='g'))throw V;return t[0]=='r'?[t[2],t[2],t[1],t[1]]:[t[2],t[4],t[1],t[3]]}
function LK(v,cs,t){let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||E(c)||K(c)!=K(v))continue;let d=P(v,c);if(!d&&!t)return i;if(t&&(t>0?d<0:d>0))break;if(t)b=i}return b}
function LM(a,k){let v=L(a[0]);if(v==null)throw A;let m=TB2(a[1]);if(k){let y=Math.sign(a[2]===undefined?1:NT(a[2]));if(m[1]-m[0]>0&&m[3]-m[2]>0)throw A;let i=LK(v,CL(a[1]),y);if(i<0)throw A;return i+1}let c=NT(a[2]),p=a[3]===undefined||B(L(a[3]));if(c<1)throw V;if(c>m[3]-m[2]+1)throw R;let i=LK(v,CL(a[1],1),p?1:0);if(i<0)throw A;return X(m[2]+c-1,m[0]+i)}
function IX(a){let m=TB2(a[0]),r=NT(a[1]),h=m[1]-m[0]+1,w=m[3]-m[2]+1,c;if(a[2]!==undefined)c=NT(a[2]);else if(h==1&&w>1){c=r;r=1}else c=1;if(r<1||c<1)throw V;if(r>h||c>w)throw R;return X(m[2]+c-1,m[0]+r-1)}
function LR(a,r){let t=F(L(a[0]));let n=a[1]!==undefined?NT(a[1]):1;if(n<0)throw V;if(n==0)return'';return r?t.slice(-n):t.slice(0,n)}
const EP=Date.UTC(1899,11,30);
function DT(a){let y=NT(a[0]),m=NT(a[1]),d=NT(a[2]);if(y<1900||y>9999)throw U;let q=(Date.UTC(y,m-1,d)-EP)/864e5;if(q<61||q>2958465)throw U;return q}
function YMD(a,w){let s=NT(a[0]);if(s<61||s>2958465)throw U;let t=new Date(EP+s*864e5);return w==0?t.getUTCFullYear():w==1?t.getUTCMonth()+1:t.getUTCDate()}
function LN(a){return F(L(a[0])).length}
const NT=a=>Math.trunc(H(L(a)));
function CT(a){let n=0;IT(a,(v,r)=>{if(r){if(Q(v))n++}else if(Q(v)||G(v))n++;else if(S(v)){try{H(v);n++}catch(e){}}});return n}
function CC(a){let s='';IT(a,v=>{if(E(v))throw v;s+=F(v)});return s}
const FD={SUM:[AG,'s'],AVERAGE:[AG,'a'],MIN:[AG,'n'],MAX:[AG,'x'],COUNT:[CT],VLOOKUP:[LM,0,3,4],INDEX:[IX,,2,3],MATCH:[LM,1,2,3],CONCAT:[CC],LEFT:[LR,0,1,2],RIGHT:[LR,1,1,2],LEN:[LN,,1,1],DATE:[DT,,3,3],YEAR:[YMD,0,1,1],MONTH:[YMD,1,1,1],DAY:[YMD,2,1,1]};
function FN(n,a){let f=FD[n],l=f[2]??0,h=f[3]??99;if(a.length<l||a.length>h)throw V;return f[0](a,f[1])}
function EDGES(f){let o=[],m=f.match(/\$?[A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?/g)||[];for(let q of m){let p=q.split(':');if(p.length>1){let a=Z(p[0]),b=Z(p[1]);for(let r=Math.min(a[1],b[1]);r<=Math.max(a[1],b[1]);r++)for(let c=Math.min(a[0],b[0]);c<=Math.max(a[0],b[0]);c++)if(W[c+','+r]?.f)o.push(c+','+r)}else{let a=Z(q);if(W[a[0]+','+a[1]]?.f)o.push(a[0]+','+a[1])}}return o}
function CYC(k){let s={},st=[k];s[k]=1;while(st.length){let u=st.pop();for(let v of EDGES(W[u].f)){if(v==k)return true;if(!s[v]){s[v]=1;st.push(v)}}}return false}
const FM=v=>v==null?'0':E(v)?v.e:Q(v)?''+v:S(v)?JSON.stringify(v):v?'TRUE':'FALSE';
for(let id of fs.readdirSync(I).sort()){W={};M={};Y={};
for(let ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),rf=ln.slice(0,t),ct=ln.slice(t+1),[c,r]=Z(rf);let cl=ct[0]=='='?{f:ct.slice(1)}:ct[0]=="'"?{v:ct.slice(1)}:ct=='TRUE'?{v:true}:ct=='FALSE'?{v:false}:/^-?\d+(\.\d+)?$/.test(ct)?{v:+ct}:{v:ct};cl.k=rf;cl.c=c;cl.r=r;W[c+','+r]=cl}
for(let k in W)if(W[k].f&&CYC(k))Y[k]=1;
let out=[];for(let k in W){let cl=W[k];if(cl.f)out.push(cl.k+'\t'+FM(X(cl.c,cl.r)))}
let p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',out.join('\n')+'\n')}
