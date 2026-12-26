/* paint.js: glossy flake paint */
/* ---------- clearcoat flake paint: a clear gloss over paint full of tiny metal flakes ---------- */
/* Each flake is a cell on the object with its own tilt, and flashes when it mirrors a light into the eye. Cells double in size with distance so a flake never falls below a pixel: sparkle holds from the bike to the lighthouse. */
const sparkle=(m,o)=>{const base=m.onBeforeCompile,k0=m.customProgramCacheKey,{cell=.0011,spread=.55,dens=.6,gain=1,coat=0,tint=.4,snow=0,far=99,lights=1}=o,n=v=>v.toFixed(5),key=[cell,spread,dens,gain,coat,tint,snow,far,lights].join();
 m.onBeforeCompile=(s,r)=>{base.call(m,s,r);s.uniforms.uFk=U.uFk;
 s.vertexShader='flat varying mat3 vKR;varying vec3 vKP;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {mat3 km=mat3(modelMatrix);
 #ifdef USE_INSTANCING
 km=km*mat3(instanceMatrix);
 #endif
 vec3 ks=max(vec3(length(km[0]),length(km[1]),length(km[2])),1e-5);vKP=position*ks;vKR=mat3(viewMatrix)*mat3(km[0]/ks.x,km[1]/ks.y,km[2]/ks.z);}`);
 s.fragmentShader=`uniform float uFk;flat varying mat3 vKR;varying vec3 vKP;
 vec3 kh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`+s.fragmentShader.replace('#include <opaque_fragment>',`if(uFk>0.){
 float kw=smoothstep(.35,.85,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));vec3 kV=normalize(vViewPosition),kN=normal,kt=mix(vec3(1.),diffuseColor.rgb/max(max(diffuseColor.r,diffuseColor.g),max(diffuseColor.b,.05)),${n(tint)}),kS=vec3(0.);
 float kp=max(length(dFdx(vKP)),length(dFdy(vKP))),kl=max(0.,log2(max(kp*1.5,1e-6)/${n(cell)})),k0=floor(kl),kf=kl-k0,kv=max(dot(kN,kV),0.);vec3 kO=normalize(kN*vKR);float ke=1.-smoothstep(${n(far-1)},${n(far)},kl);
 if(ke>0.)for(int i=0;i<2;i++){float lv=k0+float(i);vec3 q=vKP/(${n(cell)}*exp2(lv)),id=floor(q),h=kh(id+lv*37.);float sp=(i==0?1.-kf:kf)*(1.-smoothstep(.3,.62,length(q-id-.5-(h.yxz-.5)*.4)));if(h.z>${n(dens)}||sp<.02)continue;
  vec3 h2=kh(id.zxy+11.3+lv*19.),fn=normalize(vKR*(kO+${n(spread)}*(h2*2.-1.)));
  vec3 hue=mix(vec3(1.),.45+1.1*h2,.22+.5*kw)*kt;
  #if NUM_DIR_LIGHTS>0
  for(int j=0;j<${lights};j++){vec3 L=directionalLights[j].direction;float a=max(dot(fn,normalize(L+kV)),0.);kS+=hue*directionalLights[j].color*sp*smoothstep(.982,.998,a)*step(0.,dot(kN,L));}
  #endif
  kS+=hue*sp*.05*h.x*(ambientLightColor+vec3(.25))*kv;}
 float kc=1.;outgoingLight*=1.-.24*kw*kv;
 ${snow?'kc=1.-uSnow*smoothstep(-.1,.75,vUp);':''}
 outgoingLight+=kS*${n(gain)}*kc*ke;
 ${coat?`{vec3 r=inverseTransformDirection(reflect(-kV,kN),viewMatrix);float F=.05+.95*pow(1.-kv,5.);vec3 e=mix(uHor*.22,mix(uHor,uZen,pow(max(r.y,0.),.42)),smoothstep(-.08,.06,r.y));outgoingLight=mix(outgoingLight,e,F*${n(coat)}*kc);
  #if NUM_DIR_LIGHTS>0
  {vec3 L=directionalLights[0].direction;float a=max(dot(kN,normalize(L+kV)),0.);outgoingLight+=directionalLights[0].color*(pow(a,520.)*.9+pow(a,60.)*.05)*${n(coat)}*kc*step(0.,dot(kN,L));}
  #endif
 }`:''}
 }
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>k0.call(m)+'|k'+key;m.needsUpdate=true;return m};
