import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const V=[3,'#VALUE!'],CC=[3,'#CIRC!'],RF=[3,'#REF!'],NM=[3,'#NUM!'],DV=[3,'#DIV/0!'],NA=[3,'#N/A'],NP=[3,'#NAME?'];
const TN=v=>{if(v[0]!==1)return v[0]===0||v[0]===3?v:v[0]===2?[0,v[1]?1:0]:[0,0];const t=v[1].trim();if(!/^[+-]?(\d*\.?\d+|\d+\.)([eE][+-]?\d+)?%?$/.test(t))return V;return[0,parseFloat(t)/(t.endsWith('%')?100:1)]};
const TT=v=>v[0]===1?v:v[0]===4?[1,'']:v[0]===2?[1,v[1]?'TRUE':'FALSE']:v[0]===3?v:[1,''+v[1].toPrecision(15)*1];
const TB=v=>v[0]===2?v:v[0]===0?[2,v[1]!==0]:v[0]===4?[2,false]:v[0]===3?v:({'true':[2,true],'false':[2,false]}[v[1].toLowerCase()]||V);
const NB=t=>[[0,0],[1,''],[2,false],0,[0,0]][t];
const CM=(a,b)=>{if(a[0]===4)a=NB(b[0]);if(b[0]===4)b=NB(a[0]);if(a[0]-b[0])return a[0]-b[0];if(a[0]===0)return a[1]-b[1];if(a[0]===1){const x=a[1].toLowerCase(),y=b[1].toLowerCase();return(x>y)-(x<y)}return a[1]-b[1]};
let CL=new Map();
const cell=k=>{const c=CL.get(k);if(!c)return[4];if(c.r!==undefined){if(c.r)return c.r;c.y=1;return CC}c.r=null;let v;try{v=c.f?ev(c.f):c.v}catch(e){v=V}return c.r=c.y?CC:v};
const TL=x=>{const a=x[1],b=x[2],c=x[3]??a,d=x[4]??b,A=a<c?a:c,B=a<c?c:a,C=b<d?b:d,D=b<d?d:b,o=[];for(let r=C;r<=D;r++)for(let e=A;e<=B;e++)o.push(cell(e*64+r));return[[A,B,C,D],o]};
const LK=(v,L,t)=>{let b=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c[0]>2||c[0]-v[0])continue;const k=CM(c,v);if(t){if(t===1?k>0:k<0)break;b=i}else if(!k)return i}return b};
const OP=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const NU=(a,i)=>{const t=TN(ev(a[i]));return t[0]===3?t:Math.trunc(t[1])};
function parse(s){const T=[],R=/\s+|(\d*\.?\d+)|("[^"]*")|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+\d*)|(<=|>=|<>|[=<>&+*\/^%(),:-])/g;let m;
while((m=R.exec(s))){if(m[1])T.push([0,+m[1]]);else if(m[2])T.push([1,m[2].slice(1,-1)]);else if(m[3])T.push([4,m[3].toUpperCase().charCodeAt(0)-65,+m[4]]);else if(m[5])T.push(['w',m[5]]);else if(m[6])T.push(['o',m[6]])}
const pk=()=>T[0],nx=()=>T.shift();
const ex=()=>{const c=nx();if(!c||c[1]!==')')throw 0};
const pa=()=>{const t=nx();if(!t)throw 0;if(typeof t[0]==='number')return t;if(t[0]==='w'){const u=t[1].toUpperCase();if(u==='TRUE'||u==='FALSE')return[2,u==='TRUE'];if(pk()&&pk()[0]==='o'&&pk()[1]==='('){nx();const a=[];if(pk()[1]!==')'){while(1){a.push(pr(0));if(pk()[1]!==',')break;nx()}}ex();return[6,t[1].toLowerCase(),a]}return NP}if(t[0]==='o'&&t[1]==='('){const e=pr(0);ex();return e}throw 0};
const ps=()=>{let t=pk(),e;if(t&&t[0]==='o'&&'-+'.includes(t[1])){nx();e=ps();if(t[1]==='-')e=[8,e]}else e=pa();while((t=pk())&&t[0]==='o'&&t[1]==='%'){nx();e=[9,e]}return e};
const pr=l=>{let e=l>4?ps():pr(l+1),q;if(l===5){while((q=pk())&&q[0]==='o'&&q[1]===':'){nx();const r=ps();e=[5,e[1],e[2],r[1],r[2]]}return e}while((q=pk())&&q[0]==='o'&&OP[l].includes(q[1])){nx();e=[7,q[1],e,pr(l+1)]}return e};
const a=pr(0);if(T.length)throw 0;return a}
const ev=n=>{const k=n[0];
if(k<6)return k===4?cell(n[1]*64+n[2]):k===5?V:n;
if(k>7){const v=ev(n[1]);if(v[0]===3)return v;const t=TN(v);if(t[0]===3)return t;return[0,k===9?t[1]/100:-t[1]]}
if(k===7){const o=n[1],a=ev(n[2]);if(a[0]===3)return a;const b=ev(n[3]);if(b[0]===3)return b;const p=[a,b];
if(o==='&')return[1,TT(p[0])[1]+TT(p[1])[1]];
if(OP[0].includes(o)){const c=CM(p[0],p[1]);return[2,[c===0,c!==0,c<0,c>0,c<=0,c>=0][OP[0].indexOf(o)]]}
const x=TN(p[0]),y=TN(p[1]);if(x[0]===3)return x;if(y[0]===3)return y;
if(o==='^'&&!x[1]&&!y[1])return NM;const r=o==='+'?x[1]+y[1]:o==='-'?x[1]-y[1]:o==='*'?x[1]*y[1]:o==='/'?x[1]/y[1]:x[1]**y[1];if(!isFinite(r))return o==='/'||x[1]===0&&y[1]<0?DV:NM;return[0,r]}
const f=n[1],a=n[2];
if(f==='if'){const c=TB(ev(a[0]));return c[0]===3?c:c[1]?ev(a[1]):a.length>2?ev(a[2]):[2,false]}
if(f==='sum'||f==='average'||f==='min'||f==='max'||f==='count'||f==='concat'){const g=f.slice(0,3);if(!a.length)return V;let s=0,n=0,mn=Infinity,mx=-Infinity,o='';const ad=z=>{s+=z;n++;mn=Math.min(mn,z);mx=Math.max(mx,z)};
for(const x of a){const R=x[0]===4||x[0]===5,vs=R?TL(x)[1]:[ev(x)];for(const v of vs){if(v[0]===3){if(g==='cou')continue;return v}if(g==='con'){o+=TT(v)[1];continue}if(R){if(v[0]===0)ad(v[1])}else if(g==='cou'){if(v[0]<3&&TN(v)[0]!==3)n++}else{const t=TN(v);if(t[0]===3)return t;ad(t[1])}}}
return g==='cou'?[0,n]:g==='con'?[1,o]:g==='sum'?[0,isFinite(s)?s:NM]:g==='ave'?n?[0,isFinite(s)?s/n:NM]:DV:g==='min'?[0,n?mn:0]:[0,n?mx:0]}
if(f==='vlookup'){const v=ev(a[0]);if(v[0]>2)return v[0]===3?v:NA;const b=TL(a[1])[0];if(!b)return V;const col=NU(a,2);if(col[0]===3)return col;const ap=a.length>3?TB(ev(a[3])):[2,true];if(ap[0]===3)return ap;if(col<1)return V;if(col>b[1]-b[0]+1)return RF;const i=LK(v,TL([5,b[0],b[2],b[0],b[3]])[1],ap[1]?1:0);return i<0?NA:cell((b[0]+col-1)*64+b[2]+i)}
if(f==='index'){const b=TL(a[0])[0];if(!b)return V;const W=b[1]-b[0]+1,H=b[3]-b[2]+1,r=NU(a,1);if(r[0]===3)return r;const col=a.length===2?(H===1&&W>1?r:1):NU(a,2);if(col[0]===3)return col;const row=a.length===2&&H===1&&W>1?1:r;if(row<1||col<1)return V;if(row>H||col>W)return RF;return cell((b[0]+col-1)*64+b[2]+row-1)}
if(f==='match'){const v=ev(a[0]);if(v[0]>2)return v[0]===3?v:NA;const t=TL(a[1]),b=t[0];if(!b)return V;let ty=a.length>2?NU(a,2):1;if(ty[0]===3)return ty;ty=Math.sign(ty);if(b[3]>b[2]&&b[1]>b[0])return NA;const i=LK(v,t[1],ty);return i<0?NA:[0,i+1]}
if(f==='left'||f==='right'){const t=TT(ev(a[0]));if(t[0]===3)return t;const n=a.length>1?NU(a,1):1;if(n[0]===3)return n;if(n<0)return V;const s=t[1];return[1,f==='left'?s.slice(0,n):s.slice(s.length-n)]}
if(f==='len'){const t=TT(ev(a[0]));if(t[0]===3)return t;return[0,t[1].length]}
if(f==='date'){if(a.length!==3)return V;const y=NU(a,0),m=NU(a,1),d=NU(a,2),e=[y,m,d].find(x=>x[0]===3);if(e)return e;if(y<1900||y>9999)return NM;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return NM;return[0,s]}
if(f==='year'||f==='month'||f==='day'){if(a.length!==1)return V;const s=NU(a,0);if(s[0]===3)return s;if(s<61||s>2958465)return NM;const d=new Date((s-25569)*864e5),k=f==='year'?'FullYear':f==='month'?'Month':'Date',x=d['getUTC'+k]();return[0,k==='Month'?x+1:x]}
return NP};
for(const id of fs.readdirSync(I)){CL=new Map();const FM=[];
for(const m of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').matchAll(/([A-Z])(\d+)\t(.*)/gm)){const ct=m[3],k=(m[1].charCodeAt(0)-65)*64+ +m[2];if(ct[0]==='='){let f=V;try{f=parse(ct.slice(1))}catch(e){}CL.set(k,{f});FM.push([m[1]+m[2],k]);continue}const v=ct[0]==="'"?[1,ct.slice(1)]:ct==='TRUE'||ct==='FALSE'?[2,ct==='TRUE']:ct.trim()&&!isNaN(ct)?[0,+ct]:[1,ct];CL.set(k,{v})}
const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',FM.map(([r,k])=>{const v=cell(k);return r+'\t'+(v[0]===0?''+v[1]:v[0]===1?JSON.stringify(v[1]):v[0]===2?(v[1]?'TRUE':'FALSE'):v[0]===3?v[1]:'0')+'\n'}).join(''))}
