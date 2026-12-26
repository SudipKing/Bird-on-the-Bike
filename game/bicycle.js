/* bicycle.js: the town bike */
/* ---------- the bicycle ---------- */
const world=new T.Group(), rig=new T.Group();world.rotation.order='YZX';world.add(rig);scene.add(world);
const paint=new T.MeshPhysicalMaterial({color:'#c9230f',roughness:.32,clearcoat:1,clearcoatRoughness:.08}), chrome=M('#dfe3e6',.16,1), dark=M('#23252a',.6,.2), rubber=M('#26262a',.85), tyre=M('#26262a',.85), tan=M('#cfa36b',.8), leather=M('#7a4322',.5), cream=M('#f6ecd4',.55), brass=M('#e2b04a',.22,1);
/* every bike shares these contact points; choosing another bike rewrites them, and the bird's legs and wings follow */
const WR=.34, AX=[-.47,.34], FX=[.62,.34], BB=[0,.29], HB=V(.44,.69,0), axis=V(-.045,.14,0).normalize(), GRIP=[.215,.985,.3], SD=[-.19,.722];let CR=.15,bk={al:.235,leg:1,ae:0,fast:1,cruise:1,grass:1,acc:1,turn:1,hop:1,rr:.34,fr:.34,gr:2.75};
const paint2=paint.clone();paint2.side=T.DoubleSide;const trim=M('#fff3d9',.4), steel=M('#8d8f94',.35,.9), bR=new T.Group(),bF=new T.Group();
const BEADS=[[.42,.3,'#e2412c'],[.6,1.1,'#2b7fd0'],[.8,2.0,'#f3c02f']],reflect2=M('#ff9d1f',.25,0,{emissive:'#ff7a00',emissiveIntensity:.35});
const smear=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);for(let i=0;i<240;i++){const a=i/240*PI*2;g.strokeStyle='rgba(232,238,242,'+(.06+.2*rnd(i,3)*(.55+.45*cos(a-1)))+')';g.lineWidth=2.2;g.beginPath();g.moveTo(cos(a)*14,sin(a)*14);g.lineTo(cos(a)*126,sin(a)*126);g.stroke()}
 const arc=(k,t,w,col,l)=>{for(let j=0;j<14;j++){g.strokeStyle=col;g.globalAlpha=.75*(1-j/14);g.lineWidth=l;g.beginPath();g.arc(0,0,k*126,-(t+j*w/14),-(t+(j-1.3)*w/14));g.stroke()}g.globalAlpha=1};for(const[k,t,c]of BEADS)arc(k,t,.75,c,10);arc(.667,PI/2,.8,'#ff9d1f',11);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return LM('#fff',{map:t,transparent:true,opacity:0,depthWrite:false,...DS})})();
const wheel=(o={})=>{const g=new T.Group(),Q=o.r||WR,t0=o.t||.021,N=o.n||32,hw=o.hub||.032;add(g,new T.TorusGeometry(Q-t0,t0,14,72),tyre);
 if(!o.t){const w=add(g,new T.TorusGeometry(Q-.031,.0185,12,72),tan);w.scale.z=1.08}
 const ri=Q-t0*2-.01;if(o.deep){const d=add(g,new T.TorusGeometry(ri-.016,.027,10,72),dark);d.scale.z=.42;for(const s of[-1,1])for(let i=0;i<3;i++){const e=add(g,new T.TorusGeometry(ri-.018,.0055,6,18,.95),trim,0,0,s*.0095);e.rotation.z=i*PI*2/3;e.scale.z=.5}}else{const r=add(g,new T.TorusGeometry(ri,o.rim||.011,10,72),o.rm||chrome);r.scale.z=o.t?o.t/.019:1.5}
 const h=add(g,new T.CylinderGeometry(.016,.016,hw*3.1,16),chrome);h.rotation.x=PI/2;for(const s of[-1,1]){const f=add(g,new T.CylinderGeometry(.031,.031,.005,20),chrome,0,0,s*hw);f.rotation.x=PI/2}
 if(o.disc){const f=add(g,new T.CylinderGeometry(.078,.078,.004,28),steel,0,0,-hw-.012);f.rotation.x=PI/2}
 if(o.knob)for(let i=0;i<46;i++)for(const z of[-1,0,1]){const a=(i+(z?.5:0))/46*PI*2,rr=Q-t0+t0*(z?.8:1);const k=add(g,new T.BoxGeometry(.013,.024,.024),tyre,cos(a)*rr,sin(a)*rr,z*t0*.66);k.rotation.z=a}
 const re=ri-(o.deep?.03:.003);const sp=new T.InstancedMesh(new T.CylinderGeometry(.0014,.0014,1,5),chrome,N);sp.castShadow=true;const a=V(),b=V();
 for(let i=0;i<N;i++){const s=i%2?1:-1,t=i/N*PI*2,q0=t+(i%4<2?1:-1)*1.15;a.set(cos(q0)*.028,sin(q0)*.028,s*hw);b.set(cos(t)*re,sin(t)*re,0);tmp.copy(b).sub(a);const l=tmp.length();q.setFromUnitVectors(UP,tmp.normalize());m4.compose(tm2.copy(a).add(b).multiplyScalar(.5),q,S3.set(o.t>.04?1.6:1,l,o.t>.04?1.6:1));sp.setMatrixAt(i,m4)}g.add(sp);
 /* at riding speed real spokes smear: show what an eye sees, with marks that streak round */
 const blur=new T.Mesh(new T.CircleGeometry(re,48),smear);g.add(blur);g.blur=blur;g.sp=sp;
 const bd=new T.Group();if(Q>.25)for(const[k,t,c]of BEADS)add(bd,new T.SphereGeometry(.0125,10,8),M(c,.35),cos(t)*k*re,sin(t)*k*re,.008);g.add(bd);g.bd=bd;
 if(!o.t)for(const s of[-1,1]){const e=add(g,new T.TorusGeometry(Q-.022,.004,6,20,.9),cream,0,0,s*.0205);e.rotation.z=2.6;e.scale.z=.6}
 if(Q>.25&&!o.deep){const rf=add(g,new T.BoxGeometry(.07,.022,.008),reflect2,0,re*.67,.012);rf.castShadow=false}bake(g);return g};
let rear=wheel();rear.position.set(...AX,0);bR.add(rear);
const thinF=(p,x,y,a0,a1,R0=WR,w=.033,mt=paint2)=>{const pts=[],ix=[];const n=48;for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);for(let j=0;j<=6;j++){const t=(j/6-.5)*PI*.95,r=R0+.012+cos(t)*.016;pts.push(cos(a)*r,sin(a)*r,sin(t)*w)}}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const k=i*7+j;ix.push(k,k+7,k+1,k+1,k+7,k+8)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ix);g.computeVertexNormals();return add(p,g,mt,x,y)};
thinF(bR,...AX,.45,PI*1.03);
/* frame */
const ST=[-.17,.66,0],bb=[...BB,0];
bar(bb,ST,.0165,paint,bR);bar(ST,[-.186,.72,0],.0125,chrome,bR);
tube([[-.15,.6,0],[.05,.6,0],[.25,.68,0],[.408,.79,0]],.0155,paint,bR);
tube([bb,[.12,.37,0],[.3,.54,0],[.437,.7,0]],.018,paint,bR);
bar([.443,.68,0],[.392,.838,0],.023,paint,bR);
for(const y of[0,1]){const a=V(.443,.68,0).lerp(V(.392,.838,0),y);const o=add(bR,new T.CylinderGeometry(.026,.026,.016,20),chrome,a.x,a.y);o.quaternion.setFromUnitVectors(UP,axis)}
for(const s of[-1,1]){tube([[-.03,.293,s*.02],[-.16,.31,s*.046],[...AX,s*.06]],.0085,paint,bR);tube([[-.158,.62,s*.014],[-.26,.55,s*.044],[...AX,s*.06]],.0075,paint,bR);const n=add(bR,new T.CylinderGeometry(.012,.012,.014,6),chrome,...AX,s*.068);n.rotation.x=PI/2;bar([...AX,s*.062],[-.8,.49,s*.03],.0025,chrome,bR)}
{const o=add(bR,new T.CylinderGeometry(.025,.025,.085,20),chrome,...bb);o.rotation.x=PI/2}
/* saddle */
const saddle=(p,mt,X,Y,sx=1,sz=1,springs=1)=>{const h=new T.Group();h.position.set(X+.19,Y-.722,0);const g=Loft(24,18);g.shape([[-.135,.732,.006,.012,.05],[-.12,.742,.016,.02,.088],[-.05,.738,.017,.02,.082],[.03,.736,.014,.016,.036],[.1,.737,.012,.014,.021],[.135,.73,.004,.006,.01]]);const o=add(h,g,mt,-.19,0);o.scale.set(sx,1,sz);for(const s of[-1,1])tube([[-.3,.72,s*.05],[-.2,.705,s*.03],[-.09,.72,s*.012]],.004,chrome,h);
 if(springs)for(const s of[-1,1]){const c=[];for(let i=0;i<=50;i++)c.push([-.29+cos(i*.75)*.013,.675+i*.0009,s*.05+sin(i*.75)*.013]);tube(c,.0028,chrome,h,120)}bake(h);p.add(h)};saddle(bR,leather,-.19,.722);
/* rack and tail lamp */
{const y=.735;for(const s of[-1,0,1])tube([[-.3,y-.03,s*.05],[-.4,y,s*.055],[-.72,y,s*.055]],.005,chrome,bR);for(const x of[-.72,-.56,-.42])bar([x,y,-.055],[x,y,.055],.005,chrome,bR);for(const s of[-1,1])bar([-.62,y,s*.055],[...AX,s*.066],.004,chrome,bR)}
const tailM=M('#ff2a1a',.3,0,{emissive:'#ff1500',emissiveIntensity:.5});const tailO=add(rig,new T.SphereGeometry(.022,14,10),tailM,-.735,.715);tailO.castShadow=false;
/* drivetrain: 44 x 16, so one crank turn is 2.75 wheel turns */
const gear=(n,r,mat,hole)=>{const s=new T.Shape();for(let i=0;i<n*4;i++){const a=i/(n*4)*PI*2,k=r+(i%4<2?.0035:-.0035);s[i?'lineTo':'moveTo'](cos(a)*k,sin(a)*k)}if(hole)for(let i=0;i<5;i++){const h=new T.Path(),a=i/5*PI*2;h.absarc(cos(a)*r*.62,sin(a)*r*.62,r*.24,0,PI*2,true);s.holes.push(h)}const g=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false,curveSegments:18});g.translate(0,0,-.002);return new T.Mesh(g,mat)};
const RC=.088,RS=.032,CZ=.05, crank=new T.Group();crank.position.set(...bb);rig.add(crank);{const r=gear(44,RC,chrome,1);r.position.z=CZ;r.castShadow=true;crank.add(r);crank.gear=r}
const cog=gear(16,RS,chrome);cog.position.set(...AX,CZ);rig.add(cog);
const ped=[1,-1].map(s=>{const g=new T.Group();bar([0,0,s*.062],[0,-s*CR,s*.078],.0115,chrome,crank,.008);const c=add(crank,new T.CylinderGeometry(.018,.018,.022,16),chrome,0,0,s*.062);c.rotation.x=PI/2;
 add(g,new T.BoxGeometry(.082,.016,.018),rubber,0,0,-.03);add(g,new T.BoxGeometry(.082,.016,.018),rubber,0,0,.03);for(const x of[-.036,.036])add(g,new T.BoxGeometry(.006,.012,.07),chrome,x,0,0);const a=add(g,new T.CylinderGeometry(.006,.006,.1,10),chrome);a.rotation.x=PI/2;rig.add(g);return{g,s}});
const mkChain=(p0,ax,bb0)=>{const a=V(ax[0],ax[1]),b=V(bb0[0],bb0[1]),D=a.distanceTo(b),th=Math.atan2(b.y-a.y,b.x-a.x),al=Math.asin((RC-RS)/D),L=D*cos(al),up=th+PI/2+al,dn=th-PI/2-al;
 const p1=[a.x+RS*cos(up),a.y+RS*sin(up)],p2=[b.x+RC*cos(up),b.y+RC*sin(up)],p3=[b.x+RC*cos(dn),b.y+RC*sin(dn)],p4=[a.x+RS*cos(dn),a.y+RS*sin(dn)],w1=(PI+2*al)*RC,w2=(PI-2*al)*RS,tot=2*L+w1+w2,n=Math.round(tot/.0125/2)*2;
 const outer=new T.InstancedMesh(new T.BoxGeometry(.0128,.0075,.0075),steel,n);p0.add(outer);const at=(s,o)=>{s=((s%tot)+tot)%tot;if(s<L){const t=s/L;return o.set(mix(p1[0],p2[0],t),mix(p1[1],p2[1],t),th+al)}s-=L;if(s<w1){const t=up-s/RC;return o.set(b.x+RC*cos(t),b.y+RC*sin(t),t-PI/2)}s-=w1;if(s<L){const t=s/L;return o.set(mix(p3[0],p4[0],t),mix(p3[1],p4[1],t),0)}s-=L;const t=dn-s/RS;return o.set(a.x+RS*cos(t),a.y+RS*sin(t),t-PI/2)};
 const slope=Math.atan2(p4[1]-p3[1],p4[0]-p3[0]);const o=V();return s=>{for(let i=0;i<n;i++){at(s+i*tot/n,o);const w=i%2?.6:1;m4.makeRotationZ(o.z||slope);m4.scale(S3.set(1,i%2?.75:1,w));m4.setPosition(o.x,o.y,CZ);outer.setMatrixAt(i,m4)}outer.instanceMatrix.needsUpdate=true}};let chain=mkChain(bR,AX,BB);
bake(crank,[crank.gear]);for(const p of ped)bake(p.g);bake(bR);rig.add(bR);
/* front end, turning about the head tube */
const front=new T.Group();front.position.copy(HB);rig.add(front);const fr=new T.Group();fr.position.copy(HB).negate();front.add(fr);
let fw=wheel();fw.position.set(...FX,0);bF.add(fw);thinF(bF,...FX,.62,PI*.98);
for(const s of[-1,1]){tube([[.436,.7,s*.03],[.475,.58,s*.05],[.535,.42,s*.056],[...FX,s*.058]],.0105,paint,bF);const n=add(bF,new T.CylinderGeometry(.012,.012,.014,6),chrome,...FX,s*.068);n.rotation.x=PI/2}
bar([.436,.7,-.034],[.436,.7,.034],.016,paint,bF);bar([.392,.838,0],[.366,.92,0],.0125,chrome,bF);bar([.366,.915,0],[.42,.93,0],.0125,chrome,bF);
tube([[GRIP[0]-.02,GRIP[1],-.3],[.3,.99,-.275],[.385,.965,-.18],[.42,.93,0],[.385,.965,.18],[.3,.99,.275],[GRIP[0]-.02,GRIP[1],.3]],.0105,chrome,bF,64);
for(const s of[-1,1])bar([GRIP[0]-.035,GRIP[1]-.001,s*.302],[GRIP[0]+.065,GRIP[1]+.004,s*.284],.0165,leather,bF);
const bellO=add(fr,new T.SphereGeometry(.028,20,12,0,PI*2,0,PI/2),brass,.352,.99,.225);
const lampG=new T.Group();lampG.position.set(.52,.79,0);fr.add(lampG);{const o=add(lampG,new T.SphereGeometry(.043,20,14,0,PI*2,0,PI/2),chrome);o.rotation.z=PI/2;bar([-.02,0,0],[-.085,-.05,0],.007,chrome,lampG)}
const lensM=M('#fff6d8',.2,0,{emissive:'#ffe9a8',emissiveIntensity:.3});{const o=add(lampG,new T.SphereGeometry(.041,20,10,0,PI*2,0,PI/2),lensM);o.rotation.z=-PI/2;o.scale.y=.35;o.castShadow=false}
const spot=new T.SpotLight('#ffe7b0',0,26,.42,.6,1.4);spot.layers.enableAll();spot.position.set(.06,0,0);spot.target.position.set(6,-1.1,0);lampG.add(spot,spot.target);
for(const s of[-1,1])bar([...FX,s*.064],[.33,.545,s*.03],.0025,chrome,bF);
/* basket of fish */
const wick=M('#b98548',.8), ring=(y,a,b,r)=>{const p=[];for(let i=0;i<40;i++){const t=i/40*PI*2,c=cos(t),s=sin(t),k=Math.pow(Math.pow(abs(c),4)+Math.pow(abs(s),4),-.25);p.push(V(.585+c*k*a,y,s*k*b))}return add(bF,new T.TubeGeometry(new T.CatmullRomCurve3(p,true),80,r,6,true),wick)};
for(let i=0;i<9;i++){const t=i/8;ring(.83+t*.165,mix(.078,.1,t),mix(.115,.15,t),i==8?.009:.0045)}
for(let i=0;i<34;i++){const f=(t,y,o)=>{const c=cos(t),s=sin(t),k=Math.pow(Math.pow(abs(c),4)+Math.pow(abs(s),4),-.25);return[.585+c*k*mix(.078,.1,y),.83+y*.165,s*k*mix(.115,.15,y)]};const t=i/34*PI*2;bar(f(t,0),f(t+(i%2?.12:-.12),1),.0032,wick,bF)}
{const o=add(bF,new T.BoxGeometry(.145,.008,.22),wick,.585,.83);}
const fishG=Loft(20,14,(c,u,cy)=>c.set('#e9f1f3').lerp(C('#2f6d8c'),ss(-.1,.75,cy)));fishG.shape([[-.1,0,.004,.004,.003],[-.075,0,.012,.012,.006],[-.02,0,.027,.028,.014],[.04,0,.028,.03,.016],[.085,0,.016,.017,.011],[.105,-.002,.003,.003,.003]]);
const fishM=M('#fff',.25,.35,{vertexColors:true}),finM=M('#2f6d8c',.4,.2,DS);
const fishAll=M('#fff',.3,.3,{vertexColors:true,...DS});const mkFish=p=>{const g=new T.Group();add(g,fishG,fishM);const s=new T.Shape();s.moveTo(-.09,0);s.quadraticCurveTo(-.12,.012,-.15,.045);s.quadraticCurveTo(-.132,0,-.15,-.045);s.quadraticCurveTo(-.12,-.012,-.09,0);add(g,new T.ShapeGeometry(s),finM);const d=new T.Shape();d.moveTo(-.02,.024);d.lineTo(-.03,.05);d.lineTo(.03,.026);add(g,new T.ShapeGeometry(d),finM);for(const z of[-1,1]){add(g,new T.SphereGeometry(.0055,8,6),cream,.077,.005,z*.0095);add(g,new T.SphereGeometry(.0035,8,6),dark,.079,.005,z*.0132)}g.updateMatrixWorld(true);const one=add(new T.Group(),fuse([...g.children],1),fishAll);p.add(one);return one};
[[.55,1,-.08,-1.2,.3],[.6,1.01,-.02,-1.75,-.4],[.63,.995,.06,-1.35,.7],[.55,1.0,.075,1.9,.2],[.6,.99,-.1,1.4,-.5]].forEach(f=>{const o=mkFish(bF);o.position.set(f[0],f[1],f[2]);o.rotation.set(f[4],f[4],f[3])});

bake(bF);fr.add(bF);
/* wing tips curled right round the grips */
const curlM=M('#fffaf3',.78),curls=[-1,1].map(s=>{const g=new T.Group();for(let i=0;i<4;i++){const o=add(g,new T.TorusGeometry(.0245,.0115-i*.0008,8,18,PI*1.45),curlM,-.018+i*.021,.001,s*(-.001-i*.0038));o.rotation.set(0,PI/2,0);o.rotateZ(-.9)}bake(g);g.s=s;g.position.set(GRIP[0],GRIP[1],s*GRIP[2]);fr.add(g);return g});
/* soft contact shadow under the tyres */
const contact=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');for(const x of[31,97]){g.save();g.translate(x,32);g.scale(1,.55);const d=g.createRadialGradient(0,0,1,0,0,30);d.addColorStop(0,'rgba(8,8,14,.85)');d.addColorStop(.35,'rgba(8,8,14,.4)');d.addColorStop(1,'rgba(8,8,14,0)');g.fillStyle=d;g.fillRect(-32,-58,64,116);g.restore()}
 const o=new T.Mesh(new T.PlaneGeometry(2.12,.34).rotateX(-PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.position.set(.075,.008,0);world.add(o);return o})();

