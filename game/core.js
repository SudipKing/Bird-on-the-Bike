/* core.js: renderer, maths helpers and mesh building */
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:false})}catch(e){noGL=1;throw e}

/* ---------- helpers ---------- */
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=c=>new T.Color(c);
const {sin,cos,abs,min,max,PI,exp,hypot,floor}=Math;
const clamp=(v,a,b)=>min(b,max(a,v)), mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const damp=(a,b,k,dt)=>mix(a,b,1-exp(-k*dt));
const rnd=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)};
const noise=(x,y)=>{const i=floor(x),j=floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j);return mix(mix(rnd(i,j),rnd(i+1,j),u),mix(rnd(i,j+1),rnd(i+1,j+1),u),v)};
const M=(c,rough=.6,metal=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...o});
const DS={side:T.DoubleSide}, UP=V(0,1,0), Zv=V(0,0,1);
const tmp=V(),tm2=V(),q=new T.Quaternion(),m4=new T.Matrix4();

R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
/* one air for the whole world: what other materials call fog also scatters blue */
const AIR='vec3(5.8e-6,1.35e-5,3.31e-5)*6.';
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 {float fa=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);vec3 t=exp(-${AIR}*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb*t+fogColor*vec3(.82,.88,1.)*(1.-t),fogColor,fa);}
#endif`;
const scene=new T.Scene(), cam=new T.PerspectiveCamera(34,1,.05,16000);
scene.fog=new T.FogExp2('#fff',.0011);
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const tube=(pts,r,mat,p,n=24)=>add(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),n,r,10),mat);
const rod=(r1,r2,mat,p,seg=12)=>{const g=new T.CylinderGeometry(r2,r1,1,seg);g.translate(0,.5,0);return add(p,g,mat)};
const span=(o,a,b)=>{tmp.copy(b).sub(a);const l=tmp.length();o.position.copy(a);o.quaternion.setFromUnitVectors(UP,tmp.divideScalar(l||1));o.scale.y=l};
const bar=(a,b,r,mat,p,r2=r)=>{const o=rod(r,r2,mat,p);span(o,V(...a),V(...b));return o};

const fuse=(list,tint)=>{const P=[],N=[],K=[],c=new T.Color();for(const o of list){o.updateMatrix();const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix),a=g.attributes;c.copy(tint?o.material.color:new T.Color(1,1,1));for(let i=0;i<a.position.count;i++){P.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));N.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));if(a.color)K.push(a.color.getX(i)*c.r,a.color.getY(i)*c.g,a.color.getZ(i)*c.b);else K.push(c.r,c.g,c.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));return g};
/* parts that never move against each other become one draw call per material */
const bake=(p,skip=[])=>{const by=new Map();for(const o of p.children)if(o.isMesh&&!o.isInstancedMesh&&!o.children.length&&!skip.includes(o)){by.has(o.material)||by.set(o.material,[]);by.get(o.material).push(o)}for(const[m,l]of by)if(l.length>1){const g=fuse(l),c=l.some(o=>o.castShadow);for(const o of l)p.remove(o);add(p,g,m).castShadow=c}};
const ringNormals=(g,rings,seg)=>{const p=g.attributes.position.array,n=g.attributes.normal||(g.setAttribute('normal',new T.BufferAttribute(new Float32Array(p.length),3)),g.attributes.normal),o=n.array;for(let i=0,k=0;i<=rings;i++){const a=(i?i-1:0)*seg,b=(i<rings?i+1:i)*seg;for(let j=0;j<seg;j++,k+=3){const u=(a+j)*3,v=(b+j)*3,l=(i*seg+(j+seg-1)%seg)*3,r=(i*seg+(j+1)%seg)*3,x=p[v]-p[u],y=p[v+1]-p[u+1],z=p[v+2]-p[u+2],X=p[r]-p[l],Y=p[r+1]-p[l+1],Z=p[r+2]-p[l+2];let q=Y*z-Z*y,w=Z*x-X*z,e=X*y-Y*x;const d=1/(Math.sqrt(q*q+w*w+e*e)||1);o[k]=q*d;o[k+1]=w*d;o[k+2]=e*d}}n.needsUpdate=true};
/* a skin stretched over a spine: pts = [x,y,rTop,rBottom,rSide] */
const crom=(a,b,c,d,t)=>.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const sample=(pts,u,o)=>{const n=pts.length-1,i=min(n-1,floor(u)),t=u-i,a=pts[max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[min(n,i+2)];for(let k=0;k<b.length;k++)o[k]=crom(a[k],b[k],c[k],d[k],t);return o};
const Loft=(rings,seg,col)=>{
 const g=new T.BufferGeometry(),pos=new Float32Array((rings+1)*seg*3),cl=new Float32Array(pos.length),ix=[];
 for(let i=0;i<rings;i++)for(let j=0;j<seg;j++){const a=i*seg+j,b=i*seg+(j+1)%seg;ix.push(a,b,a+seg,b,b+seg,a+seg)}
 g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(cl,3));
 const A=[],B=[],t=V(),n=V(),b=V(),c=C('#fff');
 g.shape=(pts,bulge)=>{const N=pts.length-1;let k=0;
  for(let i=0;i<=rings;i++){const u=i/rings*N;sample(pts,u,A);sample(pts,min(N,u+.02),B);t.set(B[0]-A[0],B[1]-A[1],0);if(i==rings){sample(pts,N-.02,B);t.set(A[0]-B[0],A[1]-B[1],0)}t.normalize();n.set(-t.y,t.x,0);
   const f=bulge?bulge(u):1;
   for(let j=0;j<seg;j++){const h=j/seg*PI*2,cy=cos(h),r=max(.0005,cy>0?A[2]:A[3])*cy*f,s=max(.0005,A[4])*sin(h)*f;pos[k]=A[0]+n.x*r;pos[k+1]=A[1]+n.y*r;pos[k+2]=s;
    if(col&&!g.done){c.set('#fff');col(c,u,cy,sin(h));cl[k]=c.r;cl[k+1]=c.g;cl[k+2]=c.b}k+=3}}
  g.attributes.position.needsUpdate=true;if(g.done)ringNormals(g,rings,seg);else g.computeVertexNormals();g.done=1;return g};
 if(!col)cl.fill(1);return g};

/* one feather: root at 0, tip at +x, lying in xz */
const featherGeo=(w,camber,tip=.55,n=9)=>{const p=[],ix=[],c=[];for(let i=0;i<=n;i++){const t=i/n,ww=w*(t<tip?mix(.45,1,ss(0,tip,t)):Math.sqrt(max(0,1-((t-tip)/(1-tip))**2)));for(let j=-1;j<=1;j++){p.push(t,-camber*t*t-(j?.012:0),j*ww*.5);const s=j?1:.8;c.push(s,s,s)}}
 for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=i*3+j;ix.push(a,a+1,a+3,a+1,a+4,a+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return g};
const fx=V(),fy=V(),fz=V();
const lay=(mesh,i,root,d,n,len,wid)=>{fx.copy(d).normalize();fy.copy(n).addScaledVector(fx,-n.dot(fx)).normalize();fz.crossVectors(fx,fy);m4.makeBasis(fx.multiplyScalar(len),fy.multiplyScalar(len),fz.multiplyScalar(wid));m4.setPosition(root);mesh.setMatrixAt(i,m4)};

