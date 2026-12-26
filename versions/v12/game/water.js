/* water.js: ripple simulation, mirrors and reflections */
/* a live water surface around the bike: a wave equation stepped on the GPU, 512 cells over 26 m, 5 cm each */
const RZ=512,NJ=12,HF={type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};let rA=new T.WebGLRenderTarget(RZ,RZ,HF),rB=new T.WebGLRenderTarget(RZ,RZ,HF);
const canRip=!!(R.extensions.get('EXT_color_buffer_float')||R.extensions.get('EXT_color_buffer_half_float'));
const ripU={uP:{value:null},uS:{value:new T.Vector2()},uJ:{value:[...Array(NJ)].map(()=>new T.Vector4())},uRain:U.uRain,uT:U.uT};
const ripS=new T.Scene(),ripC=new T.OrthographicCamera(-1,1,1,-1,0,1);ripS.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:ripU,depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 u;uniform sampler2D uP;uniform vec2 uS;uniform vec4 uJ[12];uniform float uRain,uT;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){vec2 q=u+uS;float e=1./512.;vec4 c=texture2D(uP,q),l=texture2D(uP,q-vec2(e,0.)),r=texture2D(uP,q+vec2(e,0.)),d=texture2D(uP,q-vec2(0.,e)),t=texture2D(uP,q+vec2(0.,e));
 float n=(l.r+r.r+d.r+t.r)*.5-c.g;n=mix(n,(l.r+r.r+d.r+t.r)*.25,.012)*.985;float f=mix(c.b,(l.b+r.b+d.b+t.b)*.25,.22)*.9885;
 for(int i=0;i<12;i++){vec2 k=(u-uJ[i].xy)/max(uJ[i].z,.001);float g=exp(-dot(k,k));n-=uJ[i].w*g;f+=abs(uJ[i].w)*g*2.6;}
 if(uRain>.02&&h(floor(u*512.)+floor(uT*60.)*vec2(1.7,3.1))>1.-uRain*.0005)n-=.11;
 vec2 b=smoothstep(vec2(0.),vec2(.08),u)*smoothstep(vec2(1.),vec2(.92),u);float m=b.x*b.y;gl_FragColor=vec4(clamp(n,-.6,.6)*m,c.r*m,min(f,1.)*m,1.);}`})));
const ripO=new T.Vector2(1e9,0),drops=[];let ripT=0;
const ripple=dt=>{if(!canRip){U.uRip.value=TILE;U.uO.value.set(1e9,1e9);return}const c=RW/RZ,ox=Math.round(world.position.x/c)*c,oz=Math.round(world.position.z/c)*c;ripT=min(ripT+dt,.05);let sx=clamp((ox-ripO.x)/RW,-1,1),sz=clamp((oz-ripO.y)/RW,-1,1);ripO.set(ox,oz);
 const old=R.getRenderTarget();while(ripT>=1/60||sx||sz){ripT=max(0,ripT-1/60);ripU.uP.value=rA.texture;ripU.uS.value.set(sx,sz);sx=sz=0;ripU.uJ.value.forEach((j,i)=>{const p=drops[i];if(p)j.set((p[0]-ox)/RW+.5,(p[1]-oz)/RW+.5,p[2]/RW,p[3]);else j.set(0,0,.001,0)});drops.splice(0,NJ);R.setRenderTarget(rB);R.render(ripS,ripC);const t=rA;rA=rB;rB=t}R.setRenderTarget(old);U.uRip.value=rA.texture;U.uO.value.copy(ripO);if(drops.length>48)drops.length=48;
 seaP.position.set(ox,0,oz)};
/* the rider mirrored in water and wet road */
const mir=new T.WebGLRenderTarget(640,480,{type:T.HalfFloatType}),mc=new T.PerspectiveCamera();mc.layers.set(1);U.uR.value=mir.texture;
const mirS=new T.WebGLRenderTarget(640,480,{type:T.HalfFloatType}),mirW=new T.WebGLRenderTarget(640,480,{type:T.HalfFloatType}),mP=new T.Plane(),mQ=new T.Vector4(),mZ=new T.Vector4();U.uSr.value=mirS.texture;U.uWr.value=mirW.texture;
/* layers: 1 is the rider, 2 the scenery, 3 road and sea, 4 the sky. Things are sorted into them as they turn up */
const sortR=()=>scene.traverse(o=>{if(!o.isMesh||o.rl)return;o.rl=1;const m=o.material;if(o==sky)return o.layers.enable(4);if(o.layers.mask&2||m==grassM||m==flowerM||m==lineM||m.transparent||m.polygonOffset)return;o.layers.enable(o==sea||o==seaP||m==roadM?3:2)});
/* ice shows the mirrored world too */
const mirrorIce=m=>{m.onBeforeCompile=q=>{for(const k of['uR','uRM','uRY','uRO','uWr','uWrM','uWrY','uWrO'])q.uniforms[k]=U[k];q.vertexShader='varying vec3 vI;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvI=(modelMatrix*vec4(position,1.)).xyz;');q.fragmentShader='varying vec3 vI;\n'+MIR+q.fragmentShader.replace('#include <opaque_fragment>','{vec4 t=mirAt(vI,normal.xz*.03);vec3 E=normalize(cameraPosition-vI);float F=.18+.7*pow(1.-max(E.y,0.),3.);outgoingLight=outgoingLight*(1.-t.a*F)+t.rgb*F;}\n#include <opaque_fragment>')}};
const mirror=(y,T1,M,reach)=>{const undo=thin(eye.x,reach);const p=mc.projectionMatrix.copy(cam.projectionMatrix),e=p.elements;e[0]/=1.1;e[5]/=1.1;mc.layers.set(reach?2:1);mc.position.set(eye.x,2*y-eye.y,eye.z);mc.lookAt(look.x,2*y-look.y,look.z);mc.updateMatrixWorld();M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(p).multiply(mc.matrixWorldInverse);
 /* everything under the surface is cut off, or the sea bed would hide what stands above it */
 mP.setFromNormalAndCoplanarPoint(UP,tmp.set(0,y-.02,0)).applyMatrix4(mc.matrixWorldInverse);mZ.set(mP.normal.x,mP.normal.y,mP.normal.z,mP.constant);mQ.set((Math.sign(mZ.x)+e[8])/e[0],(Math.sign(mZ.y)+e[9])/e[5],-1,(1+e[10])/e[14]);mZ.multiplyScalar(2/mZ.dot(mQ));e[2]=mZ.x;e[6]=mZ.y;e[10]=mZ.z+1;e[14]=mZ.w;mc.projectionMatrixInverse.copy(p).invert();
 const a=R.getClearAlpha();R.shadowMap.autoUpdate=false;R.getClearColor(col);const cc=col.clone();R.setClearColor(0,0);R.setRenderTarget(T1);R.clear();R.render(scene,mc);R.setRenderTarget(null);R.setClearColor(cc,a);R.shadowMap.autoUpdate=true;undo()};
/* mirrored scenery is a light copy: near chunks only, simple rocks, no small plants */
const thin=(X,reach)=>{const back=[];for(const c of chunks){const g=c.g,v=g.visible;back.push(()=>{g.visible=v});g.visible=c.id!=null&&abs((c.id+.5)*LEN-X)<reach+LEN/2;if(!g.visible)continue;const k=c.rock.geometry;if(c.rockL&&k!==c.rockL){c.rock.geometry=c.rockL;back.push(()=>{c.rock.geometry=k})}for(const o of[c.wall,c.pa,c.pb,c.pc])if(o&&o.visible&&!o.big){o.visible=false;back.push(()=>{o.visible=true})}}return()=>back.forEach(f=>f())};
/* the surroundings as chrome, paint, glass and ice see them: a small cube of pictures taken at the bike, one side per frame, then blurred for the duller surfaces */
const cube=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType}),cuC=new T.CubeCamera(.25,1000,cube),cuP=V();cuC.coordinateSystem=R.coordinateSystem;cuC.updateCoordinateSystem();let cuI=0,cuN=0;
const probe=(n,dry)=>{const full=det!='Low'&&!dry;if(!cuI)cuP.copy(world.position).setY(world.position.y+.85);cuC.position.copy(cuP);cuC.updateMatrixWorld(true);cuC.layers.set(4);if(full){cuC.layers.enable(2);cuC.layers.enable(3)}
 const d=U.uDisc.value,f=U.uFlash.value,o=tmp.copy(sky.position),undo=thin(cuP.x,50),t=R.getRenderTarget();U.uDisc.value=U.uFlash.value=0;sky.position.copy(cuP);R.shadowMap.autoUpdate=false;
 while(n-->0&&cuI<6){R.setRenderTarget(cube,cuI);R.render(scene,cuC.children[cuI++])}
 R.shadowMap.autoUpdate=true;undo();sky.position.copy(o);U.uDisc.value=d;U.uFlash.value=f;
 if(cuI>5&&(n>=0||!envRT)){cuI=0;cuN--;envRT=pm.fromCubemap(cube.texture,envRT);scene.environment=envRT.texture}R.setRenderTarget(t)};
const sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:1,far:60});scene.add(sun,sun.target);
const fill=new T.DirectionalLight('#fff',.8);scene.add(fill,fill.target);const rim=new T.DirectionalLight('#fff',1);scene.add(rim,rim.target);for(const l of[sun,fill,rim])l.layers.enableAll();
