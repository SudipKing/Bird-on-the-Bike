/* mountains.js: the worn range behind the coast, from its feet to the horizon */
/* ---------- the land itself: heights, water and silt worked out by tools/erode.mjs ---------- */
const rest=()=>new Promise(r=>setTimeout(r,0)),RP=8192,RN=1024,RGC=RP/RN,peakH=new Float32Array(RN*RN);let peaksOn=0;
const f32T=(d,w,ty,o={})=>{const t=new T.DataTexture(d,w,w,ty==T.FloatType?T.RedFormat:T.RGBAFormat,ty);t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;Object.assign(t,o);t.needsUpdate=true;return t};
/* uHt: heights. uHn: slope across and inland, shelter, height. uHw: water, silt */
const RU={uHt:{value:f32T(peakH,RN,T.FloatType)},uHn:{value:f32T(new Uint8Array(4).fill(128),1,T.UnsignedByteType)},uHw:{value:f32T(new Uint8Array(4).fill(0),1,T.UnsignedByteType)},uHr:{value:[...Array(7)].map(()=>new T.Vector4(0,0,0,0))},uCh:{value:new T.Vector4(0,0,126,0)},uRs:{value:C('#fff')},uMl:{value:0},uMs:{value:1}};
/* height of the range at x along the coast and d metres inland, for the ground near the road */
const rangeH=(x,d)=>{if(!peaksOn)return 11+d*.085;const u=((x/RGC)%RN+RN)%RN,v=clamp(d/RGC,0,RN-1.001),i=floor(u),j=floor(v),f=u-i,g=v-j,a=j*RN+i,b=j*RN+(i+1)%RN;return mix(mix(peakH[a],peakH[b],f),mix(peakH[a+RN],peakH[b+RN],f),g)};
const peaksIn=(async()=>{try{const s=atob(RANGE.d),z=new Uint8Array(s.length);for(let i=0;i<z.length;i++)z[i]=s.charCodeAt(i);
 const b=new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());let at=0;
 const un=(w,out)=>{const n=w*w,p=new Int32Array(n);for(let j=0,k=0;j<w;j++)for(let i=0;i<w;i++,k++){const z=b[at+k]|b[at+n+k]<<8,e=(z>>1)^-(z&1),l=i?p[k-1]:0,u=j?p[k-w]:0;p[k]=e+(i&&j?l+u-p[k-w-1]:l+u);out(k,p[k])}at+=2*n};
 un(RN,(k,v)=>{peakH[k]=v/RANGE.s});await rest();const m=RANGE.m,w=new Uint8Array(m*m*4);un(m,(k,v)=>{w[k*4]=v});un(m,(k,v)=>{w[k*4+1]=v});
 const n=new Uint8Array(RN*RN*4),q1=(i,j)=>peakH[clamp(j,0,RN-1)*RN+((i+RN)%RN)];for(let j=0,k=0;j<RN;j++){if(j%256==255)await rest();for(let i=0;i<RN;i++,k++){const h=peakH[k],gx=(q1(i+1,j)-q1(i-1,j))/(2*RGC),gz=(q1(i,j+1)-q1(i,j-1))/(2*RGC),l=1/Math.sqrt(1+gx*gx+gz*gz),e=(q1(i+5,j)+q1(i-5,j)+q1(i,j+5)+q1(i,j-5))/4-h;n[k*4]=127.5-gx*l*127;n[k*4+1]=127.5-gz*l*127;n[k*4+2]=clamp(150-e*3,40,255);n[k*4+3]=clamp(h/12,0,255)}}
 const mm1={magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4};RU.uHn.value=f32T(n,RN,T.UnsignedByteType,mm1);RU.uHw.value=f32T(w,m,T.UnsignedByteType,mm1);RU.uHt.value.needsUpdate=true;peaksOn=1}catch(e){console.warn('No mountains:',e)}})();
/* ---------- nested grids round the eye, each twice as coarse as the one inside it ---------- */
const RINGS=[4,8,16,32,64,128],RBK=48,RHALF=2*RBK;
const RANGEG=PATH+`uniform sampler2D uHt;uniform float uMl,uMs;
 float hTex(vec2 p){p/=${RGC.toFixed(1)};p.y=clamp(p.y,0.,${RN-1.001});vec2 i=floor(p),f=p-i;ivec2 a=ivec2(int(mod(i.x,${RN}.)),int(i.y)),b=ivec2((a.x+1)%${RN},a.y);return mix(mix(texelFetch(uHt,a,0).r,texelFetch(uHt,b,0).r,f.x),mix(texelFetch(uHt,a+ivec2(0,1),0).r,texelFetch(uHt,b+ivec2(0,1),0).r,f.x),f.y);}
 /* place on the map: along the coast, inland. Lands with a far shore show another part of the range across the water */
 vec2 onMap(vec2 w){float d=w.y-zc(w.x);return uMl>0.&&d<0.?vec2(w.x+3700.,-d-uMl):vec2(w.x,d);}
 float landH(vec2 w){vec2 m=onMap(w);float h=hTex(m);return mix(h,min(h,-12.),smoothstep(3.,24.,-m.y))*(m.y>0.?mix(1.,uMs,smoothstep(150.,900.,m.y)):1.);}\n`;
const clipM=new T.ShaderMaterial({uniforms:Object.assign({},U,RU),vertexShader:RANGEG+`uniform sampler2D uN;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uN,(mod(i,256.)+f+.5)/256.).r;}
 attribute vec4 aB;uniform vec3 uCam;uniform sampler2D uHn;varying vec3 vW;varying vec2 vM;flat varying int vL;varying float vS;
 void main(){vec2 g=position.xz+aB.xy,w=g*aB.z;/* towards its rim a grid slides onto the lines of the coarser one, so the two meet without a gap */
  vec2 e=abs(w-uCam.xz)/(aB.z*${RHALF}.);float a=smoothstep(.7,.95,max(e.x,e.y));w-=mod(g,2.)*aB.z*a;
  vM=onMap(w);vL=int(aB.w);vS=uZ1.x*uZ1.y*cos(w.x*uZ1.y+uZ1.z)+uZ2.x*uZ2.y*cos(w.x*uZ2.y+uZ2.z);vW=vec3(w.x,landH(w),w.y);
  /* crags too small for the map, only where they can be seen and only on steep ground */
  float dt=smoothstep(1500.,500.,length(w-uCam.xz))*smoothstep(150.,320.,vM.y);if(dt>0.){vec4 n=texture2D(uHn,vM/${RP}.);vec2 s=n.xy*2.-1.;float k=smoothstep(.45,.75,length(s));vW.y+=dt*(mix(1.5,9.,k)*(vn(w*.06)-.5)+mix(.5,4.,k)*(vn(w*.17+7.)-.5));}
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:NZ+`varying vec3 vW;varying vec2 vM;flat varying int vL;varying float vS;uniform vec4 uHr[7],uCh;uniform sampler2D uHn,uHw;uniform vec3 uRs;uniform float uSnow;
 void main(){vec4 r=uHr[vL];if(vW.x>r.x&&vW.x<r.y&&vW.z>r.z&&vW.z<r.w)discard;if(vM.y<-26.||vM.y>8150.||(vM.y<uCh.z&&vM.y>-140.&&vW.x>uCh.x&&vW.x<uCh.y))discard;
  vec4 n4=texture2D(uHn,vM/${RP}.),w4=texture2D(uHw,vM/${RP}.);vec2 g=n4.xy*2.-1.;float ny=sqrt(max(1.-dot(g,g),.02));vec3 N=normalize(vec3(g.x-g.y*vS,ny,g.y));
  float st=smoothstep(.86,.66,ny);vec3 c=mix(vec3(.16,.2,.07),vec3(.3,.27,.23),st);c=mix(c,vec3(.36,.33,.27),smoothstep(.54,.7,w4.g)*.7);c=mix(c,vec3(.8,.85,.92),max(uSnow,smoothstep(1300.,1700.,vW.y))*(1.-st*.8));
  vec3 L=uRs*max(dot(N,uDir),0.)+(uHor*.45+uZen*.5)*(.6+.4*N.y)*n4.z*1.25+uFlash*.4;c*=L;
  float D=length(vW-uCam);c=mix(c,uHor,1.-exp(-D*(.00013+uFog*uFog*30.+uMist*.004)));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
const clip=(()=>{const g=new T.InstancedBufferGeometry(),p=[],ix=[],n=RBK+1;for(let j=0;j<n;j++)for(let i=0;i<n;i++)p.push(i,0,j);for(let j=0;j<RBK;j++)for(let i=0;i<RBK;i++){const a=j*n+i;if((i+j)&1)ix.push(a,a+n,a+1,a+1,a+n,a+n+1);else ix.push(a,a+n,a+n+1,a,a+n+1,a+1)}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const b=new T.InstancedBufferAttribute(new Float32Array(16*RINGS.length*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute('aB',b);g.instanceCount=0;
 const o=new T.Mesh(g,clipM);o.frustumCulled=false;o.rl=1;o.renderOrder=.5;scene.add(o);return o})();
const rfr=new T.Frustum(),rbx=new T.Box3();
const peaksLod=()=>{const b=clip.geometry.attributes.aB,f=RU.uHr.value;let n=0;clip.visible=!!peaksOn;if(!peaksOn)return;rfr.setFromProjectionMatrix(m4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 let lo=1e9,hi=-1e9;for(const c of chunks)if(c.id!=null){lo=min(lo,c.id);hi=max(hi,c.id)}RU.uCh.value.x=lo*LEN+1;RU.uCh.value.y=(hi+1)*LEN-1;RU.uRs.value.copy(sun.color).multiplyScalar(sun.intensity/PI);
 f[0].set(0,0,0,0);RINGS.forEach((c,l)=>{const cx=Math.round(eye.x/c/2)*2,cz=Math.round(eye.z/c/2)*2;const h=f[l];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const gx=cx+(i-2)*RBK,gz=cz+(j-2)*RBK,x0=gx*c,z0=gz*c,x1=x0+RBK*c,z1=z0+RBK*c;if(x0>=h.x-c&&x1<=h.y+c&&z0>=h.z-c&&z1<=h.w+c)continue;if(z1<(RU.uMl.value?-9e3:-70)||z0>RP+40)continue;
   rbx.min.set(x0,-20,z0);rbx.max.set(x1,3000,z1);if(!rfr.intersectsBox(rbx))continue;b.setXYZW(n++,gx,gz,c,l)}
  if(f[l+1])f[l+1].set((cx-RHALF+.4)*c,(cx+RHALF-.4)*c,(cz-RHALF+.4)*c,(cz+RHALF-.4)*c)});
 b.needsUpdate=true;clip.geometry.instanceCount=n};
