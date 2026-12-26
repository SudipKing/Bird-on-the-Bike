/* pelican.js: the pelican */
/* ---------- the pelican ---------- */
const A0=[],fn=V(),fd=V();
const P=new T.Group();P.position.set(-.19,.745,0);rig.add(P);
const white=M('#fffaf3',.78,0,{vertexColors:true}), plain=M('#fffaf3',.78), skin=M('#ee8a2c',.5);
/* spine, saddle at 0,0: tail, body, S-shaped neck, head.  x y top bottom side */
const SP=[[-.43,.17,.02,.02,.03],[-.33,.165,.075,.07,.1],[-.17,.19,.155,.165,.17],[.02,.245,.19,.21,.2],[.17,.34,.165,.185,.17],[.262,.455,.1,.115,.1],[.272,.585,.06,.066,.06],[.226,.7,.046,.05,.046],[.226,.81,.043,.046,.043],[.285,.892,.05,.05,.047],[.345,.908,.045,.045,.045]];
const SA=[...SP.slice(0,5),[.29,.43,.098,.11,.098],[.375,.505,.06,.066,.06],[.41,.6,.046,.05,.046],[.45,.69,.043,.046,.043],[.525,.74,.05,.05,.047],[.585,.745,.045,.045,.045]];
const spine=SP.map(a=>[...a]);
const bodyG=Loft(54,22,(c,u,cy)=>{c.set('#fff');c.lerp(C('#ffdcc4'),.55*ss(5.2,7.5,u)*ss(10,8,u)+.25*ss(-.2,-1,cy)*ss(4,2,u));c.lerp(C('#f6cf7c'),.6*ss(3.4,4.5,u)*ss(6,5,u)*ss(.2,-.8,cy))});bodyG.shape(spine);
const bodyO=add(P,bodyG,white);bodyO.frustumCulled=false;
let bodyF;const tmpC=C('#fff'),warmC=C('#f1dccb');
/* contour feathers, shingled along the body */
{const g=featherGeo(1,.1,.5,9),list=[],A=[],B=[];for(let u=.45,row=0;u<4.05;u+=.2,row++){sample(SP,u,A);sample(SP,u+.02,B);const t=V(B[0]-A[0],B[1]-A[1]).normalize(),n=V(-t.y,t.x),N=Math.round(9+A[4]*130*.75);
  for(let j=0;j<N;j++){const h=(j+(row%2)*.5)/N*PI*2,c=cos(h),s=sin(h),rr=c>0?A[2]:A[3];const o=V(A[0]+n.x*rr*c,A[1]+n.y*rr*c,A[4]*s),nn=n.clone().multiplyScalar(c/rr).add(V(0,0,s/A[4])).normalize();const d=t.clone().negate().addScaledVector(nn,.06).addScaledVector(Zv,(rnd(j,row+9)-.5)*.16);list.push([o.addScaledVector(nn,-.004),d,nn,.088+.03*rnd(j,row),.056,rnd(row,j),u,c])}}
 /* scapulars: long feathers that roof over the wing root */
 for(const s of[-1,1])for(let k=0;k<4;k++)for(let j=0;j<8;j++){const u=4.25-k*.3,h=s*(.45+j*.2+(k%2)*.1);sample(SP,u,A);sample(SP,u+.02,B);const t=V(B[0]-A[0],B[1]-A[1]).normalize(),n=V(-t.y,t.x),c=cos(h),q=sin(h),rr=c>0?A[2]:A[3];const nn=n.clone().multiplyScalar(c/rr).add(V(0,0,q/A[4])).normalize();list.push([V(A[0]+n.x*rr*c,A[1]+n.y*rr*c,A[4]*q).addScaledVector(nn,.012),t.clone().negate().addScaledVector(nn,.13-.02*k),nn,.15+.02*rnd(j,k),.068,rnd(k,j),2.6,1])}
 const f=new T.InstancedMesh(g,M('#fffaf3',.85,0,{vertexColors:true,...DS}),list.length);list.forEach((l,i)=>{lay(f,i,l[0],l[1],l[2],l[3],l[4]);f.setColorAt(i,col.set('#ffffff').lerp(C('#f1dccb'),l[5]*.45))});f.receiveShadow=true;f.frustumCulled=false;P.add(f);f.info=list.map(l=>[l[6],l[7],l[5]]);bodyF=f}
/* breast and neck feathers ride on the moving spine, shrinking towards the head */
const neck=[];for(let u=4.05,row=0;u<9.35;row++){sample(SP,u,A0);const z=mix(.078,.026,ss(4,6.6,u)),N=Math.round(PI*2*A0[4]/(z*.42));for(let j=0;j<N;j++){const h=(j+(row%2)*.5+(rnd(j,row)-.5)*.3)/N*PI*2;neck.push([u,cos(h),sin(h),z*(1.15+.35*rnd(row,j)),z*.62,row])}u+=z*.42/.115}
const neckF=new T.InstancedMesh(featherGeo(1,.03,.6,4),M('#fffaf3',.85,0,{vertexColors:true,...DS}),neck.length);neckF.frustumCulled=false;neckF.receiveShadow=true;P.add(neckF);
neck.forEach((f,i)=>{const u=f[0];neckF.setColorAt(i,col.set('#ffffff').lerp(C('#f1dccb'),rnd(i,5)*.3).lerp(C('#f6cf7c'),.5*ss(4,4.8,u)*ss(6,5.2,u)*ss(.1,-.8,f[1])).lerp(C('#ffdcc4'),.35*ss(6,8,u)))});
const preen=g=>{let row=-1,k=1;const t=dir,n=nor;neck.forEach((f,i)=>{const[u,c,s,l,w]=f;if(f[5]!==row){row=f[5];sample(spine,u,A);sample(spine,u+.02,B);t.set(A[0]-B[0],A[1]-B[1],0).normalize();k=g?g(u):1}
 const rr=(c>0?A[2]:A[3])*k,rz=A[4]*k;fn.set(t.y*c/rr,-t.x*c/rr,s/rz).normalize();root.set(A[0]+t.y*rr*c,A[1]-t.x*rr*c,rz*s).addScaledVector(fn,.003+l*.035).addScaledVector(t,(rnd(i,31)-.5)*l*.4);fd.copy(t).addScaledVector(fn,.075);lay(neckF,i,root,fd,fn,l,w)});neckF.instanceMatrix.needsUpdate=true};
/* tail fan */
const tailF=new T.InstancedMesh(featherGeo(1,.06,.7),M('#fff',.8,0,{vertexColors:true,...DS}),11);tailF.castShadow=true;P.add(tailF);for(let i=0;i<11;i++)tailF.setColorAt(i,col.set(i%2?'#ece6df':'#fffaf3'));
/* head */
const head=new T.Group();P.add(head);const headM=M('#fffaf3',.78),faceM=M('#f2b3a0',.55),lidM=M('#efa793',.6,0,DS),irisM=M('#8c2318',.15),jawM=M('#eaa335',.4),crestM=M('#fff6e6',.8,0,{vertexColors:true,...DS}),armM=M('#fffaf3',.8,0,DS);let faceO;
{const h=add(head,new T.SphereGeometry(1,28,20),headM,.012,0,0);h.scale.set(.077,.056,.052);const f=add(head,new T.SphereGeometry(1,24,16),faceM,.04,-.001,0);f.scale.set(.056,.043,.0495);faceO=f}
const hat=(()=>{const g=new T.Group(),y=M('#f2c21c',.35);const pr=[[0,.066],[.03,.064],[.05,.05],[.062,.02],[.064,.004],[.075,-.004],[.1,-.014],[.112,-.022]].map(([a,b])=>new T.Vector2(a,b));const o=add(g,new T.LatheGeometry(pr,28),M('#f2c21c',.32,0,DS));o.scale.set(1.08,1,.92);add(g,new T.TorusGeometry(.064,.004,6,28),M('#2a2c31',.6),0,.006,0).rotation.x=PI/2;g.position.set(-.004,.036,0);g.rotation.z=.12;head.add(g);return g})();
const wool=(()=>{const g=new T.Group();const o=add(g,new T.SphereGeometry(.066,24,12,0,PI*2,0,PI/2),M('#b8322a',.95));o.scale.set(1.08,1.05,.9);const t=add(g,new T.TorusGeometry(.061,.0125,8,28),M('#fff3d9',.95),0,.004,0);t.rotation.x=PI/2;t.scale.set(1.08,.9,1.2);add(g,new T.IcosahedronGeometry(.024,2),M('#fff3d9',1),0,.078,0);g.position.set(-.006,.02,0);g.rotation.z=.14;head.add(g);return g})();
const lids=[1,-1].map(s=>{const g=new T.Group();g.position.set(.04,.014,s*.0395);head.add(g);add(g,new T.SphereGeometry(.0125,18,14),irisM);add(g,new T.SphereGeometry(.0085,16,12),M('#0c0a0a',.05),.0012,0,s*.0062);add(g,new T.SphereGeometry(.0025,8,6),new T.MeshBasicMaterial({color:'#fff'}),.004,.005,s*.0125);const o=add(g,new T.TorusGeometry(.0128,.0026,8,24),lidM,0,0,s*.0045);const l=add(g,new T.SphereGeometry(.0138,18,12,0,PI*2,0,PI/2),lidM);l.userData.s=s;return l});
const crest=new T.InstancedMesh(featherGeo(1,-.25,.3),crestM,9);head.add(crest);crest.castShadow=true;
const upper=new T.Group();upper.position.set(.066,0,0);head.add(upper);
{const g=Loft(40,18,(c,u,cy,s)=>{c.set('#f3b540').lerp(C('#8fa3b8'),ss(.35,.95,cy)*.85*ss(0,.6,u));c.lerp(C('#e4603c'),ss(4.4,5,u))});g.shape([[-.02,.004,.03,.022,.036],[.06,.0,.021,.012,.031],[.18,-.004,.013,.009,.025],[.3,-.008,.01,.008,.025],[.4,-.012,.0095,.008,.026],[.45,-.017,.008,.009,.016],[.465,-.036,.004,.004,.005]]);add(upper,g,M('#fff',.38,0,{vertexColors:true}))}
const lower=new T.Group();lower.position.set(.062,-.008,0);head.add(lower);
{const m=jawM;for(const s of[-1,1])tube([[-.01,-.004,s*.034],[.12,-.006,s*.029],[.3,-.012,s*.021],[.44,-.018,s*.004]],.0052,m,lower,30)}
const pouchG=Loft(22,16,(c,u,cy)=>c.set('#f7a823').lerp(C('#e5582b'),ss(-.1,-1,cy)*.62));
const pouchPts=[[-.045,-.012,.004,.02,.026],[.0,-.006,.003,.066,.033],[.09,-.006,.003,.088,.031],[.2,-.009,.003,.062,.025],[.32,-.013,.003,.026,.019],[.435,-.018,.002,.004,.005]], pouchL=pouchPts.map(a=>[...a]);
pouchG.shape(pouchPts);const pouch=add(lower,pouchG,new T.MeshPhysicalMaterial({color:'#fff',vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.4,emissive:'#d4571a',emissiveIntensity:.1,side:T.DoubleSide}));pouch.frustumCulled=false;
/* legs: a bird's visible "knee" is its ankle, so it folds backwards */
const legs=ped.map(p=>{const g={s:p.s,p:p.g,tib:rod(.03,.0195,skin,rig),tar:rod(.0195,.0145,skin,rig),kn:add(rig,new T.SphereGeometry(.0265,16,12),skin),hl:add(rig,new T.SphereGeometry(.0185,14,10),skin),tr:rod(.076,.034,plain,rig,20),hip:add(rig,new T.SphereGeometry(.076,18,14),plain)};
 const s=new T.Shape();s.moveTo(-.035,-.012);s.lineTo(-.035,.012);s.quadraticCurveTo(.05,.03,.118,.062);s.quadraticCurveTo(.136,.066,.13,.05);s.quadraticCurveTo(.12,.025,.156,.008);s.quadraticCurveTo(.166,0,.156,-.008);s.quadraticCurveTo(.12,-.025,.13,-.05);s.quadraticCurveTo(.136,-.066,.118,-.062);s.quadraticCurveTo(.05,-.03,-.035,-.012);
 const f=new T.Group();const w=new T.ExtrudeGeometry(s,{depth:.005,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:8});w.rotateX(-PI/2);add(f,w,skin);for(const a of[-.46,0,.46]){const t=rod(.0105,.0058,skin,f,8);span(t,V(-.02,.006,0),V(cos(a)*.142-.012,.004,sin(a)*.135));const cl=add(f,new T.ConeGeometry(.005,.018,6),dark,cos(a)*.148-.012,.004,sin(a)*.14);cl.rotation.set(0,-a,-PI/2-.2)}rig.add(f);g.f=f;return g});
/* wings */
const NF=2*(10+16+16+14+14+14+12), flight=new T.InstancedMesh(featherGeo(1,.07,.62),M('#fff',.72,0,{vertexColors:true,...DS}),NF);flight.castShadow=flight.receiveShadow=true;flight.frustumCulled=false;rig.add(flight);
const arms=[1,-1].map(s=>{const g=new T.BufferGeometry(),RN=20,SG=12,ix=[];for(let i=0;i<RN;i++)for(let j=0;j<SG;j++){const a=i*SG+j,b=i*SG+(j+1)%SG;ix.push(a,b,a+SG,b,b+SG,a+SG)}g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(new Float32Array((RN+1)*SG*3),3));const o=add(rig,g,armM);o.frustumCulled=false;return{s,g,RN,SG,Q:[0,1,2,3,4].map(()=>V()),S:V(),E:V(),W:V(),H:V()}});
/* the arm is one tapering aerofoil from inside the body to the finger tip */
const CH=[.115,.1,.066,.043,.013],TH=[.075,.062,.038,.026,.009],wp=V(),wq=V(),wn=V(),wb=V();
const cr3=(Q,u,o)=>{const i=min(3,floor(u)),t=u-i,a=Q[max(0,i-1)],b=Q[i],c=Q[i+1],d=Q[min(4,i+2)];for(const k of['x','y','z'])o[k]=crom(a[k],b[k],c[k],d[k],t);return o};
const armSkin=(w,air,u1,u2,u3)=>{const p=w.g.attributes.position;let k=0;for(let i=0;i<=w.RN;i++){const u=i/w.RN*4,f=min(3,floor(u)),t=ss(0,1,u-f);cr3(w.Q,min(u,3.97),wp);cr3(w.Q,min(u,3.97)+.03,wq).sub(wp).normalize();const a=u<1.6?u1:u<2.6?mix(u1,u2,u-1.6):mix(u2,u3,min(1,u-2.6));wn.set(0,cos(a),-w.s*sin(a));wb.set(-.05,.45,w.s).normalize();wn.lerp(wb,1-air);wn.addScaledVector(wq,-wn.dot(wq)).normalize();wb.crossVectors(wq,wn);const c=mix(CH[f],CH[f+1],t),h=mix(TH[f],TH[f+1],t);for(let j=0;j<w.SG;j++){const q=j/w.SG*PI*2,x=cos(q)*h,y=sin(q)*c;p.setXYZ(k++,wp.x+wn.x*x+wb.x*y,wp.y+wn.y*x+wb.y*y,wp.z+wn.z*x+wb.z*y)}}p.needsUpdate=true;ringNormals(w.g,w.RN,w.SG)};
/* scarf */
const NS=16, scarfM=M('#fff',.85,0,{vertexColors:true,...DS});
const scarf=[0,1].map(k=>{const g=new T.BufferGeometry(),ix=[],c=[];for(let i=0;i<NS-1;i++){for(let j=0;j<4;j++){col.set((i+k)%4<2?'#1f4e8c':'#fff3d9');c.push(col.r,col.g,col.b)}const a=i*4;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new T.BufferAttribute(new Float32Array((NS-1)*12),3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);const o=add(rig,g,scarfM);o.frustumCulled=false;return{g,k,mesh:o,p:[...Array(NS)].map((_,i)=>V(-i*.035,1.3,0)),o:[...Array(NS)].map((_,i)=>V(-i*.035,1.3,0))}});
const wraps=[0,1].map(i=>{const o=add(P,new T.TorusGeometry(1,.27,12,32),M('#1f4e8c',.85));return o});

