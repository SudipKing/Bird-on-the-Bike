/* smoke.js: smoke and dust in 3D that catches the light */
/* Every puff is a ball of smoke, not a picture of one: the shader walks through it, reads the 3D noise on the way and works out how much sun gets through to each step. It fades where it touches the road and the bike */
const NFU=110,fumeG=(()=>{const g=new T.InstancedBufferGeometry(),p=new T.PlaneGeometry(2,2);g.index=p.index;g.setAttribute('position',p.attributes.position);for(const n of['aP','aC','aS'])g.setAttribute(n,new T.InstancedBufferAttribute(new Float32Array(NFU*4),4).setUsage(T.DynamicDrawUsage));g.instanceCount=0;return g})();
const fumeU={...U,tN:{value:N3},tD:{value:null},uPx:{value:new T.Vector2()},uNF:{value:new T.Vector2(.1,1000)},uLp:{value:V()},uLd:{value:V(1,0,0)},uLk:{value:0}};
const fumeM=new T.ShaderMaterial({uniforms:fumeU,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 aP,aC,aS;varying vec4 P,K,Q;varying vec3 w;void main(){P=aP;K=aC;Q=aS;vec3 z=normalize(cameraPosition-aP.xyz),x=normalize(cross(vec3(0.,1.,0.),z)),y=cross(z,x);w=aP.xyz+(x*position.x+y*position.y)*aP.w*1.06+z*aP.w*.3;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`precision highp sampler3D;varying vec4 P,K,Q;varying vec3 w;uniform sampler3D tN;uniform sampler2D tD;uniform vec2 uPx,uNF;uniform vec3 uSun,uHor,uZen,uDir,uLp,uLd;uniform float uNight,uFog,uFlash,uLk;
 float dn(vec3 q){float r=dot(q,q);if(r>1.)return 0.;vec3 s=q*Q.z*.23+Q.x;float n=textureLod(tN,s+vec3(0.,-Q.y,0.),0.).r*.62+textureLod(tN,s*2.7+vec3(Q.y*.5,-Q.y*1.6,0.),0.).g*.38;return max(0.,n*2.1-.55-r*.8)*(1.-r);}
 void main(){vec3 v=normalize(w-cameraPosition),o=(cameraPosition-P.xyz)/P.w;float b=dot(o,v),c=dot(o,o)-1.,h=b*b-c;if(h<=0.)discard;h=sqrt(h);float t0=max(0.,-b-h),t1=-b+h;
  float z=texture2D(tD,gl_FragCoord.xy*uPx).x*2.-1.;z=2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));vec3 fw=-vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);float lim=z/max(.05,dot(v,fw))/P.w;
  float soft=smoothstep(0.,.35,lim-t0);t1=min(t1,lim);if(t1<=t0)discard;
  float dt=(t1-t0)/STEPS.,t=t0+dt*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.;vec3 S=vec3(0.);float fs=max(dot(v,uDir),0.);
  float ph=.62+.9*pow(fs,5.)+2.2*pow(fs,24.);vec3 su=uSun*ph*mix(2.5,.9,uNight),am=mix(uHor,uZen,.3);
  for(int i=0;i<STEPS;i++){vec3 q=o+v*t;float d=dn(q);if(d>.002){float bs=dot(q,uDir),ch=-bs+sqrt(max(0.,bs*bs+1.-dot(q,q)));
    float od=(d*.35+dn(q+uDir*.22)*.55+dn(q+uDir*.55)*.5)*min(1.,ch)*K.w,li=exp(-od*2.6)*.72+.28*exp(-od*.7);
    float e=1.-exp(-d*K.w*dt*3.4);vec3 l=su*li+am*(.52+.3*q.y)+uFlash*.4;
    if(uLk>0.){vec3 a=P.xyz+q*P.w-uLp;float m=length(a),k=dot(a/m,uLd);l+=vec3(1.,.86,.62)*uLk*smoothstep(.86,.98,k)/(1.+m*m*.12)*(1.+2.*pow(max(dot(a/m,-v),0.),4.));}
    l*=K.rgb;l+=Q.w*vec3(3.,.62,.08)*pow(clamp(.62-q.y*.5,0.,1.),2.)*(.4+d);S+=T*e*l;T*=1.-e;if(T<.03)break;}t+=dt;}
  float a=(1.-T)*soft,f=exp(-pow(uFog*length(P.xyz-cameraPosition),2.));S=mix(uHor*(1.-T),S,f)*soft;if(a<.003)discard;gl_FragColor=vec4(S,a);}`.replace(/STEPS/g,'6')});
const fumeS=new T.Scene(),fumeO=new T.Mesh(fumeG,fumeM);fumeO.frustumCulled=false;fumeS.add(fumeO);
const fumes=[...Array(NFU)].map(()=>({l:0,m:1,p:V(),v:V(),a:0,b:1,c:C('#fff'),k:1,s:0,d:0,h:0,far:0}));let nFm=0,fumeOn=0;
/* life in seconds, radius at birth and at the end, colour, thickness, own glow */
const fume=(x,y,z,vx,vy,vz,life,r0,r1,c,k=1,h=0)=>{if(still)return;const i=16+nFm++%(NFU-16),f=fumes[i];f.p.set(x,y,z);f.v.set(vx,vy,vz);f.l=f.m=life;f.a=r0;f.b=r1;f.c.set(c);f.k=k;f.h=h;f.s=Math.random()*7;f.u=0;f.o=1};
const fumeStep=dt=>{const wx=-(.35+W[3]*2.6),wz=W[3]*.9;for(let i=16;i<NFU;i++){const f=fumes[i];if(f.l<=0)continue;f.l-=dt;f.u+=dt;const k=exp(-2.6*dt);f.v.x=wx+(f.v.x-wx)*k;f.v.z=wz+(f.v.z-wz)*k;f.v.y=.28+(f.v.y-.28)*k;f.p.addScaledVector(f.v,dt)}};
const fumeL=[];const fumeDraw=(rt,depth)=>{fumeL.length=0;for(const f of fumes)if(f.l>0){f.d=f.p.distanceToSquared(cam.position);fumeL.push(f)}fumeOn=fumeL.length?1:0;if(!fumeOn)return;fumeL.sort((a,b)=>b.d-a.d);
 const P=fumeG.attributes.aP,K=fumeG.attributes.aC,Q=fumeG.attributes.aS;fumeL.forEach((f,i)=>{const t=1-f.l/f.m,r=f.a+(f.b-f.a)*Math.pow(t,.55),fade=f.o*ss(0,.06,t)*Math.pow(1-t,1.3)*(f.far?1:ss(.25,1,Math.sqrt(f.d)/r));P.setXYZW(i,f.p.x,f.p.y+(f.far?0:r*.55),f.p.z,r);K.setXYZW(i,f.c.r,f.c.g,f.c.b,f.k*fade*3);Q.setXYZW(i,f.s,f.u*.05+f.s*.3,f.far?1.5:min(1.7,1+r*.5),f.h)});P.needsUpdate=K.needsUpdate=Q.needsUpdate=true;fumeG.instanceCount=fumeL.length;
 fumeU.tD.value=depth;fumeU.uPx.value.set(1/rt.width,1/rt.height);fumeU.uNF.value.set(cam.near,cam.far);R.setClearAlpha(0);R.setRenderTarget(rt);R.render(fumeS,cam);R.setClearAlpha(1)};
/* what the back tyre throws up in a drift: rubber smoke on tarmac, dust on grass, powder on snow, steam on a wet road */
const fumeTyre=(dt,X,Y,Z,grass)=>{S.fq=(S.fq||0)+dt*(low?14:30)*min(1.2,abs(S.sl)*1.3);const th=Math.atan(dz(X))+S.psi+S.sl,cx=cos(th),cz=sin(th),sn=U.uSnow.value>.4,wt=U.uWet.value;while(S.fq>1){S.fq-=1;const s=Math.random(),j=R1(.12),x=X+AX[0]*cx+j*cx,z=Z+AX[0]*cz+j*cz;
  if(sn)fume(x,Y,z,HV.x*.35+R1(.9),.5+s*.8,HV.z*.35+R1(.9),1.1+s*.7,.12,.7+s*.5,'#f6f9ff',.9);else if(grass)fume(x,Y,z,HV.x*.3+R1(.8),.3+s*.5,HV.z*.3+R1(.8),1.4+s,.14,.8+s*.6,U.uLA.value.getHex()&&LV&&!LV.coast?'#b98a62':'#a8946a',.7);
  else fume(x,Y,z,HV.x*.3+R1(.7),.25+s*.45,HV.z*.3+R1(.7),(2.1+s*1.3)*(1-.45*wt),.13,(1.25+s*1.1)*(1-.3*wt),'#dcdad6',(.85+.3*s)*(1-.55*wt))}};
