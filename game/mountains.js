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
/* ---------- what covers the ground ---------- */
Object.assign(RU,{uRk:{value:C('#8f877c')},uVg:{value:C('#6a823f')},uVh:{value:C('#837f4a')},uSo:{value:C('#94805e')},uFo:{value:C('#31482a')},uSl:{value:1080},uWd:{value:1},uHot:{value:0},uDawn:{value:0}});
const CLAD={coast:['#8f877c','#6a823f','#837f4a','#94805e','#31482a',1080,1,0],forest:['#857a70','#7d6a35','#8a7440','#8a6c48','#4a4a22',1250,1.1,0],canyon:['#c0693f','#b98a58','#c17a4c','#cc9160','#7c8a55',9e3,0,0],snow:['#5d6b80','#c8d4e4','#c8d4e4','#8d97a6','#33463f',0,.9,0],fire:['#4b3b3f','#4a3f42','#5a4a48','#4a3d3c','#2a2422',9e3,0,1]};
const clad=k=>{const c=CLAD[k]||CLAD.coast;['uRk','uVg','uVh','uSo','uFo'].forEach((n,i)=>RU[n].value.set(c[i]));RU.uSl.value=c[5];RU.uWd.value=c[6];RU.uHot.value=c[7]};
/* cover(place, height, slopes, water): forest, clearing, track. The range and its trees read the same answer. Clearings are cut in blocks with straight edges */
const COVER=`uniform sampler2D uHn,uHw;uniform vec3 uRk,uVg,uVh,uSo,uFo,uLA,uLB,uSB;uniform float uSl,uWd,uHot,uSnow;
 vec4 cover(vec2 p,float h,vec4 n4,vec4 w4){vec2 g=n4.xy*2.-1.;float ny=sqrt(max(1.-dot(g,g),.02)),b=fb3(p*.0052+20.),f=smoothstep(.36,.5,b+smoothstep(140.,330.,p.y)*.1+smoothstep(60.,260.,h)*.08)*smoothstep(900.,640.,h+b*260.)*smoothstep(.6,.72,ny)*smoothstep(.72,.62,w4.r)*smoothstep(150.,230.,p.y)*uWd;f=clamp(f,0.,1.);
  vec2 q=mat2(.94,.34,-.34,.94)*p/250.;q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),e=abs(fract(q)-.5);float cut=step(h2(c+3.7),.34)*smoothstep(.47,.455,max(e.x,e.y))*step(p.y,2300.)*smoothstep(700.,560.,h);
  float tr=(1.-smoothstep(.0,.055,abs(fract(h/38.+p.x*.0011)-.5)))*step(h2(c+3.7),.34)*smoothstep(.5,.49,max(e.x,e.y))*step(p.y,2300.)*smoothstep(700.,560.,h);
  return vec4(f*(1.-cut),f*cut,f*tr,b);}\n`;
/* daylight on the range, and the air in front of it */
const HAZE=`uniform vec3 uRs;uniform float uDawn;vec3 litBy(vec3 c,vec3 N,float ao,float sh){return c*(uRs*max(dot(N,uDir),0.)*sh+(uHor*.5+uZen*.42)*(.62+.38*N.y)*min(ao*1.45,1.12)+uFlash*.4);}
 /* Air scatters blue light about six times as strongly as red. Over kilometres the red of a far peak still gets through while blue is added on the way, so each ridge is bluer than the last.
    The air thins with height, dust and rain add plain grey, and on cool mornings mist lies in the low ground */
 vec3 haze(vec3 c,vec3 v,float D,float y){float mu=dot(v,uDir),thin=exp(-max(.5*(y+uCam.y),0.)/3500.);vec3 bR=${AIR}*thin;float k=(y-uCam.y)/70.,lo=exp(-max(uCam.y,0.)/70.)*(abs(k)<.02?1.:(1.-exp(-clamp(k,-6.,40.)))/k);
  float bM=.000012+uFog*uFog*45.+uMist*.004+uDawn*.0011*lo;vec3 b=bR+bM,t=exp(-b*D),far=mix(uHor,uZen,.3)*(.72+.28*mu*mu),dust=uHor+uSun*.5*pow(max(mu,0.),9.)*(1.-uCloud);return c*t+(far*bR+dust*bM)/b*(1.-t);}\n`;
const clipM=new T.ShaderMaterial({uniforms:Object.assign({},U,RU),vertexShader:RANGEG+`uniform sampler2D uN;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uN,(mod(i,256.)+f+.5)/256.).r;}
 attribute vec4 aB;uniform vec3 uCam;uniform sampler2D uHn;varying vec3 vW;varying vec2 vM;flat varying int vL;varying float vS;
 void main(){vec2 g=position.xz+aB.xy,w=g*aB.z;/* towards its rim a grid slides onto the lines of the coarser one, so the two meet without a gap */
  vec2 e=abs(w-uCam.xz)/(aB.z*${RHALF}.);float a=smoothstep(.7,.95,max(e.x,e.y));w-=mod(g,2.)*aB.z*a;
  vM=onMap(w);vL=int(aB.w);vS=uZ1.x*uZ1.y*cos(w.x*uZ1.y+uZ1.z)+uZ2.x*uZ2.y*cos(w.x*uZ2.y+uZ2.z);vW=vec3(w.x,landH(w),w.y);
  /* crags too small for the map, only where they can be seen and only on steep ground */
  float dt=smoothstep(1500.,500.,length(w-uCam.xz))*smoothstep(150.,320.,vM.y);if(dt>0.){vec4 n=texture2D(uHn,vM/${RP}.);vec2 s=n.xy*2.-1.;float k=smoothstep(.45,.75,length(s));vW.y+=dt*(mix(1.5,9.,k)*(vn(w*.06)-.5)+mix(.5,4.,k)*(vn(w*.17+7.)-.5));}
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:NZ+COVER+HAZE+`varying vec3 vW;varying vec2 vM;flat varying int vL;varying float vS;uniform vec4 uHr[7],uCh;uniform sampler2D uGA,uGB,uGC,uGCn,uW;uniform vec3 uGAm,uGBm,uGCm,uGT;uniform float uWet,uGS,uMl,uMs;
 void main(){vec4 r=uHr[vL];if(vW.x>r.x&&vW.x<r.y&&vW.z>r.z&&vW.z<r.w)discard;if(vM.y<-26.||vM.y>8150.||(vM.y<uCh.z&&vM.y>-140.&&vW.x>uCh.x&&vW.x<uCh.y))discard;
  vec3 v=vW-uCam;float D=length(v);v/=D;vec4 n4=texture2D(uHn,vM/${RP}.,2.4*smoothstep(1800.,5000.,D)),w4=texture2D(uHw,vM/${RP}.);vec2 g=n4.xy*2.-1.;float ny=sqrt(max(1.-dot(g,g),.02));vec3 N=normalize(vec3(g.x-g.y*vS,ny,g.y));
  float near=smoothstep(900.,120.,D),mid=smoothstep(5000.,900.,D),big=fb3(vM*.011),sm=vn(vM*.09),h=vW.y;
  /* rock: the scanned cliff at three sizes, in tilted beds, with its own bumps */
  float ax=smoothstep(.35,.65,abs(N.x)/(abs(N.x)+abs(N.z)+1e-3));vec2 ra=vW.xy,rb=vW.zy;
  #define TRI(t,s,o) mix(texture2D(t,ra*(s)+o),texture2D(t,rb*(s)+o),ax)
 
  vec3 r1=TRI(uGC,.0045,0.).rgb,r2=TRI(uGC,.021,.3).rgb,r3=TRI(uGC,.13,0.).rgb,rk=mix(r1,r2,.5);rk=mix(rk,rk*.5+r3*.5,near)*uGCm;rk=mix(vec3(dot(rk,vec3(.33))),rk,.55);rk=mix(vec3(1.),rk*rk*1.05+.1,uGS);
  float bed=vn(vec2(h*.055+vM.x*.004+big*2.,vM.y*.003))*.6+vn(vec2(h*.19+vM.x*.01,3.))*.4;rk*=uRk*(.66+.68*bed);
  vec3 bn=(TRI(uGCn,.0045,0.).xyz*2.-1.)*.9+(TRI(uGCn,.021,.3).xyz*2.-1.)*1.1*mid+(TRI(uGCn,.13,0.).xyz*2.-1.)*.8*near;vec3 tx=normalize(cross(vec3(0.,1.,0.),N)+1e-4),Nr=normalize(N+(tx*bn.x+cross(N,tx)*bn.y)*.62*uGS);
  /* turf and earth, the same scans as beside the road */
  float gz=vn(vM*.5)*.6*near+.5*(1.-.6*near)+sm*.2;vec3 a=mix(texture2D(uGA,vM*.4).rgb,texture2D(uGA,vM.yx*.0117+.37).rgb,mix(.75,.4,near))*uGAm,b=texture2D(uGB,mix(vM*.043,vM*.31,step(D,160.))).rgb*uGBm;a=mix(vec3(1.),a,uGS);b=mix(vec3(1.),b,uGS);
  vec3 turf=a*mix(uVg,uVh,smoothstep(150.,800.,h+big*260.))*mix(vec3(1.),vec3(1.55,1.3,1.35),smoothstep(420.,126.,abs(vM.y)))*(.62+.5*gz+.3*big)*uGT,soil=b*uSo*(.7+.6*sm);
  /* what grows or lies where: each cover claims its place by slope, height, water and silt */
  vec4 cv=cover(vM,h,n4,w4);float steep=1.-smoothstep(.70,.86,ny+(sm-.5)*.16+(big-.45)*.12);
  float scree=smoothstep(.56,.70,w4.g+(sm-.5)*.1)*smoothstep(60.,240.,h)*(1.-steep*.6),bedk=smoothstep(.52,.72,w4.r+(sm-.5)*.05);
  vec3 c=mix(turf,soil,smoothstep(.52,.72,big*.6+sm*.4)*.5+smoothstep(.9,.8,ny)*.35);
  c=mix(c,rk*1.15+uSo*.12,scree*.75);
  /* forest from afar: dark crowns with lit tops. Close by, real trees stand on it */
  float cr=vn(vM*.14),cr2=vn(vM*.31+9.);vec3 fo=mix(uFo,uLA*.5,step(.8,vn(vM*.02+40.))*.35)*(.45+.95*cr*cr2+.25*cr);c=mix(c,mix(fo,c*vec3(.55,.5,.42),near*.8),cv.x*(1.-steep*.85));
  /* clearings: bare earth, brush in rows, stumps, and tracks that follow the slope */
  if(cv.y>.01){vec2 q=vM/3.4,id=floor(q);float sp=smoothstep(.2,.1,length(fract(q)-.5+(vec2(h2(id),h2(id+7.))-.5)*.5))*step(.45,h2(id+3.))*near;vec3 cl=mix(soil*vec3(1.05,.86,.68),turf*vec3(1.1,1.02,.75),smoothstep(.35,.75,sm*.5+cr2*.5)*.55);cl*=.85+.25*sin(vM.x*.35+vM.y*.12+sm*5.)*mid;cl=mix(cl,vec3(.52,.4,.25),sp*.8);c=mix(c,cl,cv.y*(1.-steep));}
  c=mix(c,uSo*1.25,cv.z*(1.-steep*.5));
  c=mix(c,rk*.85+uSo*.2,bedk*.7*(1.-steep*.5));c=mix(c,rk,steep);N=normalize(mix(N,Nr,max(steep,scree*.6)*.9+.1));
  /* streams: a thread of water in the deepest beds */
  float wt=smoothstep(.74,.80,w4.r)*smoothstep(.93,.98,ny)*mid;c=mix(c,uSB*1.4+vec3(.01,.03,.035),wt*.75);
  if(uMl<=0.&&vM.y<4.4&&uHot<=0.&&uSl<8e3){float l=abs(vM.y);c=mix(c,uSo,smoothstep(4.4,3.2,l)*step(-4.4,vM.y));c=mix(c,vec3(.085,.083,.09),smoothstep(2.85,2.6,l));}
  c*=1.-.3*uWet*(1.-wt);
  /* snow lies on ledges and in gullies, longest where the sun does not reach, and comes down to the coast in winter */
  float line=uSl+(big-.45)*520.+(sm-.5)*90.+N.z*-160.-(150.-n4.z*255.)*2.2,sn=max(smoothstep(line,line+130.,h),uSnow);sn*=smoothstep(.5-.16*smoothstep(1300.,2300.,h),.74-.16*smoothstep(1300.,2300.,h),ny+(bed-.5)*.24+uSnow*.06)*mix(1.,.5+.5*step(.3,cr),cv.x*uSnow);c=mix(c,vec3(.86,.9,.97),sn);N=normalize(mix(N,vec3(g.x-g.y*vS,ny,g.y),sn*.7));
  float sh=1.;if(uDir.y>.02){float up=uDir.y/max(length(uDir.xz),.05),l=26.;vec2 sd=normalize(uDir.xz);for(int i=0;i<8;i++){float hh=textureLod(uHn,(vM+sd*l)/${RP}.,min(float(i)*.5,3.)).a*3060.*(uMs);sh=min(sh,1.-smoothstep(-.02,.07,(hh-h-14.)/l-up));l*=1.75;}}
  float cs=smoothstep(.34,.6,fb3(vM*.00085+uT*vec2(.0035,.001)));sh*=mix(1.,.38+.62*cs,(1.-uNight)*(1.-uCloud*.7));
  c=litBy(c,N,n4.z,sh);c+=sh*uRs*sn*pow(max(dot(reflect(v,N),uDir),0.),24.)*.12;if(wt>.01)c+=uHor*wt*.35*pow(1.-max(-v.y,0.),3.);
  if(uHot>0.){float lv=smoothstep(.7,.8,w4.r+(sm-.5)*.1)*smoothstep(500.,60.,h);c+=vec3(2.2,.42,.05)*lv*(.5+.6*sm)*uHot;}
  c=haze(c,v,D,vW.y);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
const clip=(()=>{const g=new T.InstancedBufferGeometry(),p=[],ix=[],n=RBK+1;for(let j=0;j<n;j++)for(let i=0;i<n;i++)p.push(i,0,j);for(let j=0;j<RBK;j++)for(let i=0;i<RBK;i++){const a=j*n+i;if((i+j)&1)ix.push(a,a+n,a+1,a+1,a+n,a+n+1);else ix.push(a,a+n,a+n+1,a,a+n+1,a+1)}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const b=new T.InstancedBufferAttribute(new Float32Array(16*RINGS.length*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute('aB',b);g.instanceCount=0;
 const o=new T.Mesh(g,clipM);o.frustumCulled=false;o.rl=1;o.renderOrder=.5;scene.add(o);return o})();
const rfr=new T.Frustum(),rbx=new T.Box3();
const peaksLod=()=>{const b=clip.geometry.attributes.aB,f=RU.uHr.value;let n=0;clip.visible=!!peaksOn;if(!peaksOn)return;rfr.setFromProjectionMatrix(m4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 let lo=1e9,hi=-1e9;for(const c of chunks)if(c.id!=null){lo=min(lo,c.id);hi=max(hi,c.id)}RU.uCh.value.x=lo*LEN+1;RU.uCh.value.y=(hi+1)*LEN-1;RU.uRs.value.copy(sun.color).multiplyScalar(sun.intensity/PI);RU.uDawn.value=LV&&!LV.coast?0:ss(5,6.5,hour)*ss(10.5,8,hour)*(1-W[3]*.6);
 f[0].set(0,0,0,0);RINGS.forEach((c,l)=>{const cx=Math.round(eye.x/c/2)*2,cz=Math.round(eye.z/c/2)*2;const h=f[l];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const gx=cx+(i-2)*RBK,gz=cz+(j-2)*RBK,x0=gx*c,z0=gz*c,x1=x0+RBK*c,z1=z0+RBK*c;if(x0>=h.x-c&&x1<=h.y+c&&z0>=h.z-c&&z1<=h.w+c)continue;if(z1<(RU.uMl.value?-9e3:-70)||z0>RP+40)continue;
   rbx.min.set(x0,-20,z0);rbx.max.set(x1,3000,z1);if(!rfr.intersectsBox(rbx))continue;b.setXYZW(n++,gx,gz,c,l)}
  if(f[l+1])f[l+1].set((cx-RHALF+.4)*c,(cx+RHALF-.4)*c,(cz-RHALF+.4)*c,(cz+RHALF-.4)*c)});
 b.needsUpdate=true;clip.geometry.instanceCount=n;woodsLod()};
/* ---------- trees on the slopes: conifers and a few broadleaves, stumps where it was logged ---------- */
const TT=16,TS=9.5,NTI=150,woods=(()=>{const p=[],k=[],tri=(...v)=>{for(const[a,b,c,t]of v){p.push(a,b,c);k.push(t)}},ring=(r,y,n,o=0)=>[...Array(n)].map((_,i)=>[cos((i+o)/n*PI*2)*r,y,sin((i+o)/n*PI*2)*r]);
 const tr=ring(.028,0,4),tu=ring(.018,.3,4);for(let i=0;i<4;i++){const j=(i+1)%4;tri([...tr[i],0],[...tu[i],0],[...tr[j],0],[...tr[j],0],[...tu[i],0],[...tu[j],0])}
 [[.23,.12,.62],[.17,.4,.84],[.105,.66,1.02]].forEach(([r,y,t],l)=>{const a=ring(r,y,7,l*.5);for(let i=0;i<7;i++){const j=(i+1)%7;tri([...a[i],1],[0,t,0,1],[...a[j],1])}});
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('k',new T.Float32BufferAttribute(k,1));g.instanceCount=0;const U2=Object.assign({},U,RU,{uTi:{value:[...Array(NTI)].map(()=>new T.Vector2())}});
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:U2,vertexShader:NZ.replace(/^ vec3 cloudy[^]*$/m,'')+RANGEG.replace(PATH,PATH)+COVER+`attribute float k;uniform vec2 uTi[${NTI}];varying vec3 vC,vN,vW;varying float vA;varying vec2 vG;
  void main(){int t=gl_InstanceID/${TT*TT},i=gl_InstanceID-t*${TT*TT};vec2 id=uTi[t]*${TT}.+vec2(i%${TT},i/${TT}),q=mod(id,512.);float r1=h2(q+.5),r2=h2(q*1.7+9.),r3=h2(q.yx+31.);vec2 w=(id+vec2(r1,r2)*.95)*${TS.toFixed(1)};vec2 M=onMap(w);vG=M;
   vec4 n4=textureLod(uHn,M/${RP}.,0.),w4=textureLod(uHw,M/${RP}.,0.);float h=landH(w);vec4 c=cover(M,h,n4,w4);float D=length(w-uCam.xz);
   float s=(11.+11.*r3)*smoothstep(.2,.4,c.x-r2*.3)*step(.74,sqrt(1.-dot(n4.xy*2.-1.,n4.xy*2.-1.))+.1*r1)*step(c.z,.5),st=step(.3,c.y)*step(c.z,.5);if(st>.5&&r3>.93)st=0.,s=19.;s*=smoothstep(1250.,1050.,D);
   vec3 p=position;float leafy=step(.8,vn(M*.02+40.))*step(r1,.75);if(st>.5){/* a stump */p.y=min(p.y,.1);p.xz*=k>.5?0.:1.6;s=11.;if(D>650.)s=0.;}
   else if(leafy>.5&&k>.5){float yy=p.y;p.xz*=1.5*sin(clamp(yy,.12,1.)*2.6+.35);p.y=.18+yy*.62;}
   float an=r1*6.28;p.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*p.xz;vN=normalize(vec3(p.x,.22+.5*p.y,p.z)+1e-3);p*=s;p.xz+=p.y*p.y*.0006*uWind*sin(uT*1.4+r1*9.);
   vC=k<.5?vec3(.2,.13,.08):mix(uFo*1.15,mix(uLA,uLB,r3)*.62,leafy)*(.55+.75*position.y)*(.75+.5*r2);if(st>.5)vC=vec3(.5,.36,.2);vC=mix(vC,vec3(.84,.89,.96),k*max(uSnow,smoothstep(uSl-60.,uSl+160.,h))*.75*(.3+.7*position.y));vA=n4.z;
   vW=vec3(w.x,h-.6,w.y)+p;gl_Position=s<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,
  fragmentShader:NZ+HAZE+`varying vec3 vC,vN,vW;varying float vA;varying vec2 vG;void main(){vec3 v=vW-uCam;float D=length(v);v/=D;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N*vec3(1.,-1.,1.);float cs=smoothstep(.34,.6,fb3(vG*.00085+uT*vec2(.0035,.001)));cs=mix(1.,.38+.62*cs,(1.-uNight)*(1.-uCloud*.7));vec3 c=litBy(vC,N,vA,cs)+vC*uRs*pow(max(dot(v,uDir),0.),6.)*.35*cs;c=haze(c,v,D,vW.y);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});const o=new T.Mesh(g,m);o.frustumCulled=false;o.rl=1;scene.add(o);return o})();
const woodsLod=()=>{woods.visible=!!peaksOn&&RU.uWd.value>0;if(!woods.visible)return;const s=TT*TS,cx=floor(eye.x/s),cz=floor(eye.z/s),l=[],R2=det=='Low'?3:9;
 for(let j=-R2;j<=R2;j++)for(let i=-R2;i<=R2;i++){const x0=(cx+i)*s,z0=(cz+j)*s;if(z0+s<(RU.uMl.value?-3e3:110))continue;const dd=hypot(x0+s/2-eye.x,z0+s/2-eye.z);if(dd>1330)continue;rbx.min.set(x0,0,z0);rbx.max.set(x0+s,900,z0+s);if(rfr.intersectsBox(rbx))l.push([dd,cx+i,cz+j])}
 l.sort((a,b)=>a[0]-b[0]);const n=min(l.length,NTI);for(let i=0;i<n;i++)woods.material.uniforms.uTi.value[i].set(l[i][1],l[i][2]);woods.geometry.instanceCount=n*TT*TT};
