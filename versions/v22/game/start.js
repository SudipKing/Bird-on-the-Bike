/* start.js: loading bar and start */
{let st=saved.style;if(!st)try{st=JSON.parse(localStorage.getItem('pelican-style')||'null')}catch(e){}useBird('White pelican');if(st&&typeof st=='object')for(const k in PUT)if(st[k]&&st[k]!=$(k).value)wear(k,st[k])}
/* start without a freeze: the graphics driver builds every shader in the background, several at once, while a bar shows how far it is, and the ride begins when it can run smoothly */
(async()=>{const pct=(a,b)=>{const p=Math.round(100*a);$('ldb').style.transform='scaleX('+a+')';$('say').textContent=(b?'Fetching the scenery':'Loading the coast road')+'… '+p+'%'};let live=1;
 const ps=()=>R.info.programs,done=()=>ps().filter(p=>p.isReady()).length,t0=performance.now(),el=()=>performance.now()-t0;pct(0);await nap(30);await peaksIn;callScans();frame(0,.016,1);Race.kit();await nap(16);
 await nap(16);R.setRenderTarget(mir);R.compile(scene,cam);R.setRenderTarget(null);prep([pineM]);await post.warm();
 while(live){const a=done(),n=ps().length,b=landN?landD/landN:1;pct(min(.99,.7*a/n+.3*b),a>=n);if((a>=n&&(b>=1||el()>14000))||el()>45000)live=0;else await nap(60)}
 /* one frame behind the bar, so shadows and picture effects are ready too */
 for(let i=0;i<14&&clFast;i++){clouds(0,1);await nap(16)}cuN=3;for(let i=0;i<3;i++){frame(0,.016);await nap(20)}while(done()<ps().length&&el()<45000)await nap(30);frame(0,.016);await nap(30);
 $('ld').hidden=true;$('say').textContent=msg;last=performance.now();requestAnimationFrame(loop)})();
