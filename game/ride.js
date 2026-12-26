/* ride.js: one step of the ride: steering, speed, flight, water */
/* every bike has its own top speed, in mph. Wings open near four fifths of it; the levels are tight, so there it is held back a little */
const MPH=2.23694,topV=()=>bk.mph/MPH,flyV=()=>topV()*.8,raceV=()=>10+topV()*.4,mph=v=>Math.round(abs(v)*MPH)+' mph',yd=m=>Math.round(m*1.09361).toLocaleString('en-US')+' yd';
const gearing=()=>bk.fd?bk.gr:max(bk.gr,abs(S.ws)/WR/11.5);
const gsl=g=>!LV?g:abs(g)>.6?S.gs||0:(S.air||(S.gs=g),g);
const step=dt=>{
 S.t+=dt;U.uT.value=S.t;S.noteT-=dt;S.runT-=dt;weather(dt);if(LV)Race.step(dt);const lg=LV&&Race.g;
 const kd=clamp((Rr?1:0)-(L?1:0)+padX+stkX,-1,1);S.ax=damp(S.ax,kd,kd?15:20,dt);if(!kd&&abs(S.ax)<.04)S.ax=S.flip=0;else if(!S.flip)S.flip=view!='rider'&&sin(cg.az)>.75?-1:1;const key=S.ax*(S.flip||1);S.py=damp(S.py,clamp(padY+stkY,-1,1),10,dt);S.cmT-=dt;const v0=S.v;S.idle=key?0:S.idle+dt;S.sideT-=dt;S.jolt=max(0,S.jolt-dt*2.2);
 let X=S.x,Z=zc(X)+S.lat,Y=hy(X)+S.alt;gather(X,Z);
 const grass=!S.air&&!S.wet&&abs(S.lat)>(LV?wide(X)+.1:2.75),slick=1-.35*U.uWet.value-.45*U.uSnow.value,road=!S.air&&!S.wet&&!grass;
 /* steering turns the bike at once; hands off, it only straightens up where there is a road to follow */
 const av=abs(S.v),turn=(S.air?1.55:S.wet?1.35:1.75*(.75+.25*slick))/(1+av*.055)*mix(.45,1,min(1,av/2))*(S.air?mix(1,bk.turn,.4):bk.turn)*sens*(1+abs(S.sl)*.55);let om=(S.dr?S.dr*.32+key*.8:key)*turn;
 if(!key&&!S.dr){const base=Math.round(S.psi/PI)*PI,e=S.psi-base;if(S.sideT>0&&!S.air)om=S.side*1.5;else if(LV||!assist)om=0;else if(road&&abs(e)<.6&&S.idle>.12)om=-e*2.2-clamp(S.lat*(cos(base)>0?1:-1)-clamp(S.lat*(cos(base)>0?1:-1),-1.5,1.5),-1,1)*.5;else if(S.idle>4){let h=e;if(grass)h=S.psi-base+clamp(S.lat*.04,-.7,.7)*(cos(base)>0?1:-1);om=clamp(-h,-.5,.5)}}
 if(!LV&&(S.lat>112||S.lat<-920)){const h=S.lat>0?-1:1;om=Math.sign(h*cos(S.psi)||1)*1.4*(sin(S.psi)*h>.3?0:1)}
 S.om=damp(S.om,om,key?14:9,dt);S.psi+=S.om*dt;
 /* brake and steer together at speed and the back wheel steps out */
 {const ok=!S.air&&!S.wet&&S.sideT<=0,d=S.dr||0;if(!d&&ok&&brake&&abs(key)>.25&&S.v>4)S.dr=Math.sign(key);else if(d&&!(ok&&S.v>2.8&&(brake||key*d>.2)))S.dr=0;
  S.sl=damp(S.sl,S.dr?S.dr*(.74+.32*key*S.dr)*ss(2.5,6,S.v):0,S.dr?5.5:4.5,dt);if(abs(S.sl)>.18&&!S.air){S.slT+=dt;fumeTyre(dt,X,Y,Z,grass);S.sk=(S.sk||0)-dt;if(S.sk<0){S.sk=.07;puff(grass?900:2300,.13,.16);if(!still)for(let i=0;i<(grass||U.uSnow.value>.4?3:1);i++)emit(X+AX[0]*cos(S.psi)+R1(.15),Y+.05,Z+AX[0]*sin(S.psi)+R1(.15),R1(1.4),.5+Math.random()*1.2,R1(1.4),.5,.016+Math.random()*.016,U.uSnow.value>.4?'#f3f6fa':grass?'#8c7a4c':'#8f8a84',3)}}else{if(S.slT>.7&&!S.air){score('Drift',S.slT*140);if(sprint&&!brake)S.v+=min(2.4,S.slT*.8)}S.slT=0}
  const wu=whl&&!S.air&&!S.wet&&S.v>.9&&S.sideT<=0;S.wl=damp(S.wl,wu?.66+.07*sin(S.t*2.6)+.03*sin(S.t*6.1):0,wu?4.6:S.air?3:7,dt);if(wu)S.wlT+=dt;else{if(S.wlT>1&&!S.air)score('Wheelie, '+S.wlT.toFixed(1)+' s',S.wlT*90);if(S.wlT>.3&&!S.air)S.bumpV-=.9;S.wlT=0}
  S.chg=S.chOn&&!S.air?min(1,S.chg+dt*1.7):damp(S.chg,0,12,dt)}
 const th=Math.atan(dz(X))+S.psi,fx=cos(th),fz=sin(th),g=S.wet?0:gsl(hold(X+fx*.5,Z+fz*.5,Y)-hold(X-fx*.5,Z-fz*.5,Y));
 /* in a level nothing pedals for you: speed costs energy, coasting wins it back */
 if(lg){const ped=sprint&&!brake&&lg.st=='ride',ice=Race.zone('ice',X,S.lat),mud=!S.air&&Race.zone('mud',X,S.lat);S.flt=S.air&&ped&&S.en>0&&S.vy<1.2?1:0;S.en=clamp(S.en+dt*(S.flt?-.2:ped&&!S.air?-.07:.13),0,1);let tg=ped?raceV()*(S.en>0?1:.6):0,k=S.v<0?3.2:ped?.6*bk.acc:.13;if(mud){tg*=.45;k=1.7}else if(grass){tg=min(tg,6*bk.grass);if(S.v>tg)k=1.2}if(brake&&!S.air){tg=0;k=ice?.7:2.1*(1-min(.8,abs(S.sl)*2))}if(S.air){tg=S.v;k=1}if(lg.st=='count')S.v=0;else if(lg.st!='ride')S.v=damp(S.v,0,S.air?.1:.9,dt);else S.v=damp(S.v,tg,k,dt)-(S.air?0:clamp(g,-.9,.9)*4*dt);if(brake&&abs(S.v)<.05)S.v=0;
  S.slip=clamp((S.slip||0)-(ice&&!S.air?S.om*dt*(ice.slick||.88):0),-.9,.9)*exp(-dt*(ice?.75:S.air?0:7))}
 else S.v=damp(S.v,brake&&!S.air?0:sprint?topV()*(grass?min(1,bk.grass)*.92:1):S.wet?3.6:grass?4.6*bk.grass:topV()*.29,brake&&!S.air?(S.wet?.9:1.9*slick*(1-min(.86,abs(S.sl)*2.2))):S.v<0?3.2:sprint?(S.wet?.34:grass?.32*bk.grass:.42*bk.acc):S.air?.16:.55,dt)-(S.air||S.wet?0:clamp(g,-.9,.9)*(grass?5:4)*dt*(brake?.2:1));if(!LV&&S.v>=0&&S.v<1.3&&!brake&&!S.air)S.v=min(1.3,S.v+3*dt);if(!LV&&brake&&abs(S.v)<.05)S.v=0;
 if(S.air&&!S.hop&&brake&&!sprint)S.v=min(max(S.v,topV()*1.15),S.v+6*dt);if(S.air&&!S.hop&&S.py){S.vy-=S.py*13*dt;S.v=clamp(S.v+S.py*4*dt,7,max(S.v,topV()*1.15))}
 const lift=S.v-flyV();
 if(!LV&&!S.air&&sprint&&!brake&&!S.dr&&lift>0){call();S.air=1;S.hop=0;S.from=S.odo;S.skips=0;S.vy=max(.5,S.v*g+.5);burst(14,S.wet?'#f4fbff':'#fffaf3',2,.03,2);S.wet=0;puff(420,.5,.5);lay2(1);if(S.t-S.cam>8&&view=='side'){S.autoCam=1;goView('chase',1.3)}}
 /* ground too steep to ride stops the bike like a wall */
 const go1=Math.sign(S.v)||1;if(!S.air){const a=hold(X+fx*go1*.95,Z+fz*go1*.95,Y),h=S.wet?max(a-seaH(X,Z),0):a-hold(X,Z,Y);if(h>(S.wet?.55:1.15)&&(!S.wet||a>.5)){const c=S.lat<-5?'cliff':'hill';if(S.v>2.2)crash(c,S.v);else S.v=min(S.v,.0);if(S.sideT<=0){S.side=hold(X-fz*1.5+fx,Z+fx*1.5+fz,Y)<hold(X+fz*1.5+fx,Z-fx*1.5+fz,Y)?1:-1}S.sideT=1.2}}
 {const mx=LV?cos(th+S.slip):fx,mz=LV?sin(th+S.slip):fz;X+=S.v*mx*dt;Z+=S.v*mz*dt;if(lg&&lg.wind)Z+=lg.wind*dt;
  /* the far lip of a gap is a wall if you come in below it */
  if(LV&&S.air&&hold(X,Z,Y)>Y+.7){X=S.x;Z=zc(X)+S.lat;S.v*=-.1}}S.odo+=abs(S.v)*dt;[X,Z]=bump(X,Z,Y,fx,fz);HV.x=S.v*fx;HV.z=S.v*fz;
 /* the dry stone wall: jump it at speed, or stop */
 {const l=Z-zc(X),w=l-13,to=S.v*sin(S.psi),up=G(X,13)+.72;if((!LV||LV.coast)&&noise(X*.045,77)>.235&&Y<up){if(!S.air&&abs(w)<1.1+abs(to)*.22&&w*to<0&&abs(to)>1.1&&S.v>2.6){trick();S.vy=4.3;S.hop=2}else if(abs(w)<.55&&w*to<0){Z-=to*dt;if(!S.air){if(abs(to)>1.1)crash('wall',2);S.side=(w<0?-1:1)*(cos(S.psi)>0?1:-1);S.sideT=.5}else Y=up}}}
 if(LV){const e=(1-LV.help)*(Race.onBridge()?.35:1)*(Math.atan(dz(X))-Math.atan(dz(S.x)));S.psi-=e;S.ch-=e}
 S.x=X;S.lat=Z-zc(X);
 const over=S.lat<-10,gh=hold(X,Z,Y),sy=over?seaH(X,Z):-9,water=over&&gh<sy-.25,fl=water?sy-.1:gh,high=max(0,Y-fl);
 if(S.air){if(S.hop)S.vy-=(S.hop==2?6.2:LV&&S.flt?5:9.8)*dt;else S.vy+=((sprint?clamp(lift*1.5,0,6.2):0)-(sprint&&lift>0?0:2.1)-S.vy*.85-(brake?(sprint?S.vy*3+(lift>0?clamp(lift*1.5,0,6.2):-2.1):8):0)-max(0,Y-hy(X)-52))*dt;Y+=S.vy*dt}
 if(S.tk){const k=S.tk;k.t+=dt/TK[k.k][1];const u=min(1,k.t),e=PI*2*u*u*(3-2*u)*k.d;S.roll=k.k=='roll'?e:0;S.fli=k.k=='flip'?abs(e):0;S.spn=k.k=='spin'?-e:0;if(k.t>=1){S.tk=null;S.roll=S.fli=S.spn=0;score(TK[k.k][0],TK[k.k][2])}}
 if(S.air){if(Y<=fl){const sink=fl-Y;Y=fl;
   if(water){if(S.vy<-1.1&&!S.hop&&S.skips<5){S.vy*=-.5;S.skips++;splash(X+.3*fx,fl+.1,Z+.3*fz,min(1.5,.75+S.v*.03),HV.x*.5);splash(X-.7*fx,fl+.1,Z-.7*fz,.6,HV.x*.4);burst(60,'#f4fbff',3.6,.014,9);puff(900,.4,.5);shout(S.skips>1?S.skips+' skips across the water':'Skimming the sea',3)}else if(S.vy<=0){splash(X+.2*fx,fl+.1,Z+.2*fz,clamp(.45-S.vy*.14,.45,1.5),HV.x*.4);land(1);settle(1)}}
   else{const climb=S.v*g,dust=U.uSnow.value>.4?'#f3f6fa':'#8c7a4c';if(S.v>6&&g>1.05){crash(S.lat<-5?'cliff':'hill',S.v);S.vy=1.2}else if(sprint&&!S.hop&&lift>0){S.vy=max(S.vy,climb+1.1);if(sink>.02)burst(5,dust,1.4,.016,6)}
    else if(S.vy-climb<-5.5&&!S.hop){S.vy=climb-(S.vy-climb)*.3;burst(30,dust,2.4,.02,2);S.bumpV=-1.4;puff(300,.3,.6)}else if(S.vy<=climb+.05){if(g<-.95){S.v+=2*dt}S.bumpV=clamp((S.vy-climb)*.35,-1.6,0);S.kick=min(1,(climb-S.vy)*.12);land(0);settle(0)}}}}
 else if(water){if(!S.wet){splash(X+.4*fx,fl+.1,Z+.4*fz,.35+S.v*.04,HV.x*.4);land(1)}let a=Y-hy(X),f=fl-hy(X);const u=(f-a)*26-S.bob*6;S.bob+=u*dt;a+=S.bob*dt+(f-a)*min(1,3*dt);Y=hy(X)+a}
 else{if(S.wet){S.wet=0;shout('Back on dry land.',3)}if(Y-fl>.32+av*dt*1.3){S.air=1;S.hop=LV||Y-fl<2.5?1:0;S.from=S.odo;S.vy=LV?clamp(S.v*(S.gs||0),-4,7):min(0,S.v*g);S.skips=0}else Y=fl}
 if(!S.wet)S.bob=0;S.alt=Y-hy(X);S.fl=fl-hy(X);S.hi=high;
 /* attitude on swell or slope, taken from the surface under each wheel */
 let p=0,q=0;if(S.wet){p=Math.atan((seaH(X+.6*fx,Z+.6*fz)-seaH(X-.45*fx,Z-.45*fz))/1.05)+.045+(sprint?.07:0);q=Math.atan(seaH(X-.5*fz,Z+.5*fx)-seaH(X+.5*fz,Z-.5*fx))*.6}else if(!S.air){p=Math.atan(clamp(g,-1.4,1.4));{const e=hold(X-.3*fz,Z+.3*fx,Y)-hold(X+.3*fz,Z-.3*fx,Y);q=LV&&abs(e)>.4?0:Math.atan(e/.6)*.25}}
 S.wp=damp(S.wp,p,S.wet?6:12,dt);S.wr=damp(S.wr,-q,6,dt);
 /* the wheels: locked to the road, slipping like paddles in water, free in the air */
 S.pw=damp(S.pw,brake&&!sprint||(S.air&&!sprint)?0:1,5,dt);
 S.ws=S.wet?damp(S.ws,brake?0:sprint?20:8.5,2.2,dt):S.air?damp(S.ws,sprint?15:2,.7,dt):S.v;
 if(!still&&(S.sp=(S.sp||0)+dt)>.02){S.sp=0;const n=low?2:6,fling=(ax,k,w,sz,cl,wd)=>{for(let i=0;i<n*k;i++){const a=PI*(1.02+.3*Math.random()),R0=WR+.01;const A=ax+cos(a)*R0,U1=S.v+sin(a)*w*(.55+.3*Math.random()),B1=R1(wd);emit(X+A*fx+R1(.03),Y+WR+sin(a)*R0+.05,Z+A*fz+R1(.03),U1*fx-B1*fz,-cos(a)*w*(.45+.4*Math.random()),U1*fz+B1*fx,.75,sz*(.5+Math.random()),cl,9.8)}};
  if(S.wet||(S.air&&water&&high<.35)){const w=min(9,S.ws*.62);fling(AX[0],2,w,.0048,'#f4fbff',.7);fling(FX[0],1,w*.7,.004,'#f4fbff',.5);const sl=clamp(S.ws/12,.25,1);drops.push([X+FX[0]*fx,Z+FX[0]*fz,.34,.022+.02*sl],[X+(AX[0]-.25)*fx,Z+(AX[0]-.25)*fz,.42,.03+.05*sl*(.6+.4*sin(S.wh*3))])}
  else if(!S.air&&U.uWet.value>.3&&S.v>.6){for(const[ax,i]of[[FX[0],0],[AX[0],1]]){const px=X+ax*fx,pz=Z+ax*fz,u=grass?0:puddle(px,pz);if(u>.25){drops.push([px,pz,.16,.02+.035*u*min(1,S.v/9)]);if(S.v>3.5&&S.t>(S['pd'+i]||0)){S['pd'+i]=S.t+.11;splash(px,Y+.01,pz,min(.75,S.v*.036)*u,HV.x*.9,1);if(!i&&Math.random()<.4)puff(1700,.12,.1+.012*S.v);for(let j=0;j<(low?3:9);j++)for(const sd of[-1,1])emit(px+R1(.05),Y+.03,pz,HV.x*.55-fz*sd*S.v*(.14+.16*Math.random()),.6+S.v*.13*Math.random(),HV.z*.55+fx*sd*S.v*(.14+.16*Math.random()),.7,.004+.009*Math.random(),'#dfe8ee',9.8)}}}if(S.v>3)fling(AX[0],1,S.v*.7,.005,'#cfd9e0',.25)}else if(!S.air&&S.v>2&&(U.uSnow.value>.5||grass)&&Math.random()<.5)fling(AX[0],1,S.v*.45,.007,U.uSnow.value>.5?'#f3f6fa':'#8c7a4c',.3)}
 S.bumpV+=(-S.bump*220-S.bumpV*13+(S.air||S.wet||still?0:(noise(S.x*2.2,3)-.5)*S.v*(grass?1.5:.5)))*dt;S.bump=clamp(S.bump+S.bumpV*dt,-.05,.05);
 const wing=S.air&&!S.hop;
 S.spread=damp(S.spread,wing||(LV&&S.flt)?(brake&&!sprint?.62:1):(!LV&&S.v>flyV()*.9&&!S.wet)||(S.wet&&sprint)?1:S.hop?.45:0,3.2,dt);S.aero=damp(S.aero,sprint||wing?1:0,2.2,dt);S.beat=damp(S.beat,sprint||S.vy>.2?1:brake?.05:.2,3,dt);
 const f0=S.flap;S.flap+=dt*(S.air&&!sprint?2.4:6.6);if(wing&&floor((S.flap-1.6)/PI/2)>floor((f0-1.6)/PI/2)){puff(260,.32,.1+.4*S.beat);if(over&&high<3&&water)drops.push([X-1.6*fz,Z+1.6*fx,.9,.05],[X+1.6*fz,Z-1.6*fx,.9,.05])}
 const cv=ddz(S.x)*(LV?LV.help:1);
 S.ac=damp(S.ac,(S.v-v0)/dt,7,dt);
 /* lean is a spring: it dips in, swings past a little, and comes back */
 {const tg=(still?.25:1)*clamp(S.v*(S.om+cv*S.v*cos(S.psi))*.09+S.sl*.22,-.68,.68);S.lnv+=((tg-S.ln)*95-S.lnv*14.5)*dt;S.ln+=S.lnv*dt}
 S.steer=damp(S.steer,S.sl*.75-clamp(S.om*1.5/max(2.2,abs(S.v))+cv*9*cos(S.psi),-.62,.62)*(S.air?.4:1)+(still?0:S.pw*sin(S.crank)*.012),6,dt);
 const w0=S.wh;S.wh+=S.ws*dt/WR;S.crank+=S.ws*dt/WR/gearing()*(bk.fd?1:S.pw);if(!S.air&&S.pw<.5&&floor(S.wh/.8)>floor(w0/.8))note(2600,0,.012,.02,'square');
 S.blink-=dt;if(S.blink<0)S.blink=1.5+Math.random()*4;S.bell=max(0,S.bell-dt*1.6);S.scare=max(0,S.scare-dt*.3);
 S.join=damp(S.join,wing&&S.alt>11||(S.join>.3&&wing&&high>5)?1:0,.7,dt);
 S.yaw=damp(S.yaw,S.bell>0?.25:abs(S.om)>.12?clamp(-S.om*.42,-.55,.55):.28*sin(S.t*.37)*sin(S.t*.23),4,dt);
 if(wing&&S.odo>shEnd-25)lay2(0);S.ch=damp(S.ch,S.psi,view=='side'?5:LV?4.4:3.2,dt);
 if(auto){hour=(hour+dt/40)%24;$('hour').value=hour}
 if(S.gulp>0){S.gulp-=dt*5;if(S.gulp<3.4)S.gulp=-1}
 print();flit(dt);swim(dt);drift(dt);herd(dt);birds(dt);spring(dt)
};
