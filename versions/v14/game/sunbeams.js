/* sunbeams.js: sunlight you can see in the air */
/* Drawn at a quarter of the picture's size. For every point the shader walks from the eye into the scene and asks at each step whether the sun reaches that bit of air: tree crowns block it except through gaps between the leaves, and broken cloud lets it down in shafts. The headlamp lights the air the same way at night */
const NCW=14,beamU={...U,tA:{value:null},uP:{value:new T.Vector2()},tD:{value:null},tN:{value:N3},uIP:{value:new T.Matrix4()},uCW:{value:new T.Matrix4()},uKr:{value:[...Array(NCW)].map(()=>new T.Vector4(0,-999,0,1))},uNK:{value:0},uAir:{value:.01},uFar:{value:0},uSp:{value:new T.Vector3()},uLp:{value:V()},uLd:{value:V(1,0,0)},uLk:{value:0}};
const beamF=`precision highp sampler3D;uniform sampler2D tD;uniform sampler3D tN;uniform mat4 uIP,uCW;uniform vec4 uKr[${NCW}];uniform int uNK;uniform float uAir,uFar,uNight,uCloud,uFog,uLk,uT;uniform vec3 uSun,uDir,uHor,uSp,uLp,uLd;
 void main(){float z=texture2D(tD,u).x;vec4 a=uIP*vec4(u*2.-1.,z*2.-1.,1.);vec3 vv=a.xyz/a.w;float D=length(vv);vec3 v=mat3(uCW)*(vv/D),o=uCW[3].xyz,c=vec3(0.);
  float s=dot(v,uDir),ph=.35+1.5*pow(max(s,0.),3.)+3.5*pow(max(s,0.),16.),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 X=normalize(cross(uDir,vec3(.31,.1,.95))),Y=cross(X,uDir);
  if(uNK>0||uLk>0.){float L=min(D,38.),dt=L/16.,t=dt*j,lit=0.,lamp=0.;for(int i=0;i<16;i++){vec3 p=o+v*t;
    if(uNK>0){float sh=0.;for(int k=0;k<${NCW};k++){if(k>=uNK)break;vec3 q=uKr[k].xyz-p;float w=dot(q,uDir);if(w<-uKr[k].w)continue;float r=uKr[k].w;sh=max(sh,smoothstep(1.,.75,(dot(q,q)-w*w)/(r*r))*exp(-max(0.,w-r)*.035));}
     float gap=smoothstep(.53,.6,textureLod(tN,vec3(dot(p,X)*.17,dot(p,Y)*.17,.3),0.).r);lit+=dt*exp(-t*.025)*mix(.1,gap*2.6,sh);}
    if(uLk>0.){vec3 q=p-uLp;float m=length(q)+.01,k=dot(q/m,uLd);lamp+=dt*pow(smoothstep(.88,1.,k),1.6)/(1.+m*m*.16)*smoothstep(0.,.5,m)*(1.+3.*pow(max(dot(q/m,-v),0.),6.));}
    t+=dt;}
   c+=uSun*lit*ph*uAir*(1.-.6*uNight)+vec3(1.,.84,.58)*lamp*uLk;}
  if(uFar>.01){float t0=30.,t1=min(D,900.);if(t1>t0){float dt=(t1-t0)/12.,t=t0+dt*j,l=0.;for(int i=0;i<12;i++){vec3 p=o+v*t;vec3 q=p+uDir*((260.-p.y)/max(.12,uDir.y));float n=textureLod(tN,vec3(q.xz*.0021,.6),0.).r*.65+textureLod(tN,vec3(q.xz*.0057,.2),0.).r*.35;l+=dt*smoothstep(.5,.63,n)*smoothstep(260.,120.,p.y)*exp(-t*.0022);t+=dt;}c+=uSun*l*(.4+ph)*uFar*.00105;}}
  /* round the sun itself: only open sky shines, so anything in front of it throws a dark ray */
  if(uSp.z>0.){vec2 d=(uSp.xy-u)/22.,p=u+d*j;vec3 g=vec3(0.);float w=1.;for(int i=0;i<22;i++){vec2 q=clamp(p,.002,.998);float sky=step(.99999,texture2D(tD,q).x);if(sky>.5){vec2 e=(p-uSp.xy)*vec2(uP.y/uP.x,1.);g+=min(texture2D(tA,q).rgb,vec3(5.))*w*pow(max(0.,1.-length(e)*1.15),3.);}w*=.965;p+=d;}c+=g/22.*uSp.z;}
  gl_FragColor=vec4(c,1.);}`;
let beamT=0;const crowns3=[];
/* the crowns that matter: near the rider, or between the rider and the sun */
const beams=()=>{const n=U.uNight.value;if(--beamT<0){beamT=8;crowns3.length=0;const p=world.position,D=U.uDir.value;for(const c of chunks)for(const o of c.sol)if(o.k=='crown'){const y=(o.y0+o.y1)/2,dx=o.x-p.x,dy=y-p.y,dz=o.z-p.z,w=dx*D.x+dy*D.y+dz*D.z,d2=dx*dx+dy*dy+dz*dz;if(d2<1300)crowns3.push([d2-(w>0?w*w*.85:0),o.x,y,o.z,max(o.r*1.15,(o.y1-o.y0)*.55)])}
   crowns3.sort((a,b)=>a[0]-b[0]);if(crowns3.length>NCW)crowns3.length=NCW;crowns3.forEach((c,i)=>beamU.uKr.value[i].set(c[1],c[2],c[3],c[4]));beamU.uNK.value=crowns3.length}
  const low1=1-ss(.25,.8,U.uDir.value.y),cl=W[0];beamU.uAir.value=(.0075+.012*low1+.03*W[2]*(1-W[2]*.6)+(LV&&LV.key=='forest'?.05:0))*(1-cl*.8);
  beamU.uFar.value=(!LV||LV.coast)?(ss(.08,.45,cl)*ss(1.05,.6,cl)*3.2+.35*low1)*(1-n*.85)*(1-W[2]*.7)*ss(.03,.2,U.uDir.value.y+.1):0;
  spot.getWorldPosition(beamU.uLp.value);spot.target.getWorldPosition(beamU.uLd.value).sub(beamU.uLp.value).normalize();beamU.uLk.value=spot.intensity>0?min(1,spot.intensity/60)*(.09+.2*W[2]+.12*W[1]):0;
  fumeU.uLp.value.copy(beamU.uLp.value);fumeU.uLd.value.copy(beamU.uLd.value);fumeU.uLk.value=spot.intensity>0?min(3,spot.intensity/20):0;
  beamU.uIP.value.copy(cam.projectionMatrixInverse);beamU.uCW.value.copy(cam.matrixWorld)};
