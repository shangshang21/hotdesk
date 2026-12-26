// Production archive: the original tear, needle and paper-people stay in 3D.
// All readable editorial information is built from the current story snapshot.
import * as THREE from 'three';
import { C } from './palette.js';
import { Kit, lineGeometry, hex } from './kit.js';
import { rng } from './textures.js';
import { story, prodFont, splitText } from './production-data.js';
import { track, ss, mix } from './rig.js';

export const archiveLayout = (legacy, name) => {
  const wide=name==='wide';
  return {...legacy,
    // The sheet is now an object *inside* the room, not the whole screen.
    x0:wide?-6.10:-4.15, x1:wide?6.10:4.15, y0:wide?-.62:-.95,y1:wide?5.75:7.24,
    m:wide?-.29:-.19,c:.26,fy:-1.9,fm:0,px:0,
    W:wide?1536:1320,H:wide?800:1012,fig:wide?.79:.69,
    stove:wide?[5.55,.76]:[2.55,.63], stamp:wide?[4.90,-.13,1.08]:[3.01,-.32,.91],sy:wide?[4.75,.05]:[6.06,.0],
    cam:wide?track([[0,-2.2,.9,-.4,21.8,10,-26,37,-1.2],[.15,-1.6,1.02,-.2,22.4,9,-24,37,-.8],[.34,-.65,.57,-.1,21.5,9,-15,37,-.35],[.53,.28,.58,-.1,21.6,9,-1,37,0],[.67,.85,1.0,-.1,21.8,10,13,37,.3],[1,.85,1.0,-.1,21.8,10,13,37,.3]])
      :track([[0,-.17,2.0,-.1,29.4,8,-14,38,-.7],[.15,-.15,2.0,-.1,28.8,8,-12,38,-.5],[.34,-.10,2.1,-.1,27.9,7,-7,38,-.2],[.53,.05,1.9,-.1,27.5,6,-1,38,0],[.67,.22,1.75,-.1,28,7,9,38,.24],[1,.22,1.75,-.1,28,7,9,38,.24]])
  };
};
export const factLabel = status => ({confirmed:'已确认',disputed:'有争议',unknown:'待核对',unverified:'待核对'}[status] || '待核对');
const chooseFact = ()=>story.facts.find(f=>f.status==='disputed') || story.facts.find(f=>f.status!=='confirmed') || story.facts[0];
export const archiveConfirmed=()=>Math.min(story.factCount,story.confirmed);
const chinese=(n)=>String(n).padStart(2,'0');

// Printed book jackets, not DOM overlays: RGB channels are ink masks. The red
// pencil is reserved for an explicitly disputed fact, never a generic warning.
export function archiveSheetTexture(L, hot){
  const c=document.createElement('canvas');c.width=L.W;c.height=L.H;
  const g=c.getContext('2d'), R=rng(hot?131:137), sx=L.W/(L.x1-L.x0), sy=L.H/(L.y1-L.y0);
  const X=x=>(x-L.x0)*sx,Y=y=>(L.y1-mix(L.y0,L.y1,(y+.62)/6.37))*sy;
  g.fillStyle='#000';g.fillRect(0,0,L.W,L.H);g.textBaseline='middle';g.textAlign='left';g.lineCap='round';
  const ink='#f00', pencil='#0f0', accent='#00f';
  const text=(s,x,y,size,color=ink,font='Bao',align='left')=>{g.save();g.translate(X(x),Y(y));g.scale(sx/sy,1);g.fillStyle=color;g.textAlign=align;g.font=`${size*sy}px ${prodFont(font)}`;g.fillText(s,0,0);g.restore()};
  const line=(x,y,x2,y2,width=.018,color=pencil)=>{g.strokeStyle=color;g.lineWidth=width*sy;g.beginPath();g.moveTo(X(x),Y(y));for(let i=1;i<=9;i++){const f=i/9;g.lineTo(X(mix(x,x2,f))+(R()-.5)*sx*.012,Y(mix(y,y2,f))+(R()-.5)*sy*.018)}g.stroke()};
  const rect=(x,y,w,h,color=pencil,weight=.017)=>{line(x,y,x+w,y,weight,color);line(x+w,y,x+w,y-h,weight,color);line(x+w,y-h,x,y-h,weight,color);line(x,y-h,x,y,weight,color)};
  const W=L.x1-L.x0,wide=W>10, xL=L.x0+.42, xR=wide?1.84:1.20, leftW=wide?3.65:2.73,rightW=L.x1-xR-.36;
  // Deliberately narrow typography so the torn edge can remain a blank margin.
  const wrap=(s,x,y,maxChars,size,rows,leading=.82,color=ink,font='Bao')=>{let lines=splitText(s,maxChars,rows);lines.forEach((z,i)=>text(z,x,y-i*leading,size,color,font));return lines.length};
  if(hot){
    text(story.synthetic?'示意稿签':'待核稿签',xL,5.23,wide?.29:.28,pencil,'Shou');
    line(xL,4.97,xL+leftW,4.97,.024,ink);
    const headline=story.title||'等待选题内容';
    wrap(headline,xL,4.40,wide?6:5,wide?.62:.49,3,wide?.80:.67,ink,'Bao');
    line(xL,2.24,xL+leftW,2.24,.019,pencil);
    const f=chooseFact();
    text(f?'摘出一条主张':'待取主张',xL,1.93,.26,pencil,'Shou');
    wrap(f?.claim||'尚未收到待核内容',xL,1.50,wide?10:8,wide?.36:.32,3,.45,ink,'Shou');
    const label=f?factLabel(f.status):'等待资料';
    const tone=f?.status==='disputed'?accent:pencil;
    text(label,xL,-.04,.36,tone,'Bao');
    line(xL,-.28,xL+Math.min(leftW,label.length*.40+.16),-.28,.045,tone);
    // The peeled-away backing is a note to the reader, not a second claim.
    text('线索',xR,4.66,wide?.66:.48,pencil,'Shou');
    text('不是事实',xR,3.85,wide?.58:.42,pencil,'Shou');
    for(let i=0;i<4;i++)line(xR,2.8-i*.34,xR+rightW*(.88-i*.085),2.78-i*.34,.015,pencil);
  }else{
    text('原件 / 对照',xR,5.21,.30,pencil,'Shou');
    line(xR,4.97,xR+rightW,4.97,.023,ink);
    const docs=story.sources.slice(0,2);
    docs.forEach((d,i)=>{
      const yy=4.55-i*1.33;
      text('原件 '+chinese(i+1),xR,yy,.23,pencil,'Shou');
      wrap(d.title,xR,yy-.37,wide?10:7,wide?.35:.32,2,.39,ink,'Bao');
      line(xR,yy-1.12,xR+rightW,yy-1.12,.015,pencil);
    });
    if(!docs.length){wrap('尚未收到原始材料',xR,4.30,wide?9:7,.34,2,.43,ink,'Shou');line(xR,3.20,xR+rightW,3.20,.016,pencil);}
    const total=story.factCount,ok=archiveConfirmed();
    text('核验记录',xR,1.35,.25,pencil,'Shou');
    text(`已确认 ${ok} / ${total}`,xR,.86,wide?.43:.38,ink,'Bao');
    text(total===0?'等待事实提取':ok<total?'其余主张尚待核定':'当前主张均已确认',xR,.36,wide?.26:.23,pencil,'Shou');
    if(ok>0){const x=L.stamp[0]-(wide?.53:.38),y=-.11;rect(x,y+.16,wide?1.06:.83,.34,accent,.028);text('核阅',x+.15,y-.005,wide?.24:.20,accent,'Bao');}
  }
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.NoColorSpace;tx.generateMipmaps=true;tx.minFilter=THREE.LinearMipmapLinearFilter;tx.anisotropy=4;return tx;
}

const PAPER='#e8dec6', INK='#17383a';
function drawFolder(slot, data, isFact, index){
  const g=slot.ctx,c=slot.canvas,R=rng(index+521),w=c.width,h=c.height;
  g.clearRect(0,0,w,h);g.fillStyle='rgba(12,30,31,.5)';g.fillRect(13,16,w-23,h-22);
  const poly=(points,color)=>{g.fillStyle=color;g.beginPath();points.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,b));g.closePath();g.fill();};
  poly([[18,12],[w-20,8],[w-12,h-20],[25,h-9]],'#b9aa8b');
  poly([[9,5],[w-25,7],[w-8,h-33],[w-39,h-6],[14,h-10]],PAPER);
  g.save();g.beginPath();g.moveTo(9,5);g.lineTo(w-25,7);g.lineTo(w-8,h-33);g.lineTo(w-39,h-6);g.lineTo(14,h-10);g.closePath();g.clip();
  // Quiet uncoated paper speckle, corner creases and uneven graphite rules.
  for(let n=0;n<1500;n++){const x=R()*w,y=R()*h;g.fillStyle=R()>.5?'rgba(73,63,42,.07)':'rgba(255,251,227,.20)';g.fillRect(x,y,1+R()*3,1+R()*1.5)}
  const rule=(y,b=1)=>{g.strokeStyle='rgba(31,58,56,.27)';g.lineWidth=2*b;g.beginPath();g.moveTo(31,y);g.lineTo(w-40,y+(R()-.5)*2);g.stroke()};
  g.fillStyle=INK;g.textBaseline='middle';g.font=`28px ${prodFont('Shou')}`;
  g.fillText((isFact?'主张 ':'来源 ')+chinese(index+1),32,51);rule(79,1.2);
  const title=(isFact?data?.claim:data?.title)||'待收材料',lines=splitText(title,10,2);g.font=`40px ${prodFont('Bao')}`;lines.forEach((z,j)=>g.fillText(z,32,111+j*48));
  rule(196);g.font=`27px ${prodFont('Shou')}`;
  if(isFact){const label=factLabel(data?.status);g.fillStyle=data?.status==='disputed'?'#99483f':INK;g.fillText(label,32,227);if(data?.status==='confirmed'){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(w-75,214);g.lineTo(w-62,229);g.lineTo(w-40,199);g.stroke()}}
  else{g.fillStyle='rgba(23,56,58,.75)';g.fillText((data?.platform||data?.kind||'原始材料').slice(0,12),32,227)}
  poly([[w-39,h-6],[w-36,h-38],[w-8,h-33]],'#c7baa0');g.restore();
  // Physical tape catches the reflected lamplight along its torn edge.
  g.save();g.translate(w*.49,21);g.rotate(-.13+(R()-.5)*.08);poly([[-58,-21],[57,-19],[55,15],[-61,18]],'rgba(194,183,145,.89)');for(let k=-55;k<55;k+=8){g.strokeStyle='rgba(108,98,71,.10)';g.beginPath();g.moveTo(k,-14);g.lineTo(k+4,14);g.stroke()}g.restore();
  slot.tex.needsUpdate=true;
}
function folder(g,x,y,z,w,h,angle,index){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=270;
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.NoColorSpace;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.anisotropy=4;
  const geo=new THREE.PlaneGeometry(w,h,9,5), a=geo.attributes.position;
  for(let j=0;j<a.count;j++){let u=a.getX(j)/w+.5,v=a.getY(j)/h+.5;a.setZ(j,.12*u*u*(1-v)*(.4+v)+.055*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));}
  geo.computeVertexNormals();
  const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.2,side:THREE.DoubleSide,depthWrite:true});
  const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.rotation.z=angle;mesh.renderOrder=2;mesh.frustumCulled=false;g.add(mesh);
  return {mesh,canvas,ctx:canvas.getContext('2d'),tex,index,x,y,z,angle};
}

// Cabinet joinery, ledgers and articulated inspection lamp. All geometry goes
// through the same hand-drawn Kit renderer (paper-and-ink shading, hulls).
export function makeArchive(E,L,name,g){
  const wide=name==='wide',k=new Kit(705),wood=hex(0x8b8c73),edge=hex(0xb9ae91),steel=hex(0x79918a);
  k.jit=.024;
  const z=-3.28,B=wide?11.8:7.5;
  // Return wall and a visible side bookcase; the camera can now look down the
  // actual archive aisle instead of merely orbiting a painted screen.
  const rx=wide?11.6:7.45;
  k.quad([rx,-4.15,4.5],[rx,-4.15,-5],[rx,11,-5],[rx,11,4.5],C.roofD,{dark:.28});
  for(let i=0;i<6;i++)k.line([[rx-.024,-4.1,-4.6+i*1.55],[rx-.024,10,-4.6+i*1.55]],1.45);
  for(const h of [-2.9,.5,3.9]){
    k.box(rx-.48,h,-.9,.92,.15,5.4,C.woodD,{lw:2.6});
    for(let j=0;j<7;j++){
      const zz=-3.05+j*.65, hh=.53+(j%3)*.21;
      k.box(rx-.64,h+.15,zz,.52,hh,.36+(j%2)*.11,j%3===0?C.kraft:j%3===1?C.wallR:C.roof,{lw:1.3,lean:(j%4===0?.04:0)});
      k.line([[rx-.92,h+.32,zz-.12],[rx-.92,h+.32,zz+.12]],1.0);
    }
  }
  k.box(rx-.12,-4.13,-.85,.26,8.1,.22,C.wood,{lw:1.8});
  // A real overhead crossbar and tiny wire clips suspend the enlarged proofs.
  const top=L.y1, barY=top+.68;
  k.tube([[L.x0-.46,barY,-.45],[L.x1+.46,barY,-.45]],.067,edge,{seg:8});
  for(const x of [L.x0+.28,L.x1-.28]){
    k.tube([[x,barY,-.45],[x+.015,top+.12,.03]],.018,C.ink,{seg:5});
    k.box(x,top-.08,.095,.27,.24,.18,steel,{lw:1.65});
    k.tube([[x-.10,top+.15,.185],[x,top+.26,.185],[x+.10,top+.15,.185]],.021,edge,{seg:5});
  }
  // Continuous frame and shallow filing cabinet niches. Keep center open behind
  // the split sheet: the wall becomes visible as the camera relaxes.
  for(const x of [-B,-B*.55,B*.55,B])k.box(x,-4.05,z,.22,11.5,.36,wood,{lw:2.6});
  for(const y of [-3.2,-.25,2.75,5.7,7.7]){
    k.box(0,y,z,2*B,.17,.78,C.woodD,{lw:2.5});
    k.box(0,y-.055,z+.46,2*B,.11,.10,edge,{lw:1.4});
  }
  // Drawer slots with actual plain blank file jackets, not invented sources.
  for(const s of [-1,1])for(let j=0;j<2;j++){
    const cx=s*(wide?9.12:5.7),cy=-3.05+j*.78;
    k.box(cx,cy,-2.82,wide?3.65:2.05,.64,.75,C.wood,{lw:2.1,grime:.1});
    k.box(cx,cy+.20,-2.35,.68,.27,.07,C.trim,{lw:1.3});
    k.tube([[cx-.23,cy+.23,-2.22],[cx-.23,cy+.34,-2.10],[cx+.23,cy+.34,-2.10],[cx+.23,cy+.23,-2.22]],.032,steel,{seg:5});
    for(let i=0;i<4;i++)k.line([[cx-.30+i*.13,cy+.37,-2.26],[cx-.22+i*.13,cy+.37,-2.26]],.7);
  }
  // Desk below the floating sheet. Visible empty folders and pencil, a real ring
  // magnifier and an old adjustable lamp create a quiet inspection ritual.
  const dx=wide?-5.22:-2.75,dy=-2.98,dz=3.12;
  k.box(dx,dy,dz,wide?4.55:2.90,.19,1.85,C.wall2,{lw:3.0});
  k.box(dx,dy-.33,dz+.09,wide?4.05:2.58,.35,1.49,C.wood,{lw:2.1,grime:.10});
  k.box(dx-.25,dy-.25,dz+.86,.97,.25,.11,C.woodD,{lw:1.4});
  k.tube([[dx-.49,dy-.12,dz+.95],[dx-.02,dy-.12,dz+.95]],.04,steel,{seg:6});
  for(const j of [-1,0,1])k.line([[dx-(wide?2.16:1.33),dy+.196,dz+j*.48],[dx+(wide?2.16:1.33),dy+.196,dz+j*.47]],1.0);
  for(const a of [-1,1])for(const b of [-1,1])k.box(dx+a*(wide?1.93:1.13),-4.12,dz+b*.71,.19,1.19,.19,C.wood,{lw:2.1});
  for(let j=0;j<4;j++)k.box(dx-.43,dy+.20+j*.048,dz+.04,wide?1.73:1.20,.044,1.06,j===2?edge:C.paper,{lw:1.15,rot:(j-1.5)*.056});
  const px=dx+(wide?1.56:.95),py=dy+.255,pz=dz+.48;
  k.tube([[px-.49,py,pz-.18],[px+.31,py,pz+.16]],.037,C.wood,{seg:6});
  k.tube([[px+.31,py,pz+.16],[px+.46,py,pz+.22]],[.037,.003],C.ink,{seg:6});
  // Brass ring and handle, without transparent glass shader/extra render pass.
  // A separate real miniature loupe. Its handle origin follows the inspector's
  // hand in Verify.update(), and it rests on the table if no source is present.
  const lk=new Kit(718),ring=[];lk.jit=.006;
  for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;ring.push([Math.cos(a)*.34,.65+Math.sin(a)*.34,0]);}
  lk.tube(ring,.036,steel,{seg:8});lk.tube([[0,.31,0],[0,.045,0]],.053,C.woodD,{seg:7});lk.lathe(0,0,0,[[.048,0],[.059,.03],[.053,.08]],8,edge,{rings:[[0,1.0]]});
  const loupe=new THREE.Group();for(const [geo,mat,order] of [[lk.merged(),E.fill(),10],[lk.geometry('round'),E.hull(),11],[lineGeometry(lk.lines,{order:false}),E.line({}, {uDraw:{value:1}}),12]]){const m=new THREE.Mesh(geo,mat);m.frustumCulled=false;m.renderOrder=order;loupe.add(m)}g.add(loupe);
  const loupeRest=[dx+(wide?1.12:.68),dy+.24,dz+.64];loupe.position.set(...loupeRest);loupe.rotation.set(-Math.PI/2,0,-.2);
  // A warm shade over the torn margin, cropped only at the room edge.
  const lx=wide?-7.25:-3.45,ly=wide?6.52:8.0,lz=wide?.70:.22;
  k.tube([[lx-.62,ly+1.1,-2.75],[lx-.56,ly+.94,-1.7],[lx+.05,ly+.70,lz],[lx+.18,ly+.45,lz]],.075,steel,{seg:7});
  k.lathe(lx+.18,ly,lz,[[.55,0],[.52,.06],[.25,.42],[.18,.52],[.10,.56]],14,C.roof,{rings:[[0,2.1],[2,1.5]]});
  k.lathe(lx+.18,ly-.065,lz,[[.46,0],[.46,.07],[.05,.08]],16,C.lamp,{win:1,hull:false});
  const norm=new THREE.Mesh(k.merged(),E.fill());norm.frustumCulled=false;g.add(norm);
  const hull=new THREE.Mesh(k.geometry('round'),E.hull());hull.frustumCulled=false;hull.renderOrder=1;g.add(hull);
  const lines=new THREE.Mesh(lineGeometry(k.lines,{order:false}),E.line({}, {uDraw:{value:1}}));lines.frustumCulled=false;lines.renderOrder=5;g.add(lines);
  const cards=[],xs=wide?[[-8.25,4.25],[-9.62,1.2],[-6.85,-1.72],[8.16,4.1],[9.52,1.08],[6.84,-1.5]]:[[-3.65,6.99],[-4.96,3.8],[-3.82,-1.38],[3.6,7.04],[5.03,3.75],[3.67,-1.34]],size=wide?[3.02,1.52]:[2.36,1.19];
  for(let i=0;i<xs.length;i++){let [x,y]=xs[i];cards.push(folder(g,x,y,-2.62+(i%3)*.018,size[0],size[1],[-.11,.09,-.07,.08,-.085,.07][i],i));}
  const facts=[];for(let i=0;i<2;i++)facts.push(folder(g,wide?7.75+i*1.77:2.38+i*1.85,wide?.05:-2.35,-1.93,wide?2.53:1.91,wide?1.34:1.02,i?.10:-.11,6+i));
  const deskCard=folder(g,dx+.38,dy+.226,dz-.21,wide?1.57:1.05,wide?.83:.55,.09,12);
  deskCard.mesh.rotation.set(-Math.PI/2,0,.09);deskCard.mesh.position.set(dx+.38,dy+.227,dz-.21);
  return {cards,facts,deskCard,loupe,loupeRest,desk:[dx,dy,dz],lamp:[lx+.18,ly-.12,lz+.4],version:-1};
}
export function updateArchive(a,p,t){
  if(a.version!==story.version){
    a.cards.forEach((s,i)=>{const data=story.sources[i];s.mesh.visible=!!data;if(data)drawFolder(s,data,false,i)});
    a.facts.forEach((s,i)=>{const data=story.facts[i];s.mesh.visible=!!data;if(data)drawFolder(s,data,true,i)});
    a.deskCard.mesh.visible=!!story.sources[0];if(story.sources[0])drawFolder(a.deskCard,story.sources[0],false,0);a.version=story.version;
  }
  [...a.cards,...a.facts].forEach((s,i)=>{
    const reveal=ss(p,.12+i*.012,.29+i*.012);
    s.mesh.position.set(s.x,s.y-(1-reveal)*.075,s.z+reveal*.035);
    s.mesh.rotation.z=s.angle+Math.sin(t*1.15+i*.8)*.006*reveal;
    s.mesh.rotation.x=(1-reveal)*-.06;s.mesh.rotation.y=(i<3?-.06:.05)*reveal;
  });
}
