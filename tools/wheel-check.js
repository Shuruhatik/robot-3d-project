const {chromium}=require('playwright');
const URL=process.argv[2]||'http://localhost:8765/index.html?nointro';
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:960,height:540}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/playlist\.json|404/.test(m.text()))errs.push(m.text())});
  await p.goto(URL);
  await p.waitForFunction(()=>typeof glbPending!=='undefined'&&glbPending<=0,null,{timeout:180000});
  const rows=await p.evaluate(()=>{
    window.__menu&&__menu.close();GAR.auto=false;
    const v=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
    const low=root=>{let mn=1e9;root.updateMatrixWorld(true);root.traverse(o=>{if(!o.isMesh)return;const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);if(v.y<mn)mn=v.y}});return mn};
    const steerOf=(c,w)=>{c.group.updateMatrixWorld(true);const a=w.ax?w.ax.clone():new THREE.Vector3(1,0,0);a.transformDirection(w.st?w.st.matrixWorld:w.roll.parent.matrixWorld);const lat=new THREE.Vector3(Math.cos(c.h),0,-Math.sin(c.h));return Math.atan2(a.clone().cross(lat).dot(up),a.dot(lat))};
    const hubDrift=(c,w)=>{c.group.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(w.roll).getCenter(new THREE.Vector3());return c.group.worldToLocal(b)};
    const mk=(id,x,z,h)=>{const M=MODELS.find(m=>m.id===id);const m=makeVehicle(M.type,0xffffff,'CHECK',id);const c={...m,id:++GAR.nextId,x,z,h,v:0,steer:0,state:'parked',why:'',path:[],i:0,slot:null,gate:null,permit:false,valet:false,manual:false,claimed:false,ready:false,plate:'CHECK',px:x,parkedAt:0,leaveAt:1e9};c.group.position.set(x,0,z);c.group.rotation.y=h;scene.add(c.group);GAR.cars.push(c);return c};
    const step=n=>{for(let i=0;i<n;i++){update(1/60)}};
    const out=[];
    MODELS.forEach(M=>{
      const c=mk(M.id,-250,153.25,Math.PI/2);
      robot.position.set(-250,0,149);enterManual(c);step(70);
      const row={id:M.id,name:M.name,wheels:[]};
      const a0=c.wheels.map(w=>w.ang);const d0=c.x;
      for(const k in held)held[k]=false;held.f=true;step(90);
      held.r=true;step(20);
      const x1=c.x,z1=c.z,a1=c.wheels.map(w=>w.ang),hub1=c.wheels.map(w=>hubDrift(c,w));
      step(5);
      const a2=c.wheels.map(w=>w.ang),hub2=c.wheels.map(w=>hubDrift(c,w)),dist5=Math.abs(c.v)*5/60;
      const steerR=c.wheels.map(w=>steerOf(c,w));
      held.r=false;held.l=true;step(30);const steerL=c.wheels.map(w=>steerOf(c,w));
      held.l=false;held.f=false;held.hb=true;step(40);const lockedSpin=c.wheels.map(w=>w.ang);step(5);const lockedSpin2=c.wheels.map(w=>w.ang);
      held.hb=false;step(200);
      held.b=true;step(80);const ar0=c.wheels.map(w=>w.ang);step(5);const ar1=c.wheels.map(w=>w.ang);const vr=c.v;held.b=false;held.hb=true;step(120);held.hb=false;
      c.wheels.forEach((w,i)=>row.wheels.push({node:w.roll.children[0].name,front:w.front,r:+w.r.toFixed(3),
        spin5:+(a2[i]-a1[i]).toFixed(3),spinRatio:+((a2[i]-a1[i])*w.r/dist5).toFixed(3),
        rev5:+(ar1[i]-ar0[i]).toFixed(3),
        steerR:+(steerR[i]*180/Math.PI).toFixed(1),steerL:+(steerL[i]*180/Math.PI).toFixed(1),
        hubWobble:+hub1[i].distanceTo(hub2[i]).toFixed(4),bottom:+(low(w.roll)).toFixed(3)}));
      row.carSteerR=+(row.wheels.length?0:0);row.revKmh=Math.round(vr*KMH);
      c.v=0;exitManual();step(60);
      const ai=mk(M.id,-250,163,Math.PI/2);ai.state='arriving';ai.valet=true;ai.path=[{x:-236,z:178},{x:-226,z:200},{x:-220,z:240,end:true}];
      const b0=ai.wheels.map(w=>w.ang);let maxSteer=ai.wheels.map(()=>0);
      for(let i=0;i<240;i++){carStep(ai,1/60);ai.group.updateMatrixWorld(true);ai.wheels.forEach((w,k)=>{const s=steerOf(ai,w);if(Math.abs(s)>Math.abs(maxSteer[k]))maxSteer[k]=s})}
      row.ai=ai.wheels.map((w,k)=>({spin:+(w.ang-b0[k]).toFixed(2),maxSteer:+(maxSteer[k]*180/Math.PI).toFixed(1)}));
      row.aiMoved=+Math.hypot(ai.x+250,ai.z-163).toFixed(1);
      GAR.cars.filter(o=>o.plate==='CHECK').forEach(o=>o.state='gone');update(1/60);
      out.push(row);
    });
    return out;
  });
  const fails=[];
  console.log('| Car | Wheel node | Axle | r (u) | Spin in 5 frames fwd (rad) | Spin/roll ratio | Spin 5 frames reverse | Steer R / L (deg) | AI spin (rad) | AI max steer (deg) | Hub wobble | Tyre bottom y |');
  console.log('|---|---|---|---|---|---|---|---|---|---|---|---|');
  rows.forEach(r=>r.wheels.forEach((w,i)=>{
    const ai=r.ai[i];
    const ok=w.spin5>0&&Math.abs(w.spinRatio-1)<.05&&w.rev5<0&&(w.front?Math.abs(w.steerR)>3&&Math.sign(w.steerR)!==Math.sign(w.steerL):Math.abs(w.steerR)<.2&&Math.abs(w.steerL)<.2)&&ai.spin>0&&(w.front?Math.abs(ai.maxSteer)>3:Math.abs(ai.maxSteer)<.2)&&w.hubWobble<.01&&Math.abs(w.bottom)<.02;
    if(!ok)fails.push(r.id+' '+w.node);
    console.log(`| ${i?'':r.name} | ${w.node} | ${w.front?'front (steers)':'rear'} | ${w.r} | ${w.spin5} | ${w.spinRatio} | ${w.rev5} | ${w.steerR} / ${w.steerL} | ${ai.spin} | ${ai.maxSteer} | ${w.hubWobble} | ${w.bottom} | ${ok?'✓':'✗'}`);
  }));
  console.log('\nreverse speed reached:',rows.map(r=>r.id+' '+r.revKmh+' km/h').join(', '));
  console.log('AI distance moved:',rows.map(r=>r.id+' '+r.aiMoved).join(', '));
  console.log(fails.length?'FAIL: '+fails.join(', '):'ALL WHEELS OK');
  console.log('page errors:',errs.length?errs:'none');
  await b.close();process.exit(fails.length||errs.length?1:0);
})();
