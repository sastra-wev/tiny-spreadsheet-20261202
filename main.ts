import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',ED={e:'#DIV/0!'},EV={e:'#VALUE!'},ER={e:'#REF!'},EN={e:'#NAME?'},EA={e:'#N/A'},EU={e:'#NUM!'},EC={e:'#CIRC!'},fi=x=>Number.isFinite(x)?x:EU,EPM=Date.UTC(1899,11,30);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const CP=['=','<>','<','>','<=','>='],tk=s=>{const o=[];let m;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))o.push(m);return o;},co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function pa(s){const ts=tk(s);let i=0;
const io=v=>ts[i]?.[5]==v;
const bn=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
function pr(){const t=ts[i++];
if(t[1])return['v',+t[1]];
if(t[2])return['v',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':');const x=co(p);if(q===undefined)return['r',x.c,x.r];const y=co(q);return['R',Math.min(x.c,y.c),Math.min(x.r,y.r),Math.max(x.c,y.c),Math.max(x.r,y.r)];}
if(t[4]){const w=t[4].toUpperCase();if(!io('('))return['v',w=='TRUE'?true:w=='FALSE'?false:EN];const as=[];for(i++;!io(')');io(',')&&i++)as.push(cm());i++;return['f',w,as];}
const z=cm();i++;return z;}
function un(){if(io('-')||io('+'))return['u',ts[i++][5],un()];return pr();}
function pc(){let a=un();while(io('%')){i++;a=['%',a];}return a;}
const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),CP);
return cm();}
function cv2(v,k){if(e(v))return v;
if(k==0){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m===null?EV:m[2]=='%'?+m[1]/100:+m[1];}
if(k==1){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)));}
if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:EV;}
const tn=v=>cv2(v,0),tt=v=>cv2(v,1),tb=v=>cv2(v,2),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function od(a,b){const z=(v,o)=>v===null?(o===null?0:typeof o=='number'?0:typeof o=='string'?'':false):v;a=z(a,b);b=z(b,a);
const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;
if(ra==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}
return a<b?-1:a>b?1:0;}
function lk(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||v===null||e(x)||e(v)||rk(x)!=rk(v))continue;const o=od(x,v);
if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;}
const wh=v=>e(v)?v:Math.trunc(v),d2s=(y,m,d)=>(Date.UTC(y,m-1,d)-EPM)/864e5,s2d=n=>{const t=new Date(EPM+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];},kn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function rn(cs){const at={};
for(const x of cs){x.f=x.w[0]=='=';x.a=x.f?pa(x.w.slice(1)):null;x.k=x.f?undefined:kn(x.w);x.v=undefined;at[x.r*32+x.c]=x;}
const cv=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f)return x.k;if(x.v!==undefined)return x.v;if(x.b){x.t=1;return EC;}x.b=1;const w=ev(x.a);x.b=0;x.v=x.t?EC:w===null?0:w;return x.v;},rc=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null,cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ag=(a,m)=>{let s=0,c=0,z=0;const eat=v=>{if(e(v))return v;if(typeof v=='number'){s+=v;c++;if(c==1||(m==2?v<z:m==3&&v>z))z=v;}return null;};
for(const x of a){const q=rc(x);if(q!==null){for(const v of cl(q)){const r=eat(v);if(r)return r;}}else{const r=eat(tn(ev(x)));if(r)return r;}}
return m==0?fi(s):m==1?(c==0?ED:fi(s/c)):c==0?0:z;};
const sd=(a,lf)=>{const t=tt(ev(a[0]));if(e(t))return t;const n=a.length==2?wh(tn(ev(a[1]))):1;return lf?t.slice(0,n):t.slice(-n);},pt=(a,k)=>{const v=tn(ev(a[0]));if(e(v))return v;const n=Math.floor(v);return n<61||n>2958465?EU:s2d(n)[k];},lk2=a=>[ev(a[0]),rc(a[1])];
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q!==null){for(const v of cl(q))if(typeof v=='number')n++;continue;}const v=ev(g);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(tn(v))))n++;}return n;},
IF:a=>{const c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):ev(a[2]);},
VLOOKUP:a=>{const[v,q]=lk2(a);const col=wh(tn(ev(a[2])));const ap=a.length==4?tb(ev(a[3])):true;if(col>q[3]-q[1]+1)return ER;const k=lk(v,cl(['R',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?EA:cv(q[1]+col-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);let row=wh(tn(ev(a[1])));if(e(row))return row;let col=1;if(a.length==3)col=wh(tn(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return EV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return ER;return cv(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{const[v,q]=lk2(a);const t=a.length==3?Math.sign(wh(tn(ev(a[2])))):1;const k=lk(v,cl(q),t);return k<0?EA:k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q!==null?cl(q):[ev(g)]){const t=tt(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{const t=tt(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{const p=a.map(g=>wh(tn(ev(g))));if(p[0]<1900||p[0]>9999)return EU;const s=d2s(p[0],p[1],p[2]);return s<61||s>2958465?EU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'v':return n[1];
case'r':return cv(n[1],n[2]);
case'R':return EV;
case'u':{if(n[1]=='+')return ev(n[2]);const x=tn(ev(n[2]));return e(x)?x:x===0?0:-x;}
case'%':{const x=tn(ev(n[1]));return e(x)?x:x/100;}
case'f':{const f=FN[n[1]];return f?f(n[2]):EN;}
default:return bo(n[1],ev(n[2]),ev(n[3]));}}
function bo(op,a,b){
if(op=='&'){const s=tt(a);if(e(s))return s;const t=tt(b);return e(t)?t:s+t;}
if(CP.includes(op)){if(e(a))return a;if(e(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;
if(op=='/'&&y===0)return ED;
if(op=='^'){if(x===0&&y===0)return EU;if(x===0&&y<0)return ED;return fi(Math.pow(x,y));}
return fi(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y);}
return cs.filter(x=>x.f).map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('');}
for(const id of readdirSync(I)){const cs=[];
for(const line of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(line=='')continue;const t=line.indexOf('\t');const ref=line.slice(0,t);cs.push({ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),w:line.slice(t+1)});}
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',rn(cs));}
