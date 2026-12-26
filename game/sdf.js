/* sdf.js: rock shaped by signed distance fields */
/* A distance field says how far any point is from the rock. Blocks are blended, cut and worn away as plain numbers, and only at the end is the surface where the distance is zero turned into a mesh */
const N3D=(()=>{const d=new Float32Array(32768);for(let i=0;i<32768;i++)d[i]=rnd(i&255,(i>>8)+91);return d})();
const n3=(x,y,z)=>{const i=floor(x),j=floor(y),k=floor(z);let u=x-i,v=y-j,w=z-k;u*=u*(3-2*u);v*=v*(3-2*v);w*=w*(3-2*w);const a=i&31,b=i+1&31,c=(j&31)<<5,d=(j+1&31)<<5,e=(k&31)<<10,f=(k+1&31)<<10,T3=N3D;
 const p=T3[a|c|e]+(T3[b|c|e]-T3[a|c|e])*u,q1=T3[a|d|e]+(T3[b|d|e]-T3[a|d|e])*u,r=T3[a|c|f]+(T3[b|c|f]-T3[a|c|f])*u,s=T3[a|d|f]+(T3[b|d|f]-T3[a|d|f])*u,m=p+(q1-p)*v,n=r+(s-r)*v;return m+(n-m)*w};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const sBox=(x,y,z,a,b,c,r)=>{const p=abs(x)-a+r,q1=abs(y)-b+r,s=abs(z)-c+r;return hypot(max(p,0),max(q1,0),max(s,0))+min(max(p,q1,s),0)-r};
/* beds of harder and softer stone, split by cracks: this is what turns a smooth lump into a cliff */
const erode=(x,y,z,s)=>{const b=n3(x*.09/s+40,y*.09/s,z*.09/s+40),lay=y*.62/s+b*2.6,l=lay-floor(lay),bed=(l<.18?1-l/.18:l>.86?(l-.86)/.14:0)*.42,cr=abs(n3(x*.21/s,y*.05/s+7,z*.21/s)-.5),cr2=abs(n3(x*.5/s+9,y*.16/s,z*.5/s+3)-.5);
 return((b-.5)*3.4+(n3(x*.4/s,y*.5/s,z*.4/s)-.5)*1.1+bed+ss(.07,0,cr)*1.15+ss(.06,0,cr2)*.42)*s};
/* surface nets: one point in every cell the surface passes through, joined to its neighbours */
const nets=(f,lo,hi,h)=>{const nx=Math.ceil((hi[0]-lo[0])/h)+1,ny=Math.ceil((hi[1]-lo[1])/h)+1,nz=Math.ceil((hi[2]-lo[2])/h)+1,F=new Float32Array(nx*ny*nz),id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],X=1,Y=nx,Z=nx*ny;
 for(let k=0,o=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[o++]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
 const E=[[0,X],[0,Y],[0,Z],[X,X+Y],[X,X+Z],[Y,X+Y],[Y,Y+Z],[Z,X+Z],[Z,Y+Z],[X+Y,X+Y+Z],[X+Z,X+Y+Z],[Y+Z,X+Y+Z]],co=o=>[o%X===o?0:0,0,0],at={};for(const o of[0,X,Y,Z,X+Y,X+Z,Y+Z,X+Y+Z])at[o]=[o==X||o==X+Y||o==X+Z||o==X+Y+Z?1:0,o==Y||o==X+Y||o==Y+Z||o==X+Y+Z?1:0,o==Z||o==X+Z||o==Y+Z||o==X+Y+Z?1:0];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=i+j*Y+k*Z,s=F[o]<0;if((F[o+X]<0)===s&&(F[o+Y]<0)===s&&(F[o+Z]<0)===s&&(F[o+X+Y]<0)===s&&(F[o+X+Z]<0)===s&&(F[o+Y+Z]<0)===s&&(F[o+X+Y+Z]<0)===s)continue;let a=0,b=0,c=0,n=0;
  for(const[p,q1]of E){const u=F[o+p],v=F[o+q1];if((u<0)===(v<0))continue;const t=u/(u-v),A=at[p],B=at[q1];a+=A[0]+(B[0]-A[0])*t;b+=A[1]+(B[1]-A[1])*t;c+=A[2]+(B[2]-A[2])*t;n++}
  id[o]=P.length/3;P.push(lo[0]+(i+a/n)*h,lo[1]+(j+b/n)*h,lo[2]+(k+c/n)*h)}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+j*Y+k*Z,s=F[o]<0;if((F[o+X]<0)!==s)quad(id[o-Y-Z],id[o-Z],id[o],id[o-Y],s);if((F[o+Y]<0)!==s)quad(id[o-X-Z],id[o-X],id[o],id[o-Z],s);if((F[o+Z]<0)!==s)quad(id[o-X-Y],id[o-Y],id[o],id[o-X],s)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(P.length/3>65535?new T.Uint32BufferAttribute(I,1):new T.Uint16BufferAttribute(I,1));g.computeVertexNormals();
 /* the top of the rock in every column, so wheels can stand on it */
 const top=new Float32Array(nx*nz).fill(-99);for(let k=0;k<nz;k++)for(let i=0;i<nx;i++)for(let j=ny-2;j>=0;j--){const o=i+j*Y+k*Z;if(F[o]<0&&F[o+Y]>=0){top[k*nx+i]=lo[1]+(j+F[o]/(F[o]-F[o+Y]))*h;break}}
 return{g,hg:{x0:lo[0],z0:lo[2],h,nx,nz,top}}};
/* height of a rock at a place in its own space, or -99 beside it */
const topAt=(q1,x,z)=>{const u=(x-q1.x0)/q1.h,v=(z-q1.z0)/q1.h,i=floor(u),k=floor(v);if(i<0||k<0||i>=q1.nx-1||k>=q1.nz-1)return-99;const t=q1.top,o=k*q1.nx+i,a=t[o],b=t[o+1],c=t[o+q1.nx],d=t[o+q1.nx+1];if(a<-90||b<-90||c<-90||d<-90)return max(a,b,c,d)<-90?-99:min(a,b,c,d)<-90?-99:a;return mix(mix(a,b,u-i),mix(c,d,u-i),v-k)};
const rockTint=(g,f)=>{const p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){f(p.getX(i),p.getY(i),p.getZ(i),n.getY(i));c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
/* five pieces of coast: a buttress, a ledged wall, an arch, a leaning stack and a tumbled heap. About 16 m long and 10 m high, sea side towards -z */
const CRAG=[
 (x,y,z)=>smin(smin(sBox(x+3.2,y-3.6,z-.6,3.4,4.6,2.9,.5),sBox(x-2.2,y-2.8,z-.1,3.6,3.9,2.5,.5),.8),sBox(x-6.2,y-1.6,z-.9,2.2,2.9,2.4,.4),.7),
 (x,y,z)=>{let d=sBox(x,y-1.2,z+1.6,7.6,2.2,2.2,.4);d=smin(d,sBox(x+.8,y-3,z-.2,6.6,3.6,2.2,.4),.5);return smin(d,sBox(x+2.5,y-5,z-1.7,4.4,3.7,1.8,.4),.5)},
 (x,y,z)=>{const d=smin(sBox(x,y-3.4,z,7.2,5.2,1.9+.25*x*.2,.7),sBox(x+5,y-1,z,2.8,3.2,2.6,.6),1);return smax(d,-(hypot((x-1.2)/3.1,(y-1.6)/4.1,z/9)-1)*3,.7)},
 (x,y,z)=>{const u=x-.09*y,w=z+.05*y;return smin(max(hypot(u,w)-2.5+.11*y-.5*sin(y*.9),y-9.4,-y-3),hypot(x+.7,(y+.6)*1.6,z)-3.9,1.2)},
 (x,y,z)=>{let d=9;for(let i=0;i<7;i++){const a=i*2.4,r=i?1.3+.62*i:0,q1=x-cos(a)*r*1.35,s=z-sin(a)*r*.62,t=y-.6-(i?0:1.3)-.5*rnd(i,5),c=cos(a*2),e=sin(a*2),h=1.5+.9*rnd(i,3);d=min(d,sBox(q1*c+s*e,t+.25*q1,s*c-q1*e,h*1.2,h,h*.95,.35))}return d}];
const cragOf=(i,h)=>{const f=CRAG[i],o=nets((x,y,z)=>{const d=f(x,y,z);return abs(d)>2.8?d:d+erode(x+i*31,y,z,.62)},[-9.6,-3,-5.6],[9.6,11.4,5.6],h);rockTint(o.g,(x,y,z,n)=>{const b=n3(x*.5+i*9,y*1.3,z*.5),m=n3(x*.35,y*.35+20,z*.35);col.set('#a08d78').lerp(C('#6f6258'),b).lerp(C('#c3ab8a'),ss(.5,.9,m)*.6);if(n>.55&&y>2)col.lerp(C('#6d7f3c'),ss(.55,.85,n)*ss(.3,.6,m+.12)*.9);if(y<.6)col.multiplyScalar(mix(.45,1,ss(-.2,.6,y)))});return o};
const crags=CRAG.map((_,i)=>{const n=cragOf(i,.47),f=cragOf(i,.95);return{n:n.g,f:f.g,hg:n.hg}});
/* an island: terraces of cliff stepping up to a green top, on a skirt of sand that runs out under the water */
const isleOf=(s,i,vox)=>{const a=s,b=s*.6,H=s*.36,lh=i==2,k0=clamp(s/60,.75,1.6),HT=[.34,.62,.84,1.02].map(v=>v*H),IN=[0,.13,.3,.5].map(v=>v*b),ox=i*37;/* what depends only on the place, not the height, is worked out once per column */let cz=NaN,cc=[];const colm=(x,z)=>{
  const an=Math.atan2(z/b,x/a),r=hypot(x/a,z/b);if((r-1.2)*b>30)return{e:99};const w=(n3(cos(an)*2.3+ox+9,sin(an)*2.3+9,4)-.5)*.46+(n3(cos(an)*6+ox+9,sin(an)*6+9,14)-.5)*.17,e=(r-.86-w)*b,q=[];if(e<=26)for(let k=0;k<4;k++)q.push(e+IN[k]+(n3(x*.03+ox,k*9.3,z*.03)-.5)*b*.34*(k?1:.3),HT[k]*(1+(n3(x*.018+ox,k*5+40,z*.018)-.5)*.5));return{e,q,s:1.1+max(e,-3)*.2+(n3(x*.12+ox,3,z*.12)-.5)*1.3}};
 const o=nets((x,y,z)=>{if(z!==cz){cz=z;cc=[]}const m=Math.round((x+a*1.1+24)/vox),p=cc[m]||(cc[m]=colm(x,z)),e=p.e;
  if(e>26||y>H*1.25+3)return max(min(e,y),.5+max(0,y+8));
  let d=99;for(let k=0;k<4;k++)d=smin(d,smax(p.q[k*2],y-p.q[k*2+1],1.4*k0),1.1*k0);
  if(lh)d=smin(d,smax(hypot(x,z)-13,y-H*1.0,1.5),2);
  const flat=lh?ss(15,9,hypot(x,z)):0;if(abs(d)<5*k0)d+=erode(x+ox,y,z+ox,k0)*(1-.94*flat);
  return smin(d,y+p.s,.8)},[-a*1.1-24,-6.5,-b*1.12-22],[a*1.1+24,H*1.25+3,b*1.12+22],vox);
 rockTint(o.g,(x,y,z,n)=>{const m=n3(x*.06+ox,y*.1,z*.06),q1=n3(x*.3+ox,y*.3,z*.3);if(y<1.2&&n>.6)col.set('#e6cf9d').lerp(C('#4f6b3e'),y<-1?ss(.5,.75,m)*.6:0);else col.set('#77884a').lerp(C('#5c7142'),m).lerp(C('#a08c74').lerp(C('#6f6056'),q1),ss(.82,.55,n));if(y>-.4&&y<1.4&&n<.7)col.multiplyScalar(.55);if(y<-1.6)col.multiplyScalar(.04+.96*ss(-5.4,-1.6,y))});return o};
