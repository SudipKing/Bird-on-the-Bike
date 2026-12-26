/* rain.js: rain simulated on the graphics chip */
/* Every drop is a point in a small picture: a shader moves them all each frame, lets the gusts push them, and checks the ground, the sea and
   the bird. A drop that hits something becomes a splash where it struck, then starts again from the clouds */
const RQ=160,NR=RQ*RQ,RB=30,RF={type:T.FloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter},gpuRain=!!R.extensions.get('EXT_color_buffer_float');let dA=new T.WebGLRenderTarget(RQ,RQ,RF),dB=new T.WebGLRenderTarget(RQ,RQ,RF);
/* a map of the ground round the eye, half a metre a cell, that wraps as the bike moves */
const GN=64,GC=.5,gmD=new Uint16Array(GN*GN*2),gmX=new Int32Array(GN*GN).fill(1<<30),gmZ=new Int32Array(GN*GN).fill(1<<30),gmT=new T.DataTexture(gmD,GN,GN,T.RGFormat,T.HalfFloatType);gmT.wrapS=gmT.wrapT=T.RepeatWrapping;gmT.magFilter=gmT.minFilter=T.LinearFilter;gmT.needsUpdate=true;
const gmap=(X,Z,all)=>{const bx=floor(X/GC)-GN/2,bz=floor(Z/GC)-GN/2,w=v=>((v%GN)+GN)%GN;let left=all?1e9:420;for(let j=0;j<GN&&left>0;j++)for(let i=0;i<GN;i++){const gx=bx+w(i-bx),gz=bz+w(j-bz),k=j*GN+i;if(gmX[k]===gx&&gmZ[k]===gz)continue;gmX[k]=gx;gmZ[k]=gz;left--;const x=(gx+.5)*GC,z=(gz+.5)*GC;let y=terra(x,z),s=0;if((!LV||LV.coast)&&y<0){y=0;s=1}gmD[k*2]=T.DataUtils.toHalfFloat(clamp(y,-60,900));gmD[k*2+1]=T.DataUtils.toHalfFloat(s)}if(left<(all?1e9:420))gmT.needsUpdate=true};
const HASH='vec4 h4(vec2 p){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}';
const dropU={tS:{value:null},tG:{value:gmT},uE:{value:V()},uV:{value:V()},uD:{value:0},uSd:{value:0},uAll:{value:1},uBd:{value:V()}},dropS=new T.Scene();
dropS.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:dropU,depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D tS,tG;uniform vec3 uE,uV,uBd;uniform float uD,uSd,uAll;${HASH}
 void main(){vec4 p=texelFetch(tS,ivec2(gl_FragCoord.xy),0),r=h4(gl_FragCoord.xy+uSd*61.7),k=h4(gl_FragCoord.yx+7.);bool born=uAll>.5;
  if(p.w<0.){p.w+=uD*(4.5+3.*k.x);if(p.w>=0.)born=true;}
  else{vec2 g=vec2(sin(p.z*.23+uSd*2.1)+sin(p.x*.31-uSd*3.3),cos(p.x*.27+uSd*2.6));vec3 v=uV*(.82+.36*k.x);v.xz+=g*(.5+.12*length(uV.xz));vec3 o=p.xyz;p.xyz+=v*uD;
   vec2 d=p.xz-uE.xz;p.xz-=${RB}.*floor(d/${RB}.+.5);
   vec3 b=p.xyz-uBd;b.y*=.62;if(dot(b,b)<.13+.1*k.y){p.w=-1.;}
   float gy=texture2D(tG,p.xz/${(GN*GC).toFixed(1)}).x;if(p.w>0.&&p.y<gy){p.y=gy;p.w=-1.;}
   if(p.y<uE.y-10.)born=true;}
  if(born){p=vec4(uE.x+(r.x-.5)*${RB}.,uE.y+(uAll>.5?-6.+15.*r.y:7.5+2.5*r.y),uE.z+(r.z-.5)*${RB}.,1.);}
  gl_FragColor=p;}`})));
/* when rain is drawn on its own, after the motion blur, it checks the picture's depths itself */
const zT={value:null},zOn={value:0},ZTEST='if(uZo>.5&&texelFetch(tZ,ivec2(gl_FragCoord.xy),0).r<gl_FragCoord.z)discard;',ZDEF='uniform sampler2D tZ;uniform float uZo;';
const dropV={...U,tZ:zT,uZo:zOn,tS:{value:null},tG:{value:gmT},uV:{value:V()},uA:{value:0},uPx:{value:.001},uLp:{value:V()},uLd:{value:V(1,0,0)},uLk:{value:0},uNt:{value:0}};
const dropsO=(()=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);g.instanceCount=NR;
 const o=new T.Mesh(g,new T.ShaderMaterial({uniforms:dropV,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`uniform sampler2D tS,tG;uniform vec3 uV,uLp,uLd;uniform float uA,uPx,uLk;varying vec2 q;varying float a,sp,t,lk;
  void main(){ivec2 id=ivec2(gl_InstanceID%${RQ},gl_InstanceID/${RQ});vec4 p=texelFetch(tS,id,0);vec3 to=p.xyz-cameraPosition;float D=length(to);to/=D;q=position.xy;sp=p.w<0.?1.:0.;t=1.+p.w;vec3 w;
   vec3 L=p.xyz-uLp;float ld=length(L);lk=uLk*smoothstep(.86,.97,dot(L/ld,uLd))*smoothstep(16.,1.,ld);
   if(sp<.5){vec3 s=uV*.021;vec3 sd=normalize(cross(to,s));w=p.xyz-s*position.y+sd*position.x*max(.0011,D*uPx*.7);a=uA*smoothstep(15.,8.,D)*smoothstep(.9,2.6,D)*min(1.,.0032/(D*uPx*.7)+.35);}
   else{float r=.022+.055*t;vec3 rt=normalize(cross(to,vec3(0.,1.,0.)));bool sea=texture2D(tG,p.xz/${(GN*GC).toFixed(1)}).y>.5;w=p.xyz+rt*position.x*r+vec3(0.,1.,0.)*(position.y*r*1.25-.004);a=sea?0.:uA*1.25*(1.-t)*smoothstep(11.,6.,D);}
   gl_Position=a<.004?vec4(2.,2.,2.,0.):projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:ZDEF+`uniform vec3 uHor,uSun;uniform float uFlash,uNight;varying vec2 q;varying float a,sp,t,lk;
  void main(){${ZTEST}float k;if(sp<.5)k=(1.-q.x*q.x)*smoothstep(0.,.25,q.y)*smoothstep(1.,.5,q.y);
   else{/* a tiny crown: a few beads flying outwards from a low ring */float x=q.x,y=q.y,ar=t*1.15;k=smoothstep(.16,.02,abs(length(vec2(x,y*2.6))-ar*.8))*.55*step(.0,y);for(int i=0;i<5;i++){float f=(float(i)-2.)*.5;vec2 c=vec2(f*ar*.9,(1.-f*f*.5)*(1.6*t-1.75*t*t)*1.5+.04);k+=smoothstep(.13,.03,length((vec2(x,y)-c)*vec2(1.,1.25)));}k=min(k,1.);}
   vec3 c=uHor*1.25+.1+uFlash*vec3(1.6,1.75,2.2)+lk*vec3(2.6,2.3,1.7);gl_FragColor=vec4(c,k*min(1.,a*(1.+lk*2.+uFlash)));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));o.frustumCulled=false;o.renderOrder=5;o.visible=false;scene.add(o);return o})();
/* beyond the drops, sheets of rain hang in the air and sweep past with the gusts */
const veilU={...U,tZ:zT,uZo:zOn,uK:{value:0},uF:{value:0},uSl:{value:0},uG:{value:0}},veil=(()=>{const g=fuse([13,21,36].map((r,i)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,r*1.5,40,1,true),new T.MeshBasicMaterial({color:new T.Color(i/2,0,0)}));m.position.y=r*.22;return m}),1);
 const o=new T.Mesh(g,new T.ShaderMaterial({uniforms:veilU,transparent:true,depthWrite:false,side:T.BackSide,vertexShader:'attribute vec3 color;varying vec3 p;varying float n;void main(){p=position;n=color.r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NZ+ZDEF+`uniform float uK,uF,uSl,uG;varying vec3 p;varying float n;void main(){${ZTEST}float r=n<.3?13.:n<.7?21.:36.,an=atan(p.z,p.x),y=p.y,s=0.;vec2 dr=vec2(-sin(an),cos(an));float sl=dot(dr,vec2(-1.,.32))*uSl;float x=an*r+y*sl;
   float d=n<.3?26.:n<.7?19.:13.;vec2 c=vec2(x*d,(y+uF*(1.+n*.12))*(.62-.2*n)+h2(vec2(floor(x*d),n*7.+3.))*40.);vec2 i=floor(c),f=fract(c);float h=h2(i+n*31.);float l=.18+.3*fract(h*7.);s=step(.42,h)*smoothstep(.5,.1,abs(f.x-.5))*smoothstep(0.,.2,f.y)*smoothstep(l+.25,l,f.y);
   float g=smoothstep(.3,.75,vn(vec2(an*3.+uG*.55+n*4.,uG*.35+y*.03)));float a=uK*(s*(.2+.3*g)+g*.075*(1.+n))*smoothstep(-r*.52,-r*.3,y)*smoothstep(r*.95,r*.55,y);
   gl_FragColor=vec4(uHor*1.15+.05+uFlash*vec3(.7,.8,1.),a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));o.frustumCulled=false;o.renderOrder=4;o.visible=false;scene.add(o);return o})();
let rainOn=0,squall=0;const rainStep=(dt,on2)=>{const pr=W[1],wind=W[3];
 /* squalls: the wind swells and drops, and everything that reads it sways together */
 squall=on2&&pr>.7?.5+.5*sin(S.t*.61+1.3*sin(S.t*.23))*sin(S.t*.37+2):damp(squall,0,1,dt);U.uWind.value=wind*(1+.75*squall*ss(.6,1,pr));
 if(!gpuRain||!on2){rainOn=0;dropsO.visible=veil.visible=false;return}
 const h=pr*pr,gu=1+.7*squall;dropU.uV.value.set(-wind*(3.5+4.5*h)*gu,-(8.2+3.2*h),wind*(1.2+1.9*h)*gu);
 gmap(eye.x,eye.z,!rainOn);if(dt>0||!rainOn){dropU.uAll.value=rainOn?0:1;dropU.uE.value.copy(eye);dropU.uD.value=min(dt,.05);dropU.uSd.value=S.t%500;dropU.uBd.value.set(world.position.x,world.position.y+1,world.position.z);dropU.tS.value=dA.texture;const o=R.getRenderTarget();R.setRenderTarget(dB);R.render(dropS,ripC);R.setRenderTarget(o);const t=dA;dA=dB;dB=t}rainOn=1;
 dropV.tS.value=dA.texture;dropV.uV.value.copy(dropU.uV.value);dropV.uV.value.x-=HV.x*.75;dropV.uV.value.z-=HV.z*.75;dropV.uA.value=.3+.3*pr;dropV.uPx.value=2*Math.tan(cam.fov*PI/360)/R.domElement.height;dropV.uLp.value.copy(beamU.uLp.value);dropV.uLd.value.copy(beamU.uLd.value);dropV.uLk.value=beamU.uLk.value>0?1:0;
 dropsO.geometry.instanceCount=floor(NR*(.4+.6*h)*(low?.4:1));dropsO.visible=true;veil.visible=pr>.25;veil.position.copy(eye);veilU.uK.value=ss(.25,1,pr)*(low?.7:1);veilU.uF.value=(veilU.uF.value+dt*(9+5*h))%4000;veilU.uSl.value=-dropU.uV.value.x/-dropU.uV.value.y;veilU.uG.value+=dt*(.5+1.6*h)*gu};
