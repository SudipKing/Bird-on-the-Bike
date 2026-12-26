/* materials.js: plaster, roof tiles, wood, stone, paint and straw with relief and shine of their own */
/* ---------- the textures, worked out from a height for every point ---------- */
/* layers: 0 plaster, 1 roof tiles, 2 wood (grain along the first direction), 3 stone blocks, 4 paint, 5 straw. One picture keeps slope, roughness and shade, the other the colour */
const MS=256,MNL=6,matTex=(()=>{const wait=()=>new Promise(f=>setTimeout(f,0)),A=new Uint8Array(MS*MS*4*MNL).fill(128),B=new Uint8Array(MS*MS*4*MNL).fill(128),h=new Float32Array(MS*MS),al=new Float32Array(MS*MS*3),ro=new Float32Array(MS*MS);
 const vn2=(x,y,p,q1,s)=>{const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),m=(a,n)=>(a%n+n)%n,H1=(a,b)=>N3D[(m(a,p)*73+m(b,q1)*157+s*911)&32767];return mix(mix(H1(i,j),H1(i+1,j),u),mix(H1(i,j+1),H1(i+1,j+1),u),v)},
 fb=(u,v,a,b,s,o=3)=>{let t=0,k=.5;for(let i=0;i<o;i++){t+=k*vn2(u*a,v*b,a,b,s+i);a*=2;b*=2;k*=.5}return t/(1-Math.pow(.5,o))},
 F2=[(u,v)=>{const a=fb(u,v,5,5,1,4),t=fb(u,v,4,22,2,2),k=.93+.13*a,d=.05*fb(u,v,3,6,5,3);return[.35*a+.22*t+.12*fb(u,v,60,60,6,1),k-d*.6,k-d,k-d*1.7,.93]},
  (u,v)=>{const c=u*4,i=floor(c),f=c-i-.5,r=v*4,j=floor(r),g=r-j,b=Math.sqrt(max(0,1-f*f*4)),t=N3D[(i*37+(j&3)*101)&1023],m=fb(u,v,8,8,8,3),k=(.72+.5*t)*(.85+.3*m)*(.55+.45*b)*(g>.93?.6:1);return[b*1.2+.7*(1-g)+.12*m,k,k*(.94+.1*m),k*(.9+.16*m),.72+.2*m]},
  (u,v)=>{const r=v*5,j=floor(r),g=r-j,s=j*17+3,e=ss(0,.035,g)*ss(1,.965,g),w=fb(u,v,2,14,s,2)*.35,l=fb(u,v+w*.05,3,64,20,2),kn=N3D[s*7&1023],kx=(u-kn)*5,ky=(g-.5)*1.1,kd=hypot(kx,ky),q1=ss(.32,.1,kd),ring=.5+.5*sin(kd*46),k=(.72+.42*l)*(.86+.28*N3D[s*13&1023])*mix(1,.5+.3*ring,q1)*(.35+.65*e);return[.5*l*(1-q1)+.3*ring*q1+1.1*e,k*1.03,k,k*.95,.62+.25*l]},
  (u,v)=>{const r=v*4,j=floor(r),g=r-j,o=(j&1)*.5+.12*N3D[j*31&1023],n=2,c=u*n+o,i=floor(c),f=c-i,w=.012+.012*fb(u,v,9,9,40,2),a=ss(w,w+.05,min(f,1-f)*.75)*ss(w*1.4,w*1.4+.09,min(g,1-g)),t=N3D[((i%n+n)%n)*53+j*19+400],m=fb(u,v,14,14,30,3),k=mix(.78,.84+.3*t,a)*(.8+.4*m);return[a*(1.7+.5*t)+.7*m*a+.3*fb(u,v,40,40,33,2),k*(1+.05*t),k,k*(.98-.05*t),.88]},
  (u,v)=>{const a=fb(u,v,16,16,50,2),c=ss(.77,.82,fb(u,v,7,7,55,3)),k=.98+.04*a-.2*c;return[.12*a-.35*c,k,k,k,.34+.5*c]},
  (u,v)=>{const a=fb(u,v,60,5,60,2),b=fb(u,v,9,70,64,2),l=max(a,b),k=.55+.85*l;return[1.5*l,k,k*.98,k*.86,.95]}],REL=[2.2,5,2.4,4.6,1.2,3.6];
 /* a few rows at a time while the loading bar is up, so the page never locks */
 (async()=>{for(let L=0;L<MNL;L++){let lo=9,hi=-9,t0=performance.now();for(let y=0,o=0;y<MS;y++){if(performance.now()-t0>12){await wait();t0=performance.now()}for(let x=0;x<MS;x++,o++){const q1=F2[L](x/MS,y/MS);h[o]=q1[0];lo=min(lo,q1[0]);hi=max(hi,q1[0]);al[o*3]=q1[1];al[o*3+1]=q1[2];al[o*3+2]=q1[3];ro[o]=q1[4]}}
  for(let y=0,o=0;y<MS;y++)for(let x=0;x<MS;x++,o++){const k=REL[L],dx=(h[y*MS+(x+1)%MS]-h[y*MS+(x+MS-1)%MS])*k,dy=(h[((y+1)%MS)*MS+x]-h[((y+MS-1)%MS)*MS+x])*k,l=1/Math.sqrt(dx*dx+dy*dy+1),p=(L*MS*MS+o)*4;A[p]=127.5-dx*l*127;A[p+1]=127.5-dy*l*127;A[p+2]=255*clamp(ro[o],0,1);A[p+3]=255*(.35+.65*(h[o]-lo)/(hi-lo+1e-4));for(let j=0;j<3;j++)B[p+j]=clamp(al[o*3+j]*127.5,0,255);B[p+3]=255}await wait()}for(const t of tx)t.needsUpdate=true})();
 const tx=[A,B].map(d=>{const t=new T.DataArrayTexture(d,MS,MS,MNL);t.format=T.RGBAFormat;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t});return tx})();
/* Each corner of a building knows what it is made of. The picture is laid on from the side it faces, or wound round for towers, so nothing stretches */
const matH=s=>{s.uniforms.uMA={value:matTex[0]};s.uniforms.uMB={value:matTex[1]};after(s,`vUp=normal.y;vRn=0.;{mat3 km=mat3(modelMatrix);vId=vec2(0.);
 #ifdef USE_INSTANCING
 km=km*mat3(instanceMatrix);vId=fract(instanceMatrix[3].xz*.173);
 #endif
 vec3 ks=max(vec3(length(km[0]),length(km[1]),length(km[2])),1e-5);vO=position*ks;vOV=mat3(viewMatrix)*mat3(km[0]/ks.x,km[1]/ks.y,km[2]/ks.z);vMt=mt;}`,'matl(diffuseColor.rgb);'+SNOWCAP);
 s.vertexShader='attribute float mt;flat varying float vMt;flat varying mat3 vOV;flat varying vec2 vId;varying vec3 vO;\n'+s.vertexShader;
 s.fragmentShader=`flat varying float vMt;flat varying mat3 vOV;flat varying vec2 vId;varying vec3 vO;uniform sampler2DArray uMA,uMB;vec3 mNr;float mRg,mAO;
 void matl(inout vec3 c){vec3 fn=normalize(cross(dFdx(vO),dFdy(vO))),a=abs(fn),X,Y;float N=floor(vMt/10.+.01),t=vMt-N*10.,L=t>5.5?2.:t,sc=t<.5?2.4:t<1.5?1.2:t<2.5?.85:t<3.5?1.5:t<4.5?1.:t<5.5?.9:.85;vec2 q;
  if(N>.5&&a.y<.8){q=vec2(atan(vO.z,vO.x)*.159155*N,vO.y/sc);X=normalize(vec3(-vO.z,0.,vO.x));Y=vec3(0.,1.,0.);}
  else{if(a.y>.7){q=vO.xz;X=vec3(1.,0.,0.);Y=vec3(0.,0.,1.);}else if(a.x>a.z){q=vO.zy;X=vec3(0.,0.,1.);Y=vec3(0.,1.,0.);}else{q=vO.xy;X=vec3(1.,0.,0.);Y=vec3(0.,1.,0.);}q=q/sc+vId;}
  if(t>5.5){q=q.yx;vec3 z=X;X=Y;Y=z;}vec2 dx=dFdx(q),dy=dFdy(q);if(N>.5){dx.x-=N*floor(dx.x/N+.5);dy.x-=N*floor(dy.x/N+.5);}
  vec4 n=textureGrad(uMA,vec3(q,L),dx,dy);c*=textureGrad(uMB,vec3(q,L),dx,dy).rgb*2.;mAO=n.w;c*=mix(1.,mAO,.45);vec2 e=n.xy*2.-1.;mNr=X*e.x+Y*e.y;mRg=n.z;}\n`+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mRg,mRg*.3,uWet*.8);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vOV*mNr);')
 .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {vec3 Ve=normalize(vViewPosition),wr=inverseTransformDirection(reflect(-Ve,normal),viewMatrix);float g=1.-roughnessFactor,F=.04+.96*pow(1.-max(dot(Ve,normal),0.),5.)*g;reflectedLight.indirectSpecular+=mix(uHor,uZen,smoothstep(0.,.6,wr.y))*F*g*g*mAO*(1.-uSnow);}`)};
const BM=()=>{const m=new T.MeshStandardMaterial({color:'#fff',vertexColors:true,roughness:1,metalness:0,envMapIntensity:0}),p=LM('#fff',{},matH);m.onBeforeCompile=p.onBeforeCompile;m.customProgramCacheKey=()=>'B'+matH;return m};
const buildM=BM(),glossM=sparkle(BM(),{...GLOSS,coat:.3});
/* which colour stands for which stuff */
const matOf=(g,map)=>{if(g.attributes.mt)return g;const c=g.attributes.color,m=new Float32Array(c.count).fill(4),K=Object.entries(map).map(([k,v])=>[C(k),v]);for(let i=0;i<c.count;i++)for(const[k,v]of K)if(abs(c.getX(i)-k.r)+abs(c.getY(i)-k.g)+abs(c.getZ(i)-k.b)<2e-3){m[i]=v;break}g.setAttribute('mt',new T.BufferAttribute(m,1));return g};
const STUFF={'#f4ecdc':0,'#efe3cf':0,'#c4633f':1,'#b95a39':1,'#e6d9c2':3,'#cbbda4':3,'#c9b79a':3,'#3f6f86':6,'#33505f':6,'#7a4a34':2,'#7a5238':2};
matOf(houseG,STUFF);matOf(millG,{'#f7f1e4':83,'#a8482f':61,'#b9ac96':93,'#2b5f86':6,'#33505f':6,'#5c4636':2});matOf(sailG,{'#4a382b':2,'#5c4636':2,'#fff6e2':0});matOf(baleG,{'#d9b45c':5,'#b98f3c':5,'#c79f4a':5,'#dcbb68':5});matOf(benchG,{'#9a6a3f':2});matOf(poleG,{'#7a6350':6,'#6b5645':2});
matOf(jettyG,{'#9a7a56':2,'#8c6d4b':2,'#a78862':2,'#6f5439':2,'#5e4630':6});matOf(crateG,{'#b08a58':2,'#8a6840':2,'#8a5f3a':6});matOf(stallG,{'#7a5a3c':6,'#a57b50':2,'#8d6440':2,'#c49a63':2});matOf(fenceG,{'#f2ede0':6,'#fbf7ec':6});matOf(dinghyG,{'#b98f5e':2,'#a57b50':2,'#d9b98a':2});matOf(postsG,{'#6b4d34':6,'#8a6444':2});matOf(setG,{'#8d877a':3});matOf(linePG,{'#8a6a48':6});
/* ---------- a house up close: every roof tile is there, with rafters, gutters, corner stones, window frames and slatted shutters ---------- */
const tilesOn=(w,h,d,sd)=>{const P=[],N=[],K=[],L=hypot(d/2,h),nc=Math.round(w/.29),nr=Math.ceil(L/.31),cw=w/nc,a=C('#b9532f'),b=C('#d98a5c'),m=C('#7d3f2c'),k=new T.Color();
 for(const s of[-1,1]){const D=[h/L,-s*d/2/L],U1=[d/2/L,s*h/L];for(let r=0;r<nr;r++)for(let c=0;c<nc;c++){const e=rnd(c+sd*7,r+(s>0?50:0)),t0=r*L/nr-.05,t1=min(t0+L/nr+.07,L+.02),x=(c+.5)*cw-w/2+(e-.5)*.02;k.copy(a).lerp(b,rnd(c,r*3+sd)).lerp(m,e>.86?.6:0);
  const pt=(i,t,u)=>{const g=i/4*PI,q=sin(g)*.085+u;return[x+cos(g)*cw*.53,q*U1[0]+D[0]*t,s*d/2+D[1]*t+q*U1[1]]},nn=i=>{const g=i/4*PI;return[cos(g),sin(g)*U1[0],sin(g)*U1[1]]};
  for(let i=0;i<4;i++){const v=[pt(i,t0,.045),pt(i+1,t0,.045),pt(i,t1,.01),pt(i+1,t1,.01)],n=[nn(i),nn(i+1),nn(i),nn(i+1)];for(const j of s>0?[0,1,2,1,3,2]:[0,2,1,1,2,3]){P.push(...v[j]);N.push(...n[j]);const f=j<2?1:.62;K.push(k.r*f,k.g*f,k.b*f)}}}}
 const g=new T.BufferGeometry();for(const[n,v]of[['position',P],['normal',N],['color',K]])g.setAttribute(n,new T.Float32BufferAttribute(v,3));return g};
const houseN=(()=>{const PL='#f4ecdc',PQ='#efe3cf',ST='#cbbda4',WD='#7a5238',FR='#fffaf0',SH='#3f6f86',l=[],p=(g,c,...a)=>l.push(part(g,c,...a));
 const roof2=(x,y,z,w,h,d,wd,sd)=>{const L=hypot(d/2,h),an=Math.atan2(h,d/2),k=wd/d;p(roofG(w-.66,h*k,wd),x>1?PQ:PL,x,y+h*(1-k)-.02,z);for(const s of[-1,1]){p(Bx(w,.05,L),WD,x,y+h/2-.045,z+s*d/4,s*an);p(Bx(w+.02,.16,.05),WD,x,y-.06,z+s*(d/2-.02));for(let i=0;i<floor(w/.7);i++)p(Bx(.09,.1,.62),WD,x-w/2+.4+i*.7,y-.02+.1,z+s*(d/2-.36),s*an);p(new T.CylinderGeometry(.075,.075,w,7,1,true,-PI/2,PI),'#8f9a9c',x,y-.02,z+s*(d/2+.07),0,0,PI/2)}
  p(tilesOn(w,h,d,sd),'#fff',x,y,z);const nr=floor(w/.36);for(let i=0;i<nr;i++)p(new T.CylinderGeometry(.12,.135,.4,7,1,true,-PI/2,PI),'#c4633f',x-w/2+.2+i*w/nr,y+h+.02,z,0,PI/2*0,PI/2)};
 p(Bx(7,8,5),PL,0,.6);p(Bx(3.4,6.2,4),PQ,4.6,.2,.3);roof2(0,4.6,0,7.7,1.9,6,5,1);roof2(4.6,3.3,.3,3.9,1.4,4.8,4,2);
 p(Bx(7.08,3.7,5.08),ST,0,-1.62);p(Bx(3.46,3.4,4.08),ST,4.62,-1.47,.3);for(const[x,z]of[[-3.5,-2.5],[-3.5,2.5],[3.5,-2.5],[3.5,2.5]])for(let i=0;i<11;i++)p(Bx(i%2?.56:.34,.36,i%2?.34:.56),ST,x-Math.sign(x)*(i%2?.25:.14),.42+i*.385,z-Math.sign(z)*(i%2?.14:.25));
 p(Bx(.72,1.5,.72),'#e6d9c2',-2,6.1);p(Bx(.9,.14,.9),'#b95a39',-2,6.9);for(const x of[-.18,.18])p(Cy(.1,.13,.42,9),'#c4633f',-2+x,7.15);
 p(Bx(1.6,.2,.75),ST,.2,.02,-2.8);p(Bx(1.3,.14,.2),ST,.2,2.24,-2.52);for(const x of[-.58,.58])p(Bx(.14,2.2,.16),FR,.2+x,1.12,-2.52);p(Bx(1.02,2.1,.08),SH,.2,1.05,-2.52);for(const y of[.55,1.5])for(const x of[-.24,.24])p(Bx(.36,.7,.03),'#33505f',.2+x,y,-2.57);p(new T.SphereGeometry(.045,8,6),'#d9a63a',.56,1.08,-2.6);
 for(const[x,y]of[[-2.2,2.9],[2.3,2.9],[-2.2,1.1]]){for(const s of[-1,1]){p(Bx(.09,1.36,.13),FR,x+s*.56,y,-2.53);p(Bx(1.2,.09,.13),FR,x,y+s*.63,-2.53)}p(Bx(.045,1.2,.08),FR,x,y,-2.545);p(Bx(1.1,.04,.08),FR,x,y+.15,-2.545);p(Bx(1.42,.1,.3),ST,x,y-.72,-2.62);if(y>2)for(const s of[-1,1]){const X=x+s*.88;p(Bx(.5,1.3,.035),'#33505f',X,y,-2.52);for(const e of[-1,1]){p(Bx(.05,1.3,.07),SH,X+e*.225,y,-2.54);p(Bx(.5,.06,.07),SH,X,y+e*.62,-2.54)}for(let i=0;i<11;i++)p(Bx(.42,.075,.02),SH,X,y-.53+i*.106,-2.55,.6)}}
 for(const z of[-1.1,1.1]){p(Bx(.06,1.1,.9),'#33505f',-3.52,2.9,z);for(const s of[-1,1]){p(Bx(.12,1.3,.09),FR,-3.52,2.9,z+s*.48);p(Bx(.12,.09,1.05),FR,-3.52,2.9+s*.6,z)}p(Bx(.09,.04,.9),FR,-3.53,3.05,z)}
 p(Bx(1.1,.24,.24),'#7a4a34',-2.2,.52,-2.72);for(let i=0;i<9;i++)p(new T.IcosahedronGeometry(.075+.03*rnd(i,1),0),['#d8402c','#f0a8b8','#5d8a3c'][i%3],-2.66+i*.115,.68+.06*rnd(i,2),-2.74+.06*rnd(i,3));
 p(Cy(.045,.045,4.7,7),'#8f9a9c',3.36,2.2,-2.62);
 return matOf(fuse(l,1),{...STUFF,'#c4633f':4,'#b95a39':4})})();
/* the wall round the fields has a packed heart behind its loose stones */
const heartG=matOf(fuse([part(Bx(.62,.72,.28),'#93866f',0,.2)],1),{'#93866f':3});for(const c of chunks){c.core=inst(heartG,buildM,150,c.g);c.core.cap=0;c.core.count=0}
const coreUp=(c,id)=>{const x0=id*LEN;let n=0;for(let j=0;j<150;j++){const X=j*.534+.13,x=x0+X;if(noise(x*.045,77)<.24)continue;put(c.core,n,X,G(x,13)+.04,zc(x)+13,1,.86+.2*rnd(j,id),1,-Math.atan(dz(x)));c.core.setColorAt(n++,col.setRGB(1,1,1).multiplyScalar(.75+.4*rnd(j,id+3)))}c.core.count=n;c.core.instanceMatrix.needsUpdate=true;if(c.core.instanceColor)c.core.instanceColor.needsUpdate=true};
/* the lighthouse: painted blocks, a stone foot, windows, a door and a railed gallery */
{const L=lightH.L,ring=(r0,r1,h,c,mt)=>{const g=fuse([part(new T.CylinderGeometry(r0,r1,h,40),c)],1);return matOf(g,{[c]:mt})},paint=sparkle(BM(),{cell:.006,spread:.5,dens:.65,gain:1,coat:.6});
 lightH.t.forEach((o,i)=>{o.geometry=ring(1.75-i*.17-.17,1.75-i*.17,2.6,i%2?'#cf2a1b':'#f7f3ea',113);o.material=paint});
 const l=[],p=(g,c,...a)=>l.push(part(g,c,...a));p(Cy(1.86,2.05,.5,36),'#a89a84',0,.15);p(Cy(1.98,2.2,.24,36),'#a89a84',0,-.06);
 p(Bo(.12,1.5,.86),'#f7f3ea',1.72,.95);p(Bo(.14,1.28,.62),'#22566e',1.75,.88);p(Bo(.6,.12,1),'#a89a84',2,.2);p(Bo(.5,.12,1),'#a89a84',2.3,.06);for(const[y,a]of[[3.6,.4],[6.3,2.2],[8.9,-.9],[11.3,1.2]]){const r=1.75-y*.0654,c=cos(a),s=sin(a);p(Bo(.16,.78,.5),'#f7f3ea',c*r,y,-s*r,0,a);p(Bo(.2,.6,.32),'#2b3b46',c*r,y,-s*r,0,a);p(Bo(.3,.08,.6),'#a89a84',c*(r+.02),y-.42,-s*(r+.02),0,a)}
 p(Cy(1.62,1.18,.42,36),'#f7f3ea',0,12.78);p(Cy(1.72,1.72,.12,36),'#33363c',0,13.06);for(let i=0;i<20;i++){const a=i/20*PI*2;p(Cy(.018,.018,.72,6),'#33363c',cos(a)*1.64,13.46,sin(a)*1.64)}for(const y of[13.5,13.82])p(new T.TorusGeometry(1.64,.022,6,40),'#33363c',0,y,0,PI/2);
 for(let i=0;i<10;i++){const a=i/10*PI*2;p(Bo(.05,1.5,.05),'#33363c',cos(a)*.84,13.95,sin(a)*.84,0,-a)}for(const y of[13.45,14,14.6])p(new T.TorusGeometry(.84,.028,6,30),'#33363c',0,y,0,PI/2);p(Cy(.95,.95,.1,30),'#33363c',0,14.74);p(new T.SphereGeometry(.13,12,10),'#33363c',0,15.95);p(Cy(.015,.02,.7,6),'#33363c',0,16.35);
 const o=add(L,matOf(fuse(l,1),{'#a89a84':93,'#22566e':6}),buildM);o.castShadow=false}
/* everything that has its stuff marked now wears it */
scene.traverse(o=>{if(o.isInstancedMesh&&o.geometry.attributes.mt)o.material=o.geometry===millG||o.geometry===sailG?glossM:buildM});
const houseLod=(o,nr)=>{o.geometry=nr?houseN:houseG};
