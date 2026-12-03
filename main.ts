import fs from'node:fs'
const V='#VALUE!',D='#DIV/0!',N='#NUM!',A='#N/A',R='#REF!',M='#NAME?',
FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ')
let C={},Z=[]
const m=Math,y=v=>'nsbf'.indexOf((typeof v)[0]),e=c=>{throw{e:c}},
u=v=>y(v)!=1?+v:/^ *[+-]?\d*\.?\d+(e[+-]?\d+)?%? *$/i.test(v)?parseFloat(v)/(/%/.test(v)?100:1):e(V),
x=v=>y(v)==1?v:v==null?'':y(v)==2?v?'TRUE':'FALSE':+v.toPrecision(15)+'',
b=v=>y(v)==1?(v=v.toLowerCase(),v=='true'||v=='false'?v=='true':e(V)):!!v,
p=(a,b)=>{a??=[0,'',false][y(b)];b??=[0,'',false][y(a)]
 return y(a)-y(b)||(y(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))},
l=(c,r)=>{let k=c+','+r,v=C[k];if(y(v)==3){try{v=v()}catch(h){v=h}C[k]=v}v?.e&&e(v.e);return v??null},
w=([a,b,c,d],f)=>{let i=0;for(let r=b;r<=d;r++)for(let o=a;o<=c;o++){let v;try{v=l(o,r)}catch(h){v=h}if(f(v,i++))return}},
f=(s,a)=>{let q=FN.indexOf(s),n=a.length,z=+'23221113111'[q-6];q<0&&e(M)
 if(n<1||q>5&&(n<z||n>z+(q<12)))e(V);let g=i=>a[i](),j=i=>m.trunc(u(g(i)))
 if(q<6){let s=0,c=0,l=1/0,h=-1/0,t='',k=(v,d)=>{
   if(v?.e)q!=4&&e(v.e);else if(q==5)t+=x(v)
   else if(q==4)c+=!!(y(v)==0||d&&(y(v)==2||y(v)==1&&u(v)!=null))
   else if(d||y(v)==0){let z=d?u(v):v;s+=z;c++;l=m.min(l,z);h=m.max(h,z)}}
  for(let z of a)if(z.b)w(z.b,v=>k(v));else try{k(z(),1)}catch(r){if(q!=4)throw r}
  return q==5?t:q==4?c:q==2?c?l:0:q==3?c?h:0:!isFinite(s)?e(N):q?c?s/c:e(D):s}
 if(q==6)return b(g(0))?g(1):a[2]?g(2):false
 if(q>9){if(q<13){let s=x(g(0));if(q==12)return s.length
  let k=a[1]?j(1):1;return k<0?e(V):q==10?s.slice(0,k):k?s.slice(-k):''}
  let s;if(q==13){let y=j(0),m=j(1),d=j(2);(y<1900||y>9999)&&e(N)
   s=Date.UTC(y,m-1,d)/864e5+25569}else s=m.floor(u(g(0)))
  return s>60&&s<2958466?q==13?s:parseInt(new Date((s-25569)*864e5).toISOString().split('-')[q-14]):e(N)}
 let v,o=a[q==8?0:1].b;if(q!=8){v=g(0);v==null&&e(A)}!o&&e(V);let[c1,r1,c2,r2]=o
 if(q==8){let r=n<3?1:j(1),c=n<3?j(1):j(2)
  if(n<3&&!(r1==r2&&c2>c1))[r,c]=[c,r];return r<1||c<1?e(V):r>r2-r1+1||c>c2-c1+1?e(R):l(c1+c-1,r1+r-1)}
 let t,c;if(q==9){t=a[2]?m.sign(j(2)):1;r2>r1&&c2>c1&&e(A)}else{c=j(2);t=a[3]?+b(g(3)):1;c<1&&e(V);c>c2-c1+1&&e(R);c2=c1}
 let d=-1;w([c1,r1,c2,r2],(h,i)=>{if(y(h)!=y(v))return
  let k=p(h,v);if(t?k*t>0:k)return!!t;d=i;return!t})
 return d<0?e(A):q==9?d+1:l(c1+c-1,r1+d)},
d=w=>{let t=/^\$?([A-Z])\$?(\d+)$/i.exec(w);return t?[t[1].toUpperCase().charCodeAt()-64,+t[2]]:null},
q=s=>{let t=s.match(/"([^"]|"")*"|\d+\.?\d*|[\w$]+|[<>=]+|\S/gi),i=0,c=z=>{let k=t[i++],n
  if(k=='-'||k=='+'){let h=c(6);n=k=='+'?()=>h():()=>-u(h())||0}
  else if(k=='('){n=c(1);i++}
  else if(/["\d]/.test(k[0]))n=()=>k[0]=='"'?k.slice(1,-1).replace(/""/g,'"'):+k
  else if(t[i]=='('){i++;let a=[];while(t[i]!=')'){a.push(c(1));t[i]==','&&i++}i++;n=()=>f(k.toUpperCase(),a)}
  else{let g=k.toUpperCase(),r=d(k);if(g=='TRUE'||g=='FALSE')n=()=>g=='TRUE'
   else if(!r)n=()=>e(M);else{let q=r;if(t[i]==':'){i++;q=d(t[i++])}
    let b=[m.min(r[0],q[0]),m.min(r[1],q[1]),m.max(r[0],q[0]),m.max(r[1],q[1])]
    Z.push(b);n=q==r?()=>l(r[0],r[1]):()=>e(V);n.b=b}}
  while(t[i]=='%'){i++;let h=n;n=()=>u(h())/100}
  for(;;){let o=t[i],w=o&&(o.length>1?1:'111233445'['=<>&+-*/^'.indexOf(o)])
   if(!w||w<z)return n;i++;let L=n,Rr=c(w+1)
   n=()=>{let a=L(),j='+-*/^'.indexOf(o),v=j>=0?u(a):o=='&'?x(a):a,h=Rr();if(o=='&')return v+x(h)
    if(j<0){let k=p(a,h);return o=='='?!k:o=='<>'?!!k:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}
    let g=u(h);o=='/'&&!g&&e(D);o=='^'&&!v&&g<=0&&e(g?D:N)
    let r=[v+g,v-g,v*g,v/g,m.pow(v,g)][j];return isFinite(r)?r:e(N)}}}
 return c(1)},
o=s=>{C={};let a=[],r=''
 for(let l of s.split('\n'))if(l){let[r,v]=l.split('\t'),[c,w]=d(r),k=c+','+w
  if(v[0]=='='){Z=[];C[k]=q(v.slice(1));a.push([r,k,c,w,Z])}
  else C[k]=v[0]=="'"?v.slice(1):v=='TRUE'||v=='FALSE'?v=='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v}
 let n=a.length,g=a.map(z=>a.map(h=>z[4].some(q=>h[2]>=q[0]&&h[3]>=q[1]&&h[2]<=q[2]&&h[3]<=q[3])))
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)g[i][j]|=g[i][k]&g[k][j]
 a.forEach((z,i)=>g[i][i]&&(C[z[1]]={e:'#CIRC!'}))
 for(let z of a){let v;try{v=l(z[2],z[3])}catch(h){v=h}
  r+=z[0]+'\t'+(v==null?'0':v?.e?v.e:y(v)==2?v?'TRUE':'FALSE':y(v)==1?JSON.stringify(v):v+'')+'\n'}
 return r}
let[,,i='/input',j='/output']=process.argv
for(let h of fs.readdirSync(i)){fs.mkdirSync(j+'/'+h,{recursive:true})
 fs.writeFileSync(j+'/'+h+'/values.txt',o(fs.readFileSync(i+'/'+h+'/workbook.txt')+''))}
