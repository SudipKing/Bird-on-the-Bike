/* sky-sea.js: sky, sun, sea and the shape of the road */
/* ---------- sky, sun, sea ---------- */
const U={uZen:{value:C('#fff')},uHor:{value:C('#fff')},uSun:{value:C('#fff')},uDir:{value:V(0,1,0)},uNight:{value:0},uT:{value:0},uDisc:{value:1},uI:{value:[...Array(6)].map(()=>new T.Vector4(0,0,1,1))},uCam:{value:V()},uAmp:{value:.6},uWind:{value:.25},uCloud:{value:0},uFog:{value:.0011},uMist:{value:0},uBow:{value:0},uFlash:{value:0},uBk:{value:V()},uRain:{value:0},uWet:{value:0},uSnow:{value:0},uBare:{value:0},uFl:{value:.7},uGA:{value:null},uGB:{value:null},uGC:{value:null},uGAn:{value:null},uGCn:{value:null},uRd:{value:null},uRdn:{value:null},uBa:{value:null},uGAm:{value:V(1,1,1)},uGBm:{value:V(1,1,1)},uGCm:{value:V(1,1,1)},uRdm:{value:V(1,1,1)},uBam:{value:V(1,1,1)},uGS:{value:0},uFk:{value:1},uGK:{value:0},uBS:{value:0},uGT:{value:V(1,1,1)},uLA:{value:C('#5f8a3a')},uLB:{value:C('#7b9a42')},
 uZ1:{value:V(26,.006,0)},uZ2:{value:V(9,.017,1)},uSM:{value:0},uSA:{value:C('#fff').setRGB(.03,.33,.34)},uSB:{value:C('#fff').setRGB(.006,.07,.12)},uLava:{value:0},uAur:{value:0},uRip:{value:null},uO:{value:new T.Vector2()},uR:{value:null},uRM:{value:new T.Matrix4()},uRY:{value:0},uRO:{value:0},uSr:{value:null},uSrM:{value:new T.Matrix4()},uSrY:{value:0},uSrO:{value:0},uSrN:{value:0},uWr:{value:null},uWrM:{value:new T.Matrix4()},uWrY:{value:0},uWrO:{value:0},uRh:{value:null},uRdh:{value:.02},uPo:{value:1},uGl:{value:1},uBolt:{value:new T.Vector4(0,1,0,0)},uPa:{value:0},uSee:{value:0},tU:{value:null},tUd:{value:null},uClA:{value:null},uClB:{value:null},uClF:{value:0}};
/* swell: the same five waves run here for the bike and in the shader for the sea */
const RW=26,WV=[[.9,-.436,34,.3],[.35,.937,21,.2],[-.6,.8,12.5,.115],[.98,.199,7.1,.06],[-.2,-.98,4.3,.03]];
const seaH=(x,z)=>{let h=0;const t=U.uT.value;for(const[a,b,l,m]of WV){const k=PI*2/l;h+=m*(2*Math.pow(max(1e-4,.5+.5*sin((a*x+b*z)*k-t*Math.sqrt(9.8*k))),1.7)-1)}return h*U.uAmp.value*(.3+.7*ss(16,60,zc(x)-z))};
/* value noise from a table: one texture read in place of four hashes */
U.uN={value:(()=>{const d=new Uint16Array(65536);for(let i=0;i<65536;i++)d[i]=T.DataUtils.toHalfFloat(rnd(i%256+.37,(i>>8)+.71));const t=new T.DataTexture(d,256,256,T.RedFormat,T.HalfFloatType);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})()};
const NZ=`uniform sampler2D uN;float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uN,(mod(i,256.)+f+.5)/256.).r;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float fb3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
uniform vec3 uZen,uHor,uSun,uDir,uCam;uniform float uNight,uT,uDisc,uAur,uCloud,uMist,uBow,uFlash,uFog,uWind,uRain;uniform vec4 uBolt;
uniform sampler2D uClA,uClB;uniform float uClF;vec4 cld(vec3 r){vec2 q=vec2(atan(r.z,r.x)/6.2831853+.5,sqrt(clamp(r.y,0.,1.)));vec4 a=mix(texture2D(uClA,q),texture2D(uClB,q),uClF);a.xy*=a.xy;return a;}
 vec3 cloudy(vec3 c,vec3 r){vec4 k=cld(r);float s=max(dot(r,uDir),0.);vec3 am=mix(uHor,uZen,.3)*mix(.8,.62,uCloud);vec3 l=uSun*k.x*(1.9+1.1*pow(s,8.)+2.5*pow(s,60.))*mix(1.,.3,uNight)+am*k.y*mix(1.,.75,uNight);l=mix(uHor*k.a,l,smoothstep(.0,.22,r.y));if(uBolt.w>.004){float g=max(dot(r,normalize(uBolt.xyz)),0.);l+=vec3(.55,.62,1.)*uBolt.w*(pow(g,3.)*.35+pow(g,18.)*1.1+pow(g,90.)*1.6)*(.25+1.5*k.y);}return c*(1.-k.a)+l;}
`;
const skyMat=new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
 fragmentShader:NZ+`varying vec3 d;void main(){vec3 r=normalize(d);float y=max(r.y,0.),s=max(dot(r,uDir),0.);
 vec3 c=mix(uHor,uZen,pow(y,.42));c+=uSun*(pow(s,6.)*.16+pow(s,60.)*.3+pow(s,700.)*.9*uDisc)*(1.-uNight*.8);
 if(uNight>.01&&r.y>0.){vec3 g=r*190.,k=floor(g);float st=h2(k.xy+k.z*vec2(17.3,41.7));vec3 f=fract(g)-.5;c+=uNight*step(.978,st)*smoothstep(.12+.3*fract(st*977.),.0,length(f))*(.35+.9*fract(st*531.))*(.5+.5*sin(uT*2.+st*900.))*1.3;}
 c+=uDisc*uSun*smoothstep(.99935,.9997,s)*mix(7.,2.2,uNight);
 if(r.y>.0)c=cloudy(c,r);
 if(uAur>.01&&r.y>.03){vec2 p=r.xz/(r.y+.22);float s1=0.;for(int i=0;i<3;i++){float k=float(i);float ph=p.x*(.9+.25*k)+vn(p*1.3+uT*.05+k*7.)*1.6+k*1.9;float cu=abs(p.y*.9+sin(ph)*.55-.4-k*.75);s1+=exp(-cu*cu*26.)*(.45+.55*vn(vec2(p.x*7.+k*3.,uT*.35)))*(1.-.2*k);}float hgt=smoothstep(.03,.2,r.y)*smoothstep(.95,.3,r.y);c+=uAur*s1*hgt*mix(vec3(.1,1.05,.5),vec3(.5,.2,1.),smoothstep(.2,.75,r.y))*.85;}
 if(uBow>.01){float an=degrees(acos(clamp(dot(r,-uDir),-1.,1.)));float t=(an-40.)/2.6;if(t>0.&&t<1.)c+=uBow*.3*sin(t*3.1416)*clamp(vec3(1.5-abs(t-.85)*4.,1.3-abs(t-.5)*4.,1.5-abs(t-.12)*4.),0.,1.)*smoothstep(-.02,.1,r.y);}
 c=mix(c,uHor,uMist*smoothstep(.75,.0,y));c+=uFlash*vec3(.16,.18,.27)*(.4+.6*y);
 if(r.y<0.)c=mix(uHor,uHor*vec3(.42,.45,.34),smoothstep(0.,-.25,r.y));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const dome=new T.SphereGeometry(100,32,24), sky=new T.Mesh(dome,skyMat);sky.frustumCulled=false;sky.renderOrder=2;scene.add(sky);
const pm=new T.PMREMGenerator(R);let envRT;
const PATH='uniform vec3 uZ1,uZ2;float zc(float x){return uZ1.x*sin(x*uZ1.y+uZ1.z)+uZ2.x*sin(x*uZ2.y+uZ2.z);}';
/* LV is the level being ridden, or null on the endless road; the road's bends and hills are two waves each, and HL lists where it is missing */
let LV=null;const PZ=[[26,.006,0],[9,.017,1]],PY=[10,[2.2,.009,0],[.9,.023,0]],HL=[];
const zc=x=>PZ[0][0]*sin(x*PZ[0][1]+PZ[0][2])+PZ[1][0]*sin(x*PZ[1][1]+PZ[1][2]), dz=x=>PZ[0][0]*PZ[0][1]*cos(x*PZ[0][1]+PZ[0][2])+PZ[1][0]*PZ[1][1]*cos(x*PZ[1][1]+PZ[1][2]), ddz=x=>-PZ[0][0]*PZ[0][1]*PZ[0][1]*sin(x*PZ[0][1]+PZ[0][2])-PZ[1][0]*PZ[1][1]*PZ[1][1]*sin(x*PZ[1][1]+PZ[1][2]);
const hy=x=>PY[0]+PY[1][0]*sin(x*PY[1][1]+PY[1][2])+PY[2][0]*sin(x*PY[2][1]+PY[2][2]), dh=x=>PY[1][0]*PY[1][1]*cos(x*PY[1][1]+PY[1][2])+PY[2][0]*PY[2][1]*cos(x*PY[2][1]+PY[2][2]);
const hole=x=>{for(const h of HL)if(x>h[0]&&x<h[1])return h;return null},wide=x=>LV&&!LV.coast?LV.rh*Math.sqrt(1+dz(x)**2):2.7;
const TILE=(()=>{/* tileable ripples: height plus slope, so the shader never has to difference noise */
 const N=256,h=new Float32Array(N*N),oct=(x,y,p,s)=>{const i=floor(x),j=floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j),g=(a,b)=>rnd((a%p)+s*17.3,(b%p)+s*5.1);return mix(mix(g(i,j),g(i+1,j),u),mix(g(i,j+1),g(i+1,j+1),u),v)};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,a=.5,p=8;for(let o=0;o<4;o++){v+=a*(1-abs(2*oct(x/N*p,y/N*p,p,o)-1));a*=.48;p*=2}h[y*N+x]=v}
 const d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,g=(a,b)=>h[((b+N)%N)*N+(a+N)%N];d.set([clamp(h[i],0,1)*255,clamp(.5+(g(x+1,y)-g(x-1,y))*3,0,1)*255,clamp(.5+(g(x,y+1)-g(x,y-1))*3,0,1)*255,255],i*4)}
 const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();U.uW={value:TILE};
const WAVE='uniform float uAmp;\n'+PATH+'vec3 swell(vec2 p){vec3 o=vec3(0.);float k,f,s;'+WV.map(([a,b,l,m])=>{const k=PI*2/l;return`k=${k.toFixed(6)};f=dot(p,vec2(${a.toFixed(3)},${b.toFixed(3)}))*k-uT*${Math.sqrt(9.8*k).toFixed(6)};s=max(1e-4,.5+.5*sin(f));o+=${m.toFixed(3)}*vec3(2.*pow(s,1.7)-1.,vec2(${a.toFixed(3)},${b.toFixed(3)})*1.7*k*pow(s,.7)*cos(f));`}).join('\n')+'return o*uAmp*(.3+.7*smoothstep(16.,60.,zc(p.x)-p.y));}';
const seaV=near=>({uniforms:U,defines:near?{NEAR:1}:{},
 vertexShader:'uniform float uT;uniform vec3 uCam;varying vec3 w;varying float hh;\n'+WAVE+'uniform sampler2D uRip;uniform vec2 uO;void main(){vec4 p=modelMatrix*vec4(position,1.);float D=length(p.xz-uCam.xz);hh=swell(p.xz).x;p.y+=hh*exp(-D*.006);\n#ifdef NEAR\nvec2 ru=(p.xz-uO)/'+RW.toFixed(1)+'+.5;p.y+=clamp(texture2D(uRip,ru).r,-.35,.35)*.8;\n#endif\nw=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
 fragmentShader:NZ+WAVE+`varying vec3 w;varying float hh;uniform vec4 uI[6];uniform sampler2D uW,uRip,uSr,uR;uniform vec2 uO;uniform mat4 uSrM,uRM;uniform float uRY,uSrY,uSrO,uSrN,uSM,uPa,uSee;uniform vec3 uSA,uSB;uniform sampler2D tU,tUd;uniform mat4 projectionMatrix;
 float bedAt(vec2 q){return projectionMatrix[3][2]/(texture2D(tUd,q).r*2.-1.+projectionMatrix[2][2]);}
 vec3 sk(vec3 r){vec3 c=mix(uHor,uZen,pow(r.y,.42));return cloudy(c,r);}
 void main(){
 #ifndef NEAR
 vec2 pc=abs(w.xz-uO);if(uPa>.5&&max(pc.x,pc.y)<11.7)discard;
 #endif
 vec3 v=w-uCam;float D=length(v);v/=D;float far=exp(-D*.006),fd=exp(-D*.011);vec3 g=swell(w.xz);
 float d=zc(w.x)-w.z;
 vec3 a=texture2D(uW,w.xz/11.+uT*vec2(.017,.011)).xyz-.5,b=texture2D(uW,w.zx/4.3+uT*vec2(-.021,.03)).xyz-.5,e=texture2D(uW,w.xz/37.-uT*vec2(.006,.008)).xyz-.5;
 vec2 sl=g.yz*far+(a.yz*.75+b.zy*.6*fd+e.yz*.55)*(.3+.7*uWind)*(.45+.55*fd);
 float wash=0.;vec2 ru=(w.xz-uO)/${RW.toFixed(1)}+.5;
 if(ru.x>0.&&ru.x<1.&&ru.y>0.&&ru.y<1.){vec4 r0=texture2D(uRip,ru);float t=1./512.;vec2 rs=vec2(texture2D(uRip,ru+vec2(t,0.)).r-texture2D(uRip,ru-vec2(t,0.)).r,texture2D(uRip,ru+vec2(0.,t)).r-texture2D(uRip,ru-vec2(0.,t)).r)*8.5;sl+=rs/(1.+length(rs)*.55);wash=r0.b;}
 vec3 n=normalize(vec3(-sl.x,1.,-sl.y));
 vec3 r=reflect(v,n);r.y=abs(r.y);float c0=max(dot(-v,n),0.),F=min(.025+.975*pow(1.-c0,5.),.78);
 float day=1.-uNight*.88,L=clamp(uDir.y*1.5+.25,.12,1.)*day*(1.-.5*uCloud);
 float sh=smoothstep(75.,15.,d+e.x*14.);
 vec3 body=mix(uSB,uSA,sh);body=mix(body,vec3(.025,.068,.08),uCloud*.8);
 /* light coming through the raised backs of the waves */
 float lift=clamp(hh/(uAmp*.7+.05)*.5+.5,0.,1.);body+=vec3(.01,.16,.14)*lift*lift*(.35+.9*pow(max(dot(v,normalize(vec3(uDir.x,.0,uDir.z)+1e-3)),0.),3.))*(1.-.5*uCloud);
 vec3 rf=sk(r);float dep=99.;vec3 low=vec3(0.),T3=vec3(0.);
 /* what lies under the surface, bent by the waves, and dimmed by every metre of water its light has crossed: red goes first, then green */
 if(uSee>.5){vec2 q=gl_FragCoord.xy/vec2(textureSize(tU,0));float zs=projectionMatrix[3][2]/(gl_FragCoord.z*2.-1.+projectionMatrix[2][2]),zb=bedAt(q),th=D*(zb/zs-1.);
  vec2 q2=q+n.xz*vec2(-.9,.9)*min(th,2.5)*.055*projectionMatrix[1][1]/(1.+D*.12);float z2=bedAt(q2);if(z2>zs){q=q2;zb=z2;}
  float len=max(D*(zb/zs-1.),0.);vec3 B=uCam+v*(D+len);dep=max(w.y-B.y,0.);float up=dep/max(uDir.y*.6+.4,.4);
  low=texture2D(tU,q).rgb;
  /* sunlight focused by the ripples into a moving net on the sand */
  vec2 cp=B.xz+uDir.xz*dep*.5;vec2 w1=(texture2D(uW,cp*.05+uT*.006).yz-.5)*1.1;float c1=vn(cp*1.25+w1*2.+uT*vec2(.35,.2)),c2=vn(cp*1.7-w1*2.-uT*vec2(.25,.4)+7.),ca=pow(1.-abs(c1-c2),7.);
  low*=1.+(ca*1.5-.38)*exp(-D*.018)*smoothstep(.05,.6,dep)*exp(-dep*.3)*(1.-uCloud)*(1.-uNight*.8)*smoothstep(.02,.3,uDir.y);
  T3=exp(-vec3(.42,.105,.075)*(min(len,60.)+up*.8)*(1.+uCloud*.35));}
 /* the mirrored world, pulled into upright streaks by the waves the way real water does it */
 if(uSrO>.01){vec4 rp=uSrM*vec4(w.x,uSrY,w.z,1.);vec2 q0=rp.xy/rp.w+n.xz*vec2(.09,.16);vec4 t=vec4(0.);float st=.006+.03*length(sl);for(int i=0;i<4;i++){vec2 q=q0+vec2(0.,(float(i)-1.5)*st);vec2 b1=smoothstep(vec2(0.),vec2(.04),q)*smoothstep(vec2(1.),vec2(.96),q);t+=texture2D(uSr,q)*b1.x*b1.y;}
  if(t.a>.01){t/=4.;rf=rf*(1.-t.a*uSrO)+t.rgb*uSrO;}
  if(uSrN>.01){rp=uRM*vec4(w.x,uRY,w.z,1.);vec2 q=rp.xy/rp.w+n.xz*vec2(.09,.16);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){t=texture2D(uR,q)*uSrN;rf=rf*(1.-t.a)+t.rgb;F=mix(F,clamp(F+.3,0.,.75),t.a);}}}
 if(uSee>.5)body=mix(body,mix(uSB,uSA,.55),exp(-dep*.45)*.8);
 vec3 c=mix(body*(L+.1)*(.75+.5*c0)*(1.-T3)+low*T3,rf,F*mix(1.,smoothstep(.0,.12,dep),uSee));
 float gl=max(dot(r,uDir),0.);c+=uSun*(pow(gl,420.)*7.+pow(gl,40.)*.22)*mix(1.,.5,uNight)*(1.-uCloud*.9);
 float fine=texture2D(uW,w.xz/1.7-uT*vec2(.02,.013)).x-.5;float lace=a.x*.5+b.x*.55+fine*.6*fd+.5;
 float k=d+sin(uT*.55)*1.6+e.x*9.;
 float foam=smoothstep(31.,20.,k)*.8+smoothstep(3.,0.,abs(mod(k+uT*1.1,11.)-5.5))*smoothstep(48.,25.,k)*.62;
 /* where the depth is known, foam lies along the true waterline and on the small breakers rolling in over the shallows */
 if(uSee>.5){float s1=dep+sin(uT*.7+e.x*14.+w.x*.05)*.09;foam=smoothstep(.17,.0,s1)*.9+smoothstep(1.3,0.,abs(mod(k+uT*1.1,11.)-5.5))*smoothstep(1.7,.5,dep)*step(.02,dep)*.5*smoothstep(150.,60.,d);}
 foam+=smoothstep(.62,1.05,lift+uWind*.16)*uWind*(.35+.5*uWind)*far;
 for(int i=0;i<6;i++){vec2 q=(w.xz-uI[i].xy)/uI[i].zw;if(uSee<.5)foam+=smoothstep(1.17,1.06,length(q)+a.x*.05+.02*sin(uT*.8))*.8;}
 foam=max(foam,wash*mix(.82,.6,uSee));foam=smoothstep(1.-foam,1.32-foam*.5,lace);
 c=mix(c,(uHor*.55+uSun*.42+.05)*day*(1.+.12*uCloud),clamp(foam,0.,.93)*step(.01,foam));
 if(uSM>1.5){float q=fb3(w.xz*.045+uT*vec2(.02,.013)+a.xy*.5),q2=fb3(w.xz*.21-uT*vec2(.03,.05));float ck=abs(q-.44)*1.7+.45*abs(q2-.44);c=mix(vec3(5.,1.25,.12),vec3(.5,.05,.01),smoothstep(.0,.07,ck));c=mix(c,vec3(.02,.012,.012)+uHor*.05,smoothstep(.05,.15,ck));c+=vec3(1.4,.3,.03)*smoothstep(26.,10.,d)*(.4+.4*sin(uT*.7+w.x*.3))*(1.-smoothstep(.1,.3,ck));}
 else if(uSM>.5){float q=fbm(w.xz*.013+uT*vec2(.012,.004)),q2=fb3(w.xz*.05+uT*vec2(.02,.01));float t=smoothstep(.25,.7,q*.75+q2*.3);c=mix(uSB,uSA,t)*(.55+.75*L*1.4)+uSun*.1*t+uHor*.18;}
 float fg=max(1.-exp(-D*.00055),1.-exp(-D*D*uFog*uFog));c=mix(c,mix(uHor*vec3(.86,.91,1.),uHor,fg),fg);c+=uFlash*.12;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const sea=new T.Mesh((()=>{/* small cells near the eye, huge ones far off */const g=new T.PlaneGeometry(2,2,150,150).rotateX(-PI/2),p=g.attributes.position,f=v=>Math.sign(v)*(abs(v)*40+Math.pow(abs(v),7)*4500);for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i)),0,f(p.getZ(i)));return g})(),new T.ShaderMaterial(seaV(0))),seaP=new T.Mesh(new T.PlaneGeometry(24,24,240,240).rotateX(-PI/2),new T.ShaderMaterial(seaV(1)));seaP.frustumCulled=false;seaP.renderOrder=1;seaP.visible=false;scene.add(seaP);sea.frustumCulled=false;sea.renderOrder=1;scene.add(sea);
/* the sea is drawn after everything solid. Just before it, the picture so far and its depths are copied, so the water can look through itself */
sea.onBeforeRender=()=>post.under(0);seaP.onBeforeRender=()=>post.under(1);
