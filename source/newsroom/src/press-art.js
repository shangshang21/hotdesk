// Production press only. All positions are ordinary 3D geometry in the original
// hand-inked renderer; no image sequences, post-composited props, or fake data.
import * as THREE from 'three';
import { C } from './palette.js';
import { clamp, ss, mix, track } from './rig.js';

// The old scroll edition has its own choreography. These cameras hold a detail
// of the center press long enough to read the physical action, then ease back
// to the three recognizable platform towers. No sudden zoom or Dutch-angle cut.
export const PRINT_CAM = {
  wide:track([[.15,0,4.65,0,14.4,-5,-13,46,0],[.19,0,4.8,0,13.85,-6,-14,46,-1.1],
    [.235,-.48,5.15,.45,11.45,-4,-10,45,-.6],[.285,-.12,4.32,.62,11.1,-5,3,45,0],
    [.327,.38,3.85,.55,11.55,-4,8,46,.5],[.36,0,4.50,0,14.0,-6,5,46,0],
    [.51,0,4.6,0,13.1,-6,4,46,0],[.9,0,3.7,0,11.2,0,0,46,0]]),
  tall:track([[.15,0,5.3,0,17.1,-4,-8,46,0],[.19,0,5.3,0,16.5,-5,-10,46,-.8],
    [.235,-.20,5.38,.28,14.7,-4,-8,46,-.4],[.285,-.12,4.62,.55,14.1,-4,1,46,0],
    [.327,.15,4.55,.38,15.7,-5,6,46,.4],[.36,0,4.85,0,18.4,-6,4,46,0],
    [.51,0,5.1,0,15.8,-5,3,46,0],[.9,0,3.8,0,12.8,0,0,46,0]])
};

// A hub and toothed ring. Each tooth is a real tapered prism, using the same
// pitch module on both gears. The hollow ring/spokes give the silhouette breath.
export function toothedGear(stage,parent,seed,r,teeth,q,primary=true,hero=true) {
  const half=.11*q, addon=(hero?.105:.084)*q, axis=p=>[p[0],p[2],p[1]], ring=r*.73;
  const g=stage.kit(seed,k=>{
    k.jit=.012*q;
    k.lathe(0,0,0,[[ring,-half],[r*.93,-half],[r*.97,-half*.65],[r*.97,half*.64],[r*.93,half],[ring,half],[ring,-half]],32,primary?(hero?C.tin:C.wallR):C.wallR,{m:axis,flip:true,rings:hero?[[1,2.5],[3,2.5],[5,1.7]]:[[3,2],[5,1.3]]});
    const rad=(a,v)=>[Math.cos(a)*v,Math.sin(a)*v];
    for(let j=0;j<teeth;j++){
      const a=j*2*Math.PI/teeth,d=2*Math.PI/teeth;
      const pts=[rad(a-d*.33,r*.95),rad(a-d*.22,r+addon),rad(a+d*.22,r+addon),rad(a+d*.33,r*.95)];
      k.prism(pts,-half*.78,half*.82,hero?(j%4===0?C.paper:C.tin):C.wallR,{side:C.mid,lw:hero?1.42:1.12,jit:.004*q});
      if(hero&&j%4===0){const a1=a+d*.37;pencil(k,r*.8,r*.94,a1,half+.018*q,1.1*q)}
    }
    const spokes=primary?5:(hero?4:3);
    for(let j=0;j<spokes;j++){
      const a=j*2*Math.PI/spokes,rr=r*.81;
      k.tube([[Math.cos(a)*r*.18,Math.sin(a)*r*.18,0],[Math.cos(a)*r*.54,Math.sin(a)*r*.54,.02*q],[Math.cos(a)*rr,Math.sin(a)*rr,0]],.083*q,primary?C.wall2:C.mid,{seg:8});
      if(hero&&primary&&j%2===0)pencil(k,r*.25,rr,a+.055,half*.84,1.15*q)
    }
    k.lathe(0,0,0,[[.001,-half*1.15],[r*.24,-half*1.15],[r*.27,half*.98],[r*.19,half*1.55],[.001,half*1.55]],18,C.mid,{m:axis,flip:true,rings:[[1,2],[3,2.2]]});
    k.lathe(0,0,0,[[.001,half*1.55],[r*.10,half*1.55],[r*.10,half*2],[.001,half*2]],6,C.paper,{m:axis,flip:true,rings:[[2,2]]});
    k.line([[-r*.045,-r*.03,half*2.09],[r*.045,r*.03,half*2.09]],2.5*q)
  },{dyn:true,to:parent,o:4});
  return g;
}
function pencil(k,a,b,t,z,lw){k.line([[Math.cos(t)*a,Math.sin(t)*a,z],[Math.cos(t+.045)*(a+b)*.5,Math.sin(t+.045)*(a+b)*.5,z],[Math.cos(t+.025)*b,Math.sin(t+.025)*b,z]],lw)}

// The feed guide is a pair of real coaxial cylinders. The ink cylinder has an
// engraved, slightly worn dark surface; end flanges keep it recognizably metal.
export function feedRoller(stage,parent,seed,length,r,q,ink=false){
  const axis=p=>[p[1],p[2],p[0]], end=length*.5, g=stage.kit(seed,k=>{
    k.jit=.009*q;
    k.lathe(0,0,0,[[.001,-end-.15*q],[r*.35,-end-.15*q],[r*.35,-end],[r*.94,-end],[r,-end+.07*q],[r,end-.07*q],[r*.94,end],[r*.35,end],[r*.35,end+.15*q],[.001,end+.15*q]],22,ink?C.roofD:C.tin,{m:axis,rings:[[2,2],[3,1.8],[5,1.8],[6,2],[8,1.5]],colAt:(i)=>i<3||i>6?C.wallR:ink?C.tinIn:C.tin});
    for(let j=0;j<7;j++){
      const a=j*2*Math.PI/7,r1=r*1.015;
      k.line([[-end+.15*q,Math.cos(a)*r1,Math.sin(a)*r1],[-end*.1,Math.cos(a+.045)*r1,Math.sin(a+.045)*r1],[end-.15*q,Math.cos(a)*r1,Math.sin(a)*r1]],ink?1.2:1.5,{chalk:ink?.32:0});
    }
  },{dyn:true,to:parent,o:7});
  return g;
}

// Isolated press-page uniform. Decal from actual draft texture is progressively
// inked from the leading edge, not redrawn to a fake title and not a shared shader.
export function applyInkReveal(material, uniform){
  const decl='varying vec2 vUv2;', marker='  vec3 c = nightTint(base);';
  if(!material.fragmentShader.includes(decl)||!material.fragmentShader.includes(marker))throw Error('Press ink shader interface changed');
  material.uniforms.uPressInkReveal=uniform;
  material.fragmentShader=material.fragmentShader.replace(decl,decl+'\nuniform float uPressInkReveal;');
  material.fragmentShader=material.fragmentShader.replace(marker,
    `  if(vUv2.x>-.5){ float paperRow=clamp((vUv2.y-.544)/.453,0.,1.); float edge=(nz(vL.xy*5.)-.5)*.023; dc*=smoothstep(paperRow-.035+edge,paperRow+.035+edge,uPressInkReveal); }\n${marker}`);
  material.needsUpdate=true;
}

// Paper bends down and forward as it moves through the nip, then hangs under
// gravity with a damped leading-edge curl. Fill and line geometry use the SAME
// continuous deformation, so outlines never float away from the hand-drawn sheet.
export function preparePaper(group){
  const buffers=[];
  group.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const geo=mesh.geometry;
    if(geo.getAttribute('iA')){
      for(const key of ['iA','iB']){const a=geo.getAttribute(key);a.setUsage(THREE.DynamicDrawUsage);buffers.push({a,base:a.array.slice(),geo,line:true})}
    }else if(geo.getAttribute('position')){
      const a=geo.getAttribute('position');a.setUsage(THREE.DynamicDrawUsage);buffers.push({a,base:a.array.slice(),geo,line:false});
    }
  });
  group.userData.pressPaperBuffers=buffers;return group;
}
export function foldPaper(group,pw,ph,feed,t,i){
  const buffers=group.userData.pressPaperBuffers;if(!buffers)return;
  const f=clamp(feed), loaded=ss(f,.01,.24), curl=(.12+.47*Math.sin(Math.PI*f))*(1-.56*ss(f,.8,1));
  const fall=ss(f,.1,.94), recoil=f>.79 ? Math.sin((f-.79)*22)*Math.exp(-(f-.79)*14)*.09 : 0;
  const wave=Math.sin(t*3.7+i*.55)*.012;
  for(const {a,base,geo,line} of buffers){
    for(let v=0;v<base.length;v+=3){
      const x=base[v],y=base[v+1],z=base[v+2],r=clamp(.5-y/ph),u=clamp(x/(pw*.5),-1,1);
      const tip=r*r*r, dip=Math.sin(Math.PI*r)*curl*loaded, edge=tip*(.20+.14*u*u+.035*u)*loaded;
      a.array[v]=x*(1-.008*loaded*Math.sin(Math.PI*r)) + wave*r*r*(.6+.4*u);
      a.array[v+1]=y + (.11+curl*.19+.068*u*u-.025*u)*tip*loaded - .06*fall*r;
      a.array[v+2]=z+dip+edge + (recoil+wave)*tip;
    }
    a.needsUpdate=true;
    if(!line)geo.computeVertexNormals();
  }
}

export function paperFeed(p,index){
  // A short intake, steady pull, then a weighty settle. Tiny stagger changes
  // the three machines' rhythm without implying a backend publication order.
  const offset=[0,.008,.017][index], q=clamp((p-(.194+offset))/(.153-offset));
  return q<.18 ? .15*ss(q,0,.18) : q<.82 ? mix(.15,.88,ss(q,.18,.82)) : mix(.88,1,ss(q,.82,1));
}
