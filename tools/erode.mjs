/* erode.mjs: grows and wears down the mountain range the game shows. Run: node tools/erode.mjs [preview.png]
   1. Land is pushed up while rivers cut into it. Every step finds where each square metre drains to and wears the bed by how much water passes.
   2. Slopes too steep to stand slide down.
   3. About a million raindrops run over the result, cut gullies, and drop their silt where the ground flattens: that builds the cones at the feet.
   Writes peaks/range.js: height, how much water passes, and how much silt lies there. The strip repeats along the coast every 8,192 m. */
import{writeFileSync}from'node:fs';import{deflateRawSync,deflateSync,crc32}from'node:zlib';
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
/* noise that repeats along x after p cells */
const vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>rnd(((a%p)+p)%p+s*13.7,b+s*3.1);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
const fb=(x,z,f,s,o=4)=>{let t=0,a=.5,p=f;for(let k=0;k<o;k++){t+=a*vn(x/L*p,z/L*p,p,s+k);p*=2;a*=.5}return t/(1-Math.pow(.5,o))};
/* settings can be tried from the command line: node tools/erode.mjs preview.png up=.4 */
const P={up:.4,cut:1.8,rain:900000,dig:.16,sil:.1};for(const a of process.argv.slice(3)){const[k,v]=a.split('=');P[k]=+v}
const JIT=Float32Array.from({length:4096},(_,i)=>.93+.14*rnd(i,3));
const L=8192;let N=128,H=null,A=null;
const lift=(x,z)=>{const w=(fb(x,z,3,2)-.5)*1500,q=z+w,n=fb(x,z,5,9);
 const front=Math.exp(-(((q-1250)/640)**2))*(.6+1.4*ss(.3,.68,n)),mid=Math.exp(-(((q-3700)/900)**2))*(.5+1.5*ss(.35,.7,fb(x,z,4,21))),back=ss(4600,6600,q)*(1.5+1.3*fb(x,z,3,33));
 return(.02+front*1.02+mid*1.35+back*1.5)*P.up*ss(60,480,z)};
class Heap{constructor(n){this.k=new Float32Array(n);this.v=new Int32Array(n);this.n=0}push(k,v){let i=this.n++;while(i){const p=(i-1)>>1;if(this.k[p]<=k)break;this.k[i]=this.k[p];this.v[i]=this.v[p];i=p}this.k[i]=k;this.v[i]=v}pop(){const r=this.v[0],n=--this.n,k=this.k[n],v=this.v[n];let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&this.k[c+1]<this.k[c])c++;if(this.k[c]>=k)break;this.k[i]=this.k[c];this.v[i]=this.v[c];i=c}this.k[i]=k;this.v[i]=v;return r}}
const rivers=(steps,dt)=>{const n=N,M=n*n,dx=L/n,F=new Float32Array(M),seen=new Uint8Array(M),ord=new Int32Array(M),rec=new Int32Array(M),dist=new Float32Array(M),U=new Float32Array(M),K=new Float32Array(M),hp=new Heap(M+8);A=new Float32Array(M);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){U[j*n+i]=lift(i*dx,j*dx);K[j*n+i]=.7+.7*fb(i*dx,j*dx,14,50,3)}
 for(let s=0;s<steps;s++){if(s%3==0){seen.fill(0);let c=0;for(let i=0;i<n;i++){H[i]=14;F[i]=14;seen[i]=1;rec[i]=-1;hp.push(14,i)}
  while(hp.n){const p=hp.pop();ord[c++]=p;const pi=p%n,pj=(p/n)|0;for(let b=-1;b<2;b++){const j=pj+b;if(j<0||j>=n)continue;for(let a=-1;a<2;a++){if(!a&&!b)continue;const q=j*n+((pi+a+n)%n);if(seen[q])continue;seen[q]=1;F[q]=Math.max(H[q],F[p]+1e-3);hp.push(F[q],q)}}}
  for(const p of ord){if(p<n)continue;const pi=p%n,pj=(p/n)|0;let best=-1,bs=0,bd=1;for(let b=-1;b<2;b++){const j=pj+b;if(j<0||j>=n)continue;for(let a=-1;a<2;a++){if(!a&&!b)continue;const q=j*n+((pi+a+n)%n),d=dx*(a&&b?Math.SQRT2:1),g=(F[p]-F[q])/d*JIT[(p*31+q*7)&4095];if(g>bs){bs=g;best=q;bd=d}}}rec[p]=best<0?p-n:best;dist[p]=bd}
  A.fill(dx*dx);for(let k=M-1;k>=0;k--){const p=ord[k];if(rec[p]>=0)A[rec[p]]+=A[p]}}
  for(let k=0;k<M;k++){const p=ord[k],r=rec[p];if(r<0)continue;const f=K[p]*.0021*P.cut*dt*Math.pow(A[p],.46)/dist[p],tl=mix(.62,1.05,K[p]-.7);H[p]=Math.min((Math.max(H[p],F[p]-2)+U[p]*dt+f*H[r])/(1+f),H[r]+dist[p]*tl)}}
 console.log(N,'rivers',steps,H.reduce((a,b)=>Math.max(a,b),0).toFixed(0)+' m')};
const grow=()=>{const n=N*2,h=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i/2,v=Math.min(N-1.001,j/2),a=u|0,b=v|0,f=u-a,g=v-b,q=(x,y)=>H[Math.min(N-1,y)*N+(x%N)];h[j*n+i]=mix(mix(q(a,b),q(a+1,b),f),mix(q(a,b+1),q(a+1,b+1),f),g)+(rnd(i,j)-.5)*L/n*.12}N=n;H=h};
H=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)H[j*N+i]=14+rnd(i,j)*4;
const t0=Date.now();rivers(130,9);grow();rivers(60,6);grow();rivers(24,4);grow();rivers(9,2);console.log('rivers',(Date.now()-t0)/1e3|0,'s');
/* raindrops */
const n=N,dx=L/n,Dp=new Float32Array(n*n),hAt=(x,z)=>{const i=x|0,j=z|0,f=x-i,g=z-j,a=j*n+i,b=j*n+(i+1)%n;return[H[a]*(1-f)*(1-g)+H[b]*f*(1-g)+H[a+n]*(1-f)*g+H[b+n]*f*g,(H[b]-H[a])*(1-g)+(H[b+n]-H[a+n])*g,(H[a+n]-H[a])*(1-f)+(H[b+n]-H[b])*f]};
let seed=1;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const put=(x,z,m)=>{const i=x|0,j=z|0,f=x-i,g=z-j,b=(i+1)%n;for(const[q,w]of[[j*n+i,(1-f)*(1-g)],[j*n+b,f*(1-g)],[(j+1)*n+i,(1-f)*g],[(j+1)*n+b,f*g]]){H[q]+=m*w;Dp[q]+=m*w}};
const BR=[];{let t=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const w=Math.max(0,2.3-Math.hypot(a,b));if(w){BR.push([a,b,w]);t+=w}}for(const b of BR)b[2]/=t}
for(let d=0;d<P.rain;d++){let x=R()*n,z=16+R()*(n-19),vx=0,vz=0,v=1,w=1,s=0;for(let k=0;k<70;k++){const[h,gx,gz]=hAt(x,z);vx=vx*.12-gx*.88;vz=vz*.12-gz*.88;const l=Math.hypot(vx,vz);if(l<1e-5)break;vx/=l;vz/=l;const ox=x,oz=z;x=(x+vx+n)%n;z+=vz;if(x>=n)x=0;if(z<3||z>n-3)break;const dh=hAt(x,z)[0]-h,cap=Math.max(-dh/dx,.012)*v*w*5.2;
  if(s>cap||dh>0){const m=dh>0?Math.min(dh,s):(s-cap)*P.sil;s-=m;put(ox,oz,m)}else{const m=Math.min((cap-s)*P.dig,-dh)*.9;s+=m;const i=ox|0,j=oz|0;for(const[a,b,q]of BR){const y=j+b;if(y<0||y>=n)continue;const p=y*n+((i+a+n)%n);H[p]-=m*q;Dp[p]-=m*q*.35}}
  v=Math.sqrt(Math.max(.05,v*v-dh*.32));if(v>6)v=6;w*=.985}}
/* slides settle at the angle loose rock can hold */
for(let s=0;s<10;s++)for(let j=1;j<n-1;j++)for(let i=0;i<n;i++){const p=j*n+i;for(const q of[j*n+(i+1)%n,p+n,(j-1)*n+(i+1)%n]){const e=H[p]-H[q],m=dx*1.35;if(e>m){H[p]-=(e-m)*.25;H[q]+=(e-m)*.25;Dp[q]+=(e-m)*.25}else if(e<-m){H[p]+=(-e-m)*.25;H[q]-=(-e-m)*.25;Dp[p]+=(-e-m)*.25}}}
/* the first few hundred metres are meadow, so the road looks up at the range over low ground */
const keep=Float32Array.from(H);rivers(1,.0001);H=keep;
for(let j=0;j<n;j++){const z=j*dx,k=ss(70,400,z);for(let i=0;i<n;i++){const lo=11+z*.085+9*(fb(i*dx,z,24,70,3)-.45)*ss(20,160,z);H[j*n+i]=mix(lo,H[j*n+i]+lo-14,k)}}
let hi=0;for(const h of H)hi=Math.max(hi,h);console.log((Date.now()-t0)/1e3|0,'s, highest',hi.toFixed(0)+' m');
const pk=(m,f)=>{const o=new Uint8Array(m*m);const k=n/m;for(let j=0;j<m;j++)for(let i=0;i<m;i++){let t=0;for(let b=0;b<k;b++)for(let a=0;a<k;a++)t+=f((j*k+b)*n+i*k+a);o[j*m+i]=Math.max(0,Math.min(255,Math.round(t/k/k)))}return o};
const flow=pk(512,p=>(Math.log2(A[p]/64)-3)*17),silt=pk(512,p=>128+Dp[p]*14);
/* stored as differences from the neighbours, high and low bytes apart, which packs to about a third */
const pack=(w,get)=>{const lo=new Uint8Array(w*w),up=new Uint8Array(w*w);for(let j=0,p=0;j<w;j++)for(let i=0;i<w;i++,p++){const a=i?get(p-1):0,b=j?get(p-w):0,c=i&&j?get(p-w-1):0,d=(get(p)-(i&&j?a+b-c:a+b))|0,z=((d<<1)^(d>>31))&65535;lo[p]=z&255;up[p]=z>>8}return Buffer.concat([lo,up])};
const S=10,raw=Buffer.concat([pack(n,p=>Math.round(Math.max(0,H[p])*S)),pack(512,p=>flow[p]),pack(512,p=>silt[p])]),z=deflateRawSync(raw,{level:9});
if(!process.argv[2]||process.argv.includes('save=1'))writeFileSync('peaks/range.js','/* the worn mountain range, made by tools/erode.mjs: height, water and silt, packed */\nconst RANGE={n:'+n+',m:512,s:'+S+',top:'+hi.toFixed(1)+",d:'"+z.toString('base64')+"'};\n");console.log('packed',(z.length*4/3/1024).toFixed(0)+' KB');
if(process.argv[2]){const px=Buffer.alloc((n*3+1)*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=j*n+i,g=H[j*n+(i+1)%n]-H[j*n+(i+n-1)%n],e=H[Math.min(n-1,j+1)*n+i]-H[Math.max(0,j-1)*n+i],l=1/Math.hypot(g,e,2*dx),sh=Math.max(0,(-g*.6+2*dx*.6-e*.5)*l),t=H[p]/hi,f=flow[(j>>1)*512+(i>>1)]/255,d=(silt[(j>>1)*512+(i>>1)]-128)/127,o=j*(n*3+1)+1+i*3;px[o]=Math.min(255,60+sh*190*(1+d*.4));px[o+1]=Math.min(255,60+sh*190);px[o+2]=Math.min(255,60+sh*170+f*f*90)}
 const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(8+b.length);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc32(b)>>>0,4+b.length);return o},ih=Buffer.alloc(13);ih.writeUInt32BE(n,0);ih.writeUInt32BE(n,4);ih[8]=8;ih[9]=2;writeFileSync(process.argv[2],Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',deflateSync(px)),ch('IEND',Buffer.alloc(0))]))}
