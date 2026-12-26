/* clouds.js: 3D noise and clouds with real depth */
/* one small block of 3D noise feeds both the clouds and the smoke. red: billows, green: fine wisps. It tiles in every direction */
const N3=(()=>{const N=48,d=new Uint8Array(N*N*N*2),h=(x,y,z,s)=>{const v=sin(x*127.1+y*311.7+z*74.7+s*19.19)*43758.5453;return v-floor(v)};
 const cells=(k,s)=>{const a=new Float32Array(k*k*k*3);for(let z=0,i=0;z<k;z++)for(let y=0;y<k;y++)for(let x=0;x<k;x++)for(let j=0;j<3;j++)a[i++]=h(x,y,z,s+j);
  return(X,Y,Z)=>{const x=X*k,y=Y*k,z=Z*k,i=floor(x),j=floor(y),l=floor(z);let m=9;for(let c=-1;c<2;c++)for(let b=-1;b<2;b++)for(let a1=-1;a1<2;a1++){const q=(((l+c+k)%k)*k*k+((j+b+k)%k)*k+(i+a1+k)%k)*3,u=i+a1+a[q]-x,v=j+b+a[q+1]-y,w=l+c+a[q+2]-z,e=u*u+v*v+w*w;if(e<m)m=e}return 1-Math.sqrt(m)}};
 const val=(k,s)=>{const a=new Float32Array(k*k*k);for(let z=0,i=0;z<k;z++)for(let y=0;y<k;y++)for(let x=0;x<k;x++)a[i++]=h(x,y,z,s);const g=(x,y,z)=>a[(z%k)*k*k+(y%k)*k+x%k],f=t=>t*t*(3-2*t);
  return(X,Y,Z)=>{const x=X*k,y=Y*k,z=Z*k,i=floor(x),j=floor(y),l=floor(z),u=f(x-i),v=f(y-j),w=f(z-l),r=c=>mix(mix(g(i,j,c),g(i+1,j,c),u),mix(g(i,j+1,c),g(i+1,j+1,c),u),v);return mix(r(l),r(l+1),w)}};
 const c4=cells(4,1),c8=cells(8,2),c13=cells(13,3),v4=val(4,5),v8=val(8,6),v16=val(16,7);
 for(let z=0,i=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N,Y=y/N,Z=z/N,p=v4(X,Y,Z)*.55+v8(X,Y,Z)*.3+v16(X,Y,Z)*.15,b=c8(X,Y,Z);d[i++]=255*clamp(p*.55+c4(X,Y,Z)*.35+b*.2-.02,0,1);d[i++]=255*clamp(b*.5+c13(X,Y,Z)*.4+v16(X,Y,Z)*.15,0,1)}
 const t=new T.Data3DTexture(d,N,N,N);t.format=T.RGFormat;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();
/* The sky holds a layer of cloud. A ray is marched through it for every point of a map of the sky: how much sunlight reaches the eye, how much sky light, and how much is covered.
   Clouds are slow, so the map is drawn one strip a frame, and the sky fades from one finished map to the next */
const CLW=1536,CLH=384,CLT=32,cloudRT=[0,1,2].map(()=>new T.WebGLRenderTarget(CLW,CLH,{depthBuffer:false,wrapS:T.RepeatWrapping,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false}));
const cloudU={tN:{value:N3},uD:{value:V(0,1,0)},uC:{value:0},uM:{value:0},uQ:{value:0}},cloudS=new T.Scene();
cloudS.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:cloudU,depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`precision highp sampler3D;varying vec2 u;uniform sampler3D tN;uniform vec3 uD;uniform float uC,uM,uQ;
 const float R0=70.,H0=1.,H1=2.3;
 float hgt(vec3 p){return (length(p+vec3(0.,R0,0.))-R0-H0)/(H1-H0);}
 float dens(vec3 p,bool fine){float h=hgt(p);if(h<0.||h>1.)return 0.;vec3 q=p*.105+vec3(uM,0.,uM*.35);
  float big=textureLod(tN,q*.31+.37,0.).r,n=textureLod(tN,q,0.).r*.72+big*.28,cov=mix(.468,.2,uC)-(big-.45)*.5;
  float top=mix(1.,.35,h)*smoothstep(0.,.12,h)*smoothstep(1.,.55,h);float d=n-cov-(1.-top)*mix(.24,.12,uC);if(d<=0.)return 0.;
  if(fine){float g=textureLod(tN,q*2.9+vec3(0.,uM*.5,0.),0.).g,k=1.-smoothstep(.02,.3,d);d-=(1.-g)*.2*k;g=textureLod(tN,q*7.7,0.).g;d-=(1.-g)*.1*k;}
  return clamp(d*11.,0.,1.);}
 float shell(float y,float h){float b=R0*y;return sqrt(b*b+2.*R0*h+h*h)-b;}
 void main(){float a=(u.x-.5)*6.2831853,y=u.y*u.y,c=sqrt(max(0.,1.-y*y));vec3 r=vec3(cos(a)*c,y,sin(a)*c);
  float t0=shell(y,H0),t1=min(shell(y,H1),t0+7.),dt=(t1-t0)/28.,t=t0+dt*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453),T=1.,S=0.,A=0.;
  for(int i=0;i<28;i++){vec3 p=r*t;float d=dens(p,true);
   if(d>0.){float o=0.,s=.09;for(int j=0;j<5;j++){o+=dens(p+uD*s,j<2)*s*.9;s*=1.75;}
    float h=clamp(hgt(p),0.,1.),e=1.-exp(-d*dt*9.),li=exp(-o*4.2)*.7+exp(-o*.9)*.3;li*=1.-.45*exp(-d*7.);
    S+=T*e*li;A+=T*e*(.32+.68*h);T*=1.-e;if(T<.02)break;}
   t+=dt;}
  float f=smoothstep(0.,.035,y);gl_FragColor=vec4(sqrt(vec2(S,A)*f),0.,(1.-T)*f);}`})));
let clT=0,clN=0,clFast=2,clM=0,clHold=0;
const cloudTile=n=>{const old=R.getRenderTarget(),t=cloudRT[2];for(let i=0;i<n&&clT<CLT;i++,clT++){const w=CLW/CLT;t.viewport.set(clT*w,0,w,CLH);t.scissor.set(clT*w,0,w,CLH);t.scissorTest=true;const k=(clT+.0)/CLT;cloudS.children[0].geometry.attributes.uv.setX(0,k).setX(2,k).setX(1,k+1/CLT).setX(3,k+1/CLT).needsUpdate=true;R.setRenderTarget(t);R.render(cloudS,ripC)}R.setRenderTarget(old)};
const clouds=(dt,quick)=>{clM+=dt*(.0016+.0035*W[3]);if(quick||clFast)clHold=1;
 if(clT==0){cloudU.uD.value.copy(U.uDir.value);cloudU.uC.value=W[0];cloudU.uM.value=clM}
 if(clT<CLT)cloudTile(clHold?6:1);
 U.uClF.value=min(1,(clN+=clHold?6:1)/CLT);
 if(clT>=CLT){const[a,b,c]=cloudRT;cloudRT[0]=b;cloudRT[1]=c;cloudRT[2]=a;U.uClA.value=cloudRT[0].texture;U.uClB.value=cloudRT[1].texture;clT=clN=0;U.uClF.value=0;clHold=0;if(clFast)clFast--}};
