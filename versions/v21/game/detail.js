/* detail.js: fine surface detail on birds and bikes */
{/* ---------- fine detail on the birds and the bikes, drawn by hand in the shader: no free scan of either exists ---------- */
const fine=(m,k,vert,col)=>{m.onBeforeCompile=s=>{s.uniforms.uLe=uLe;s.uniforms.uLS=uLS;
 s.vertexShader='varying vec3 vP,vN0;varying vec2 vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvN0=normal;vF=vec2(0.);vP=position;\n'+(vert||'vP*=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));'));
 s.fragmentShader='uniform sampler2D uLe;uniform float uLS;varying vec3 vP,vN0;varying vec2 vF;float dH=0.,dR=0.;\nfloat h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}\nfloat n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+e.yyy),f.x),f.y),f.z);}\nfloat keep(float w){return 1.-smoothstep(.25,.9,w);}\n'+s.fragmentShader
 .replace('#include <color_fragment>','#include <color_fragment>\n{'+col+'}')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+dR,.04,1.);')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(clamp(dFdx(dH),-.004,.004)*r1+clamp(dFdy(dH),-.004,.004)*r2);normal=normalize(abs(dt)*normal-gr+normal*1e-9);}')};m.customProgramCacheKey=()=>'fine-'+k;m.needsUpdate=true};
/* a feather: quill down the middle, barbs sweeping back from it, a few splits in the edge */
const quill=(m,k,n,split)=>fine(m,k,'vF=vec2(position.x,position.z*2.);vN0=vec3(fract(float(gl_InstanceID)*.618),0.,0.);',`
 float t=vF.x,q=vF.y,a=abs(q),id=vN0.x,b=t*${n}.-a*${(n*.16).toFixed(1)},kb=keep(fwidth(b)),bar=.5+.5*sin(b*6.283);
 float qw=fwidth(q),sh=(1.-smoothstep(.035*(1.-t)+.012,.035*(1.-t)+.012+max(qw,.03),a))*keep(qw*7.);
 float cl=n3(vec3(b*.22,sign(q)*3.,id*40.));
 ${split?'if(a>.42+.3*n3(vec3(t*5.,id*30.,sign(q)))&&abs(fract(b*.09+id*7.)-.5)<.035+.05*a)discard;':''}
 diffuseColor.rgb*=1.-.09*kb*(1.-bar)*(.35+.65*a)-.2*(cl-.4);
 diffuseColor.rgb*=mix(.74,1.05,smoothstep(.1,.75,t));
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.12+.012,smoothstep(.6,1.,max(a,t*.98)));
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72+vec3(.06,.052,.04),sh*.75*keep(qw*3.));
 dH=.0003*sh+.00012*bar*kb-.0022*a*a*keep(qw*2.);dR=-.1*kb*bar;`);
quill(bodyF.material,'body',44,0);quill(neckF.material,'neck',20,0);quill(tailF.material,'tail',56,1);quill(flight.material,'wing',64,1);quill(crestM,'crest',18,0);
/* down on the head, arms and body; shaggy leg feathers */
const FLUFF=f=>`float a=n3(vP*vec3(${f}.,${(f*.45).toFixed(1)},${f}.)),b=n3(vP*${(f*2.3).toFixed(1)}+7.),kf=keep(fwidth(vP.x+vP.y+vP.z)*${f}.);float h=mix(.5,a*.65+b*.35,kf);diffuseColor.rgb*=.86+.26*h;dH=.0013*h;`;
fine(headM,'down','',FLUFF(420));fine(faceM,'face','',FLUFF(700)+'diffuseColor.rgb*=.92+.16*n3(vP*160.);');fine(lidM,'face2','',FLUFF(700));fine(white,'under','',FLUFF(260));fine(armM,'arm','',FLUFF(300));
fine(plain,'thigh','',`vec2 c=vec2(atan(vP.x,vP.z)*3.2,vP.y*62.);c+=vec2(.9,.7)*(n3(vP*vec3(38.,55.,38.))-.5);c.x+=.5*mod(floor(c.y),2.)+.25*sin(floor(c.y)*3.7);vec2 f=fract(c)-vec2(.5,0.);float k=keep(max(fwidth(vP.y)*62.,.0));float tip=1.-f.y-1.7*f.x*f.x,sh=smoothstep(-.35,.35,tip);float bar=.5+.5*sin((f.y*3.+abs(f.x)*4.)*6.283);diffuseColor.rgb*=1.-k*(.13*(1.-sh)+.03*bar)+.04*n3(vP*200.);dH=k*(.0014*f.y*sh+.0001*bar);`);
/* scaly legs and webbed feet */
fine(skin,'scale','',`vec3 g=vP*vec3(170.,125.,170.),i=floor(g),f=fract(g);float d1=9.,d2=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),c=i+o;float r=h3(c);o+=.5+.38*sin(6.283*vec3(r,fract(r*7.3),fract(r*13.7)))-f;float d=dot(o,o);if(d<d1){d2=d1;d1=d;id=r;}else if(d<d2)d2=d;}float e=sqrt(d2)-sqrt(d1),k=keep(fwidth(vP.x+vP.y+vP.z)*125.),s=smoothstep(.02,.22,e);diffuseColor.rgb*=mix(1.,.84+.2*s+.1*(id-.5),k)*(.9+.2*n3(vP*45.));dH=k*.0006*s;dR=.16*(1.-s)*k-.06;`);
/* horn of the bill */
const HORN=`float a=n3(vP*vec3(22.,260.,260.)),b=n3(vP*vec3(60.,600.,600.)+5.),c=n3(vP*38.);float k=keep(fwidth(vP.y+vP.z)*260.);diffuseColor.rgb*=mix(1.,.8+.3*a+.12*b,k)*(.9+.2*c);dH=k*(.0007*a+.0003*b);dR=.18*(a-.4)+.08*c;`;
fine(billM,'horn','',HORN);fine(jawM,'horn','',HORN);for(const o of upper.children)if(o.material!==billM)fine(o.material,'horn','',HORN);
fine(pouch.material,'pouch','',`float a=n3(vP*vec3(30.,150.,150.)),w=sin((vP.y*260.+n3(vP*40.)*7.)),v=n3(vP*vec3(70.,35.,35.)+3.);float ve=1.-smoothstep(.0,.05,abs(v-.5));diffuseColor.rgb*=.9+.2*a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.5,.45),ve*.55);dH=.0005*w*keep(fwidth(vP.y)*60.)+.0005*ve;`);
/* knitted scarf */
fine(scarfM,'knit','{float i=float(gl_VertexID);vF=vec2(floor(i/4.),mod(i,4.));}','vec2 c=vec2(vF.y*7.,vF.x*5.);float u=abs(fract(c.x)-.5),v=fract(c.y+u*1.1);float k=keep(max(fwidth(c.x),fwidth(c.y))),h=smoothstep(.5,.2,u)*sin(v*3.1416);diffuseColor.rgb*=mix(1.,.62+.55*h,k);dH=.0016*h*k;');
fine(wraps[0].material,'knit2','vP=position;vF=vec2(atan(position.y,position.x),atan(position.z,length(position.xy)-1.));','vec2 c=vF*vec2(12.,2.6);float u=abs(fract(c.x)-.5),v=fract(c.y+u*1.1);float k=keep(max(fwidth(c.x),fwidth(c.y))),h=smoothstep(.5,.2,u)*sin(v*3.1416);diffuseColor.rgb*=mix(1.,.62+.55*h,k);dH=.0018*h*k;');wraps[1].material=wraps[0].material;
/* bikes: tread and sidewalls, brushed metal, flaked paint with road dust, real leather */
fine(tyre,'tyre','',`float r=length(vP.xy),o=dot(normalize(vP.xy),vN0.xy),an=atan(vP.y,vP.x)*r;float tr=smoothstep(.35,.5,o),x=an*62.+abs(vP.z)*105.,k=keep(fwidth(an)*62.);float gv=smoothstep(.3,.42,abs(fract(x)-.5))+smoothstep(.0022,.0012,abs(abs(vP.z)-.0065));float rib=.5+.5*sin(r*2100.),kr=keep(fwidth(r)*340.),du=n3(vec3(vP.xy*26.,vP.z*60.));diffuseColor.rgb*=mix(1.,.45,clamp(gv,0.,1.)*tr*k);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.175,.14),(.1+.3*du)*mix(.55,.8,tr));dH=-.0016*clamp(gv,0.,1.)*tr*k+.0004*rib*kr*(1.-tr);dR=.1*du;`);
fine(rubber,'grip','',`vec3 c=vP*330.;float k=keep(fwidth(c.x+c.y+c.z)*.4),d=sin(c.x)*sin(c.y)*sin(c.z);diffuseColor.rgb*=1.+.35*d*k;dH=.0006*d*k;`);
const METAL=(g,sc)=>`float a=n3(vP*vec3(35.,35.,35.)),b=n3(vP*vec3(900.,120.,900.)),k=keep(fwidth(vP.x+vP.y+vP.z)*400.);float gr=smoothstep(.45,.8,n3(vP*21.+3.))*${g};diffuseColor.rgb*=1.-.1*k*b;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.1,.075),gr);dR=${sc}*(a*.6+b*k*.5)+gr*.45;dH=.00012*b*k;`;
fine(chrome,'chrome','',METAL('.16','.16'));fine(steel,'steel','',METAL('.4','.3'));fine(dark,'dark','',METAL('.3','.2'));fine(brass,'brass','',METAL('.28','.22'));
const PAINT=`float w=fwidth(vP.x+vP.y+vP.z),k=keep(w*900.);float f=h3(floor(vP*1100.)),p=n3(vP*420.);diffuseColor.rgb*=1.-.05*k*f;float du=smoothstep(.62,.12,vP.y)*smoothstep(.4,.75,n3(vP*17.)*.7+n3(vP*90.)*.3),ch=smoothstep(.87,.89,n3(vP*95.+9.))*smoothstep(.6,.2,vP.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.2,.15),du*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42),ch*.7);dR=du*.4+ch*.2;dH=.00007*p*keep(w*420.)-.0005*ch;`;
for(const m of[paint,paint2]){fine(m,'paint','',PAINT);m.metalness=.3;m.clearcoatRoughness=.04;sparkle(m,{cell:.0007,spread:.5,dens:.75,gain:1.15,tint:.7,lights:3})}
HATS.Helmet.traverse(o=>{if(o.isMesh&&o.material.roughness==.25)sparkle(o.material,{cell:.0009,dens:.55,gain:.9})});
fine(leather,'hide','',`vec3 l=texture2D(uLe,vP.xz*5.2).rgb;float y=dot(l,vec3(.33));vec3 g=mix(vec3(.8+.4*n3(vP*300.)),clamp(l/max(vec3(.0001),vec3(.12,.055,.03)),.35,2.),uLS);diffuseColor.rgb*=g*(.85+.3*n3(vP*30.));dH=uLS*.02*y;dR=.12*(1.-n3(vP*24.));`);
fine(tan,'weave','',`float k=keep(fwidth(vP.x+vP.y+vP.z)*500.),b=n3(vP*vec3(140.,700.,140.)),c=n3(vP*60.);diffuseColor.rgb*=mix(1.,.72+.5*b,k)*(.82+.32*c);dH=.0005*b*k;`);
}
