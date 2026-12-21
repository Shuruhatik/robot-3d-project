const {chromium}=require('playwright');
const BASE=process.argv[2]||'http://localhost:8765/';
const OUT=process.argv[3]||'docs/screenshots/';
const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const log=(...a)=>console.log(...a);let fails=[];const check=(ok,msg)=>{log((ok?'PASS ':'FAIL ')+msg);if(!ok)fails.push(msg)};
async function open(b,ctxOpts,q=''){
  const ctx=await b.newContext(ctxOpts);const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/playlist\.json|status of 404/.test(m.text()))errs.push(m.text())});
  await p.goto(BASE+'index.html?nointro'+q,{timeout:180000});
  await p.waitForFunction(()=>typeof glbPending!=='undefined'&&glbPending<=0,null,{timeout:180000});
  await p.evaluate(()=>{window.__menu&&__menu.close();
    window.__sim=(sec,dt=1/60)=>{const n=Math.round(sec/dt);for(let i=0;i<n;i++){update(dt);updateCamera(dt)}};
    window.__keys=o=>{for(const k in held)held[k]=false;Object.assign(held,o||{})};
    window.__mk=(id,x,z,h,col)=>{const M=MODELS.find(m=>m.id===id);const m=makeVehicle(M.type,col||0xb3121c,'TEST',id);const c={...m,id:++GAR.nextId,x,z,h,v:0,steer:0,state:'parked',why:'',path:[],i:0,slot:null,gate:null,permit:false,valet:false,manual:false,claimed:false,ready:false,plate:'TEST',px:x,parkedAt:0,leaveAt:1e9};c.group.position.set(x,0,z);c.group.rotation.y=h;scene.add(c.group);GAR.cars.push(c);return c};
    window.__clear=()=>{if(GAR.driving){GAR.driving.v=0;exitManual();__sim(.8)}GAR.cars.filter(o=>o.plate==='TEST').forEach(o=>o.state='gone');__sim(.05)};
  });
  return{p,errs,ctx};
}
const shot=async(p,f)=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await p.screenshot({path:OUT+f,type:'jpeg',quality:80});};
const info=p=>p.evaluate(()=>{renderer.render(scene,camera);const i=renderer.info.render;return{calls:i.calls,tris:i.triangles}});
(async()=>{
  const b=await chromium.launch({args});
  const {p,errs}=await open(b,{viewport:{width:1280,height:720}});
  // perf: aerial and street level
  await p.evaluate(()=>{GAR.auto=false;robot.position.set(0,0,-20);az=.6;el=1.05;dist=34;__sim(1)});
  const aerialCam=await p.evaluate(()=>{camera.position.set(-260,260,320);camera.lookAt(20,0,-20);renderer.render(scene,camera);const i=renderer.info.render;return{calls:i.calls,tris:i.triangles}});
  await p.screenshot({path:OUT+'v2-aerial.jpg',type:'jpeg',quality:80});
  await p.evaluate(()=>{az=.45;el=.22;dist=13;__sim(1.5)});
  const street=await info(p);await shot(p,'v2-street.jpg');
  log('PERF aerial',JSON.stringify(aerialCam),'street',JSON.stringify(street));
  // walk
  const w=await p.evaluate(()=>{const a=robot.position.clone();__keys({f:true});__sim(2);__keys({});__sim(.3);return robot.position.distanceTo(a)});
  check(w>5,'robot walks ('+w.toFixed(1)+' u in 2 s)');
  // Space on foot = jump, real key event
  await p.keyboard.down('Space');const jumped=await p.evaluate(()=>!grounded||vy>0);await p.keyboard.up('Space');await p.evaluate(()=>__sim(1.5));
  check(jumped,'Space jumps on foot');
  // every car
  const MODELS=await p.evaluate(()=>MODELS.map(m=>m.id));
  for(const id of MODELS){
    const r=await p.evaluate(id=>{__clear();const c=__mk(id,-250,153.25,Math.PI/2);robot.position.set(-250,0,149);enterManual(c);__sim(1);
      const o={id,driving:GAR.driving===c&&GAR.seatK>=1};__keys({f:true});__sim(4);o.kmh=c.v*KMH;o.moved=c.x+250;
      __keys({f:true,r:true});__sim(.6);o.steer=c.steer;o.headTurn=c.h-Math.PI/2;return o},id);
    await shot(p,'v2-drive-'+id+'.jpg');
    // brake with a real Space key press
    await p.keyboard.down('Space');
    const br=await p.evaluate(()=>{const c=__c=GAR.driving;const v0=c.v;__keys({hb:held.hb});__sim(.25);return{hb:held.hb,v0,v1:c.v,lights:c.tail&&c.tail.k}});
    await p.keyboard.up('Space');
    const st=await p.evaluate(()=>{__keys({hb:true});__sim(5);const v=GAR.driving.v;__keys({b:true});__sim(2.5);const rv=GAR.driving.v;__keys({hb:true});__sim(1.5);__keys({});return{stop:v,rev:rv}});
    check(r.driving&&r.kmh>15&&r.moved>10,id+': drives ('+r.kmh.toFixed(0)+' km/h after 4 s)');
    check(Math.abs(r.steer)>.03&&Math.abs(r.headTurn)>.02,id+': steers');
    check(br.hb&&br.v1<br.v0&&br.lights>.5,id+': Space brakes ('+(br.v0*5).toFixed(0)+'→'+(br.v1*5).toFixed(0)+' km/h), brake lights '+(br.lights||0).toFixed(2));
    check(Math.abs(st.stop)<.05&&st.rev<-.5,id+': stops and reverses ('+(st.rev*5).toFixed(0)+' km/h)');
  }
  // park in the lot: drive the Elantra into A1 aligned, get out
  const park=await p.evaluate(()=>{__clear();const s=GAR.slots.find(s=>s.state==='free');const c=__mk('elantra',s.x,s.z,s.row?0:Math.PI);robot.position.set(s.x+4,0,s.z);enterManual(c);__sim(1);c.v=0;exitManual();__sim(1);return{state:c.state,slot:c.slot&&c.slot.id,occ:s.state}});
  check(park.state==='parked'&&park.occ==='occupied','park in the lot ('+park.slot+')');
  await p.evaluate(()=>{camera.position.set(-30,40,70);robot.position.set(0,0,10)});
  // AI traffic through Garage Lane in auto-garage mode
  const ai=await p.evaluate(()=>{__clear();GAR.auto=true;setSelfPark(true);let maxBlk=0,stuckId=null;const ids=new Set();for(let i=0;i<30*300;i++){update(1/30);for(const c of GAR.cars){ids.add(c.id);if((c.blk||0)>maxBlk){maxBlk=c.blk;stuckId=c.mid}}}updateCamera(1/30);
    return{inCount:GAR.inCount,out:GAR.out,rev:GAR.revenue,cars:GAR.cars.length,maxBlk,stuckId,seen:ids.size}});
  check(ai.inCount>=6&&ai.out>=3&&ai.maxBlk<15,'AI traffic flows in and out of Garage Lane (in '+ai.inCount+', out '+ai.out+', longest wait '+ai.maxBlk.toFixed(1)+' s)');
  await p.evaluate(()=>{camera.position.set(-40,46,80);camera.lookAt(0,0,20);__sim(1/30,1/30);camera.position.set(-40,46,80);camera.lookAt(0,0,20)});
  await p.evaluate(()=>{az=Math.PI-.5;el=.75;dist=48;__sim(.5)});await shot(p,'v2-garage.jpg');
  await p.evaluate(()=>setSelfPark(false));
  // minimap + full map
  const mm=await p.evaluate(()=>{drawMini();const d=mctx.getImageData(10,10,60,60).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]+d[i+1]+d[i+2];return{px:s,bldg:MAPD.bldg.length,roads:MAPD.roads.length}});
  check(mm.px>0&&mm.bldg>50,'minimap draws from MAPD ('+mm.bldg+' buildings, '+mm.roads+' road pieces)');
  await p.evaluate(()=>{__menu.open(true)});await p.keyboard.press('KeyQ');await p.waitForTimeout(400);await shot(p,'v2-map.jpg');
  await p.evaluate(()=>__menu.close());
  // night
  await p.evaluate(()=>{if(DAY)window.__toggleDay();__clear();const c=__mk('taycan',-60,170,Math.PI);robot.position.set(-60,0,175);enterManual(c);__sim(1);__keys({f:true});__sim(2.5);__keys({hb:true});__sim(.3)});
  await shot(p,'v2-night-brake.jpg');
  await p.evaluate(()=>{__keys({});__clear();robot.position.set(0,0,-20);az=.45;el=.3;dist=16;__sim(1)});await shot(p,'v2-night.jpg');
  await p.evaluate(()=>{if(!DAY)window.__toggleDay()});
  check(errs.length===0,'desktop: zero console errors'+(errs.length?' '+errs.join(' | '):''));
  // mobile
  const {p:m,errs:me}=await open(b,{viewport:{width:375,height:812},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await m.evaluate(()=>{GAR.auto=false;robot.position.set(0,0,-20);__sim(1)});await shot(m,'v2-mobile.jpg');
  const mob=await m.evaluate(()=>{const c=__mk('tuk',-250,153.25,Math.PI/2);robot.position.set(-250,0,149);enterManual(c);__sim(1);__keys({f:true});__sim(2);const r=[...document.querySelectorAll('#bBrake,#bExit,#joy')].map(e=>{const b=e.getBoundingClientRect();return b.width>0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1});return r});
  await shot(m,'v2-mobile-drive.jpg');
  const bb=await m.$('#bBrake');await bb.dispatchEvent('pointerdown');const mb=await m.evaluate(()=>{__sim(.3);return{hb:held.hb,k:GAR.driving.tail.k}});await bb.dispatchEvent('pointerup');
  check(mob.every(Boolean),'mobile 375×812: joystick, Brake and Exit buttons on screen');
  check(mb.hb&&mb.k>.3,'mobile: on-screen Brake button brakes');
  check(me.length===0,'mobile: zero console errors'+(me.length?' '+me.join(' | '):''));
  log(fails.length?'\nFAILED: '+fails.length:'\nALL CHECKS PASSED');
  await b.close();process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(2)});
