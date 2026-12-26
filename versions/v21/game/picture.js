/* picture.js: picture effects and styles */
/* ---------- the picture: light spills, shafts, and a choice of styles ---------- */
const LOOKS=['Natural','Postcard','Comic','Painted','Noir','Neon','Pixels'];let lookN=0;
const post=(()=>{const RT=(o={})=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false,...o});const main=RT({depthBuffer:true,samples:4,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)}),fog=RT(),q1=RT(),q2=RT(),e1=RT(),e2=RT(),ray=RT(),ra2=RT(),mb=RT(),cop=RT({depthBuffer:true,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});let copN=0;const gl=R.getContext();U.tU.value=cop.texture;U.tUd.value=cop.depthTexture;
 const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',S1=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;S1.add(quad);
 const mk=(uniforms,f)=>new T.ShaderMaterial({uniforms,vertexShader:VS,fragmentShader:'varying vec2 u;uniform sampler2D tA;uniform vec2 uP;'+f,depthTest:false,depthWrite:false,blending:T.NoBlending});
 const bright=mk({tA:{value:null},uP:{value:new T.Vector2()}},'void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=(vec2(float(i-(i/2)*2),float(i/2))-.5)*uP*2.;c+=min(texture2D(tA,u+o).rgb,vec3(7.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.4,3.4,l),1.);}');
 const blur=mk({tA:{value:null},uP:{value:new T.Vector2()}},'void main(){vec3 c=texture2D(tA,u).rgb*.227;c+=(texture2D(tA,u+uP*1.385).rgb+texture2D(tA,u-uP*1.385).rgb)*.316;c+=(texture2D(tA,u+uP*3.23).rgb+texture2D(tA,u-uP*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
 let air,sme;/* made on first use, because the beams live in a later file */const airM=()=>air||(air=mk(beamU,beamF)),smeM=()=>sme||(sme=mk(smearU,smearF));
 const cu={tA:{value:null},uP:{value:new T.Vector2()},tB:{value:null},tC:{value:null},tR:{value:null},uB:{value:1},uRa:{value:0},uL:{value:0},tF:{value:null},uFo:{value:0},uWl:{value:0},uAA:{value:0},uT:U.uT,uNight:U.uNight};
 const comp=mk(cu,`uniform sampler2D tB,tC,tR,tF;uniform float uFo,uB,uRa,uL,uT,uNight,uAA,uWl;
 float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float L(vec2 o){vec3 c=texture2D(tA,u+o*uP).rgb;return log(lu(c)+.06);}
 /* water on the lens: beads that sit, and a few that run down and leave a trail */
 vec2 lens(vec2 q,float n){vec2 g=q*n;float col=floor(g.x);g.y+=hs(vec2(col,n))*9.;vec2 i=floor(g),f=fract(g)-.5;float h=hs(i+n),age=fract(uT*(.07+.09*h)+h*7.);if(h>uWl*.42)return vec2(0.);vec2 c=(vec2(hs(i+3.1),hs(i+8.7))-.5)*vec2(.6,.2);c.y+=.22-age*age*.44*step(.2,h);vec2 d=(f-c)*vec2(1.,.84);float r=(.035+.085*fract(h*31.)*fract(h*31.))*smoothstep(0.,.08,age)*smoothstep(1.,.7,age),l=length(d);return l<r?-d/r*(.35+.65*l/r):vec2(0.);}
 void main(){vec2 p=u;float px=1.,wl=0.;if(uL>5.5){px=max(3.,floor(.0045/uP.y+.5));p=(floor(u/uP/px)+.5)*px*uP;}
  if(uWl>.01&&uL<5.5){vec2 as=vec2(uP.y/uP.x,1.),o=lens(u*as,5.)+lens(u*as+3.7,9.);wl=dot(o,o);p=clamp(p+o*vec2(.05,.07),.001,.999);}
  vec3 c=texture2D(tA,p).rgb;
  if(uL>2.5&&uL<3.5){/* painted: each pixel takes the calmest of four neighbouring brush dabs */
   vec3 best=c;float mv=1e9;for(int k=0;k<4;k++){vec2 s=vec2(k==0||k==2?-1.:1.,k<2?-1.:1.);vec3 m=vec3(0.),v=vec3(0.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 t=min(texture2D(tA,u+s*vec2(float(i),float(j))*uP*1.7).rgb,vec3(6.));m+=t;v+=t*t;}m/=9.;v=abs(v/9.-m*m)/(m*m+.02);float q=v.r+v.g+v.b;if(q<mv){mv=q;best=m;}}c=best;}
  else if(uAA>.5&&uL<5.5&&wl==0.){/* cheap edge smoothing where the graphics chip cannot afford the real thing */
   float a=L(vec2(-.5,-.5)),b=L(vec2(.5,-.5)),d=L(vec2(-.5,.5)),e=L(vec2(.5,.5)),lo=min(min(a,b),min(d,e)),hi=max(max(a,b),max(d,e));if(hi-lo>.12){vec2 g=vec2(-(a+b-d-e),a+d-b-e);g=clamp(g/(min(abs(g.x),abs(g.y))+.06),-6.,6.)*uP;c=.25*(texture2D(tA,u-g*.5).rgb+texture2D(tA,u+g*.5).rgb)+.25*(texture2D(tA,u-g*.167).rgb+texture2D(tA,u+g*.167).rgb);}}
  if(uFo>.5){vec4 f=texture2D(tF,p);c=c*(1.-f.a)+f.rgb;}
  c+=(texture2D(tB,p).rgb*.34+texture2D(tC,p).rgb*.42)*uB;c+=texture2D(tR,p).rgb*uRa;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  c=gl_FragColor.rgb;float l=lu(c);vec2 v=u-.5;float vg=1.-dot(v,v)*.62;
  if(uL<.5){c=mix(vec3(l),c,1.04);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(1.,vg,.55);}
  else if(uL<1.5){c=mix(vec3(l),c,1.05);c=c*vec3(1.05,.99,.84)+vec3(.07,.05,.055)*(1.-l);c=mix(c,vec3(1.,.62,.36)*l*1.25,.16);c*=mix(1.,vg,1.1);c+=(hs(u/uP+uT)-.5)*.05;}
  else if(uL<2.5){float gx=L(vec2(1.2,0.))-L(vec2(-1.2,0.)),gy=L(vec2(0.,1.2))-L(vec2(0.,-1.2));float e=smoothstep(.34,.85,length(vec2(gx,gy)));c=mix(vec3(l),c,1.45);float m=max(c.r,max(c.g,c.b))+1e-3,st=(floor(m*5.+.35)+.35)/5.35;c*=mix(1.,st/m,.85);vec2 h=mat2(.707,-.707,.707,.707)*(u/uP)/6.;float dt=length(fract(h)-.5);c*=1.-.32*smoothstep(.42,.08,l)*step(dt,.36);c=mix(c,vec3(.06,.05,.09),e);}
  else if(uL<3.5){c=mix(vec3(l),c,1.22);float pa=hs(floor(u/uP/1.5))*.5+hs(floor(u/uP/3.))*.5;c*=.955+.09*pa;c=mix(c,vec3(1.,.985,.94),smoothstep(.455,.5,max(abs(v.x),abs(v.y))+pa*.012)*.9);}
  else if(uL<4.5){l=smoothstep(.03,.93,l);l=pow(l,1.12);c=vec3(l)*vec3(1.,.985,.96);c*=mix(1.,vg,1.7);c+=(hs(u/uP+uT*7.)-.5)*.095;}
  else if(uL<5.5){float t=smoothstep(.02,.95,l);vec3 a=vec3(.07,.02,.2),b=vec3(.78,.1,.62),d=vec3(.2,.86,1.),w=vec3(1.,.96,.9);vec3 g=t<.4?mix(a,b,t/.4):t<.75?mix(b,d,(t-.4)/.35):mix(d,w,(t-.75)/.25);c=mix(g,c*1.1,.42);c*=.93+.07*sin(u.y/uP.y*1.6);c*=mix(1.,vg,1.2);}
  else{vec2 q=mod(floor(u/uP/px),4.);float b=mod(q.x*2.+q.y*3.+floor(q.x*.5)*floor(q.y*.5)*5.,16.)/16.-.47;c=mix(vec3(l),c,1.3);c=floor(c*7.+.5+b*.9)/7.;}
  gl_FragColor=vec4(clamp(c,0.,1.),1.);}`);
 const run=(m,a,t,x,y)=>{m.uniforms.tA.value=a;m.uniforms.uP.value.set(x,y);quad.material=m;R.setRenderTarget(t);R.render(S1,ripC)};const sp=V();
 return{size:(w,h)=>{const a=max(1,w>>2),b=max(1,h>>2);main.setSize(w,h);cop.setSize(w,h);mb.setSize(w,h);fog.setSize(max(1,w>>1),max(1,h>>1));q1.setSize(a,b);q2.setSize(a,b);ray.setSize(a,b);ra2.setSize(a,b);e1.setSize(max(1,a>>1),max(1,b>>1));e2.setSize(max(1,a>>1),max(1,b>>1))},smooth:n=>{cu.uAA.value=n?0:1;if(main.samples!=n){main.samples=n;main.dispose()}},
  warm:async()=>{for(const m of[bright,airM(),smeM(),comp,cu.isMaterial?cu:null])if(m&&m.isMaterial){quad.material=m;R.setRenderTarget(m==comp?null:q1);R.compile(S1,ripC)}R.setRenderTarget(fog);R.compile(fumeS,cam);R.setRenderTarget(cloudRT[2]);R.compile(cloudS,ripC);if(gpuRain){R.setRenderTarget(dA);R.compile(dropS,ripC)}R.setRenderTarget(null)},
  under:()=>{const on=R.getRenderTarget()==main&&U.uSM.value<.5;U.uSee.value=on?1:0;if(!on||copN)return;copN=1;const m=R.properties.get(main),f=(main.samples?m.__webglMultisampledFramebuffer:0)||m.__webglFramebuffer,w=main.width,h=main.height;
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,R.properties.get(cop).__webglFramebuffer);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,f)},
  show:rdt=>{const w=main.width,h=main.height;copN=0;R.setRenderTarget(cop);/* rain falls too fast to be smeared with the ground behind it, so on blurred frames it is drawn afterwards */
   const sm=smudge(rdt,main.depthTexture),wetO=sm?[veil,dropsO].filter(o=>o.visible):[];for(const o of wetO)o.visible=false;
   R.setRenderTarget(main);R.render(scene,cam);for(const o of wetO)o.visible=true;fumeDraw(fog,main.depthTexture);cu.uFo.value=fumeOn;cu.uWl.value=still||view=='rider'?0:damp(cu.uWl.value,ss(.45,1,U.uRain.value),.6,rdt||.016);cu.tF.value=fog.texture;let pic=main.texture;if(sm){run(smeM(),pic,mb,1/w,1/h);pic=mb.texture;if(wetO.length){R.autoClear=false;zT.value=main.depthTexture;zOn.value=1;for(const o of wetO)R.render(o,cam);zOn.value=0;R.autoClear=true}}const rich=det!='Low';cu.uB.value=rich?1:0;cu.uRa.value=0;
   if(rich){run(bright,pic,q1,1/w,1/h);sp.copy(U.uDir.value).multiplyScalar(500).add(cam.position).project(cam);const f=sp.z<1?ss(1.9,.9,max(abs(sp.x),abs(sp.y)))*(.25+.75*U.uDisc.value)*(1-U.uNight.value*.75):0;
    beams();beamU.uSp.value.set(sp.x*.5+.5,sp.y*.5+.5,f>.01?f*.62:0);beamU.tD.value=main.depthTexture;cu.uRa.value=1;run(airM(),pic,ray,1/w,1/h);run(blur,ray.texture,ra2,.8/ray.width,0);run(blur,ra2.texture,ray,0,.8/ray.height);
    run(blur,q1.texture,q2,1/q1.width,0);run(blur,q2.texture,q1,0,1/q1.height);run(blur,q1.texture,e1,1/e1.width,0);run(blur,e1.texture,e2,0,1/e1.height);run(blur,e2.texture,e1,2/e1.width,0);run(blur,e1.texture,e2,0,2/e1.height)}
   cu.tB.value=q1.texture;cu.tC.value=e2.texture;cu.tR.value=ray.texture;cu.uL.value=lookN;run(comp,pic,null,1/w,1/h)}}})();
