import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

window.CTStudio=function(el,opt){
  const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,2));
  R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
  el.appendChild(R.domElement);
  const S=new T.Scene();S.background=new T.Color('#c9d2c9');
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.03).texture;S.environmentIntensity=.5;
  const sun=new T.DirectionalLight('#fff3e2',2.1);sun.position.set(3.6,5.6,4.4);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
  Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:16});S.add(sun);
  S.add(new T.HemisphereLight('#ffffff','#cfd6cd',.12));
  const cam=new T.PerspectiveCamera(32,1,.1,40);

  const blank=new T.DataTexture(new Uint8Array([225,228,224,255]),1,1);blank.colorSpace=T.SRGBColorSpace;blank.needsUpdate=true;
  const U={mA:{value:blank},mB:{value:blank},rA:{value:new T.Vector2(1,1)},rB:{value:new T.Vector2(1,1)},pr:{value:1}};
  // Vân đá tính theo mét thật (khổ phiến ~2,6 m) nên vân liền mạch giữa các mặt; đổi đá bằng đường quét chéo.
  const stone=new T.MeshPhysicalMaterial({color:'#fff',roughness:.2,clearcoat:.7,clearcoatRoughness:.08});
  stone.onBeforeCompile=s=>{
    Object.assign(s.uniforms,U);
    s.vertexShader='varying vec2 vS;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=uv;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader='varying vec2 vS;varying vec3 vW;uniform sampler2D mA,mB;uniform vec2 rA,rB;uniform float pr;\n'+s.fragmentShader.replace('#include <color_fragment>',
     '#include <color_fragment>\nfloat e=(vW.x*.8+vW.y+3.4)/7.;float k=pr>=1.?1.:smoothstep(e-.01,e+.01,pr*1.35-.1);diffuseColor.rgb*=mix(texture2D(mA,vS*rA).rgb,texture2D(mB,vS*rB).rgb,k);');
  };
  const M=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const wall=M('#c3cdc3',.95),floor=M('#c8c9c2',.38),white=M('#f6f7f4',.45),dark=M('#23382c',.5),wood=M('#a87f58',.6),steel=M('#c4c9c8',.28,1),black=M('#1b1f1d',.4,.5),gold=M('#b08d57',.3,.9);
  const glow=new T.MeshStandardMaterial({color:'#fff',emissive:'#ffe9c4',emissiveIntensity:1.6});
  function box(g,m,w,h,d,x,y,z,o=0){
    const b=new T.BoxGeometry(w,h,d);
    if(m===stone){const p=b.attributes.position,n=b.attributes.normal,u=b.attributes.uv;
      for(let i=0;i<p.count;i++){const X=p.getX(i)+x,Y=p.getY(i)+y,Z=p.getZ(i)+z;
        Math.abs(n.getX(i))>.5?u.setXY(i,Z+o,Y):Math.abs(n.getY(i))>.5?u.setXY(i,X+o,-Z+.9):u.setXY(i,X+o,Y)}}
    const e=new T.Mesh(b,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;g.add(e);return e}
  function cyl(g,m,r,h,x,y,z,r2=r){const e=new T.Mesh(new T.CylinderGeometry(r,r2,h,40),m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;g.add(e);return e}
  function bar(g,m,a,b,r){const A=new T.Vector3(...a),B=new T.Vector3(...b),e=new T.Mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),14),m);e.position.copy(A).lerp(B,.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());e.castShadow=true;g.add(e)}
  function room(g,fm=floor){const f=box(g,fm,14,.1,12,0,-.05,2.2);f.castShadow=false;const w=box(g,wall,14,5,.1,0,2.5,-1.95);w.castShadow=false}

  const build={
    bep(g){room(g);
      box(g,M('#2a2e2b',.7),4.1,.1,.52,0,.05,-1.62);
      for(let i=0;i<5;i++)box(g,dark,.808,.72,.58,-1.64+i*.82,.46,-1.6);
      box(g,stone,4.14,.045,.66,0,.865,-1.58);box(g,stone,4.14,.68,.02,0,1.227,-1.885,.4);
      for(let i=0;i<5;i++)box(g,white,.808,.78,.36,-1.64+i*.82,1.96,-1.72);
      box(g,black,.62,.012,.44,.82,.893,-1.58);
      bar(g,steel,[-.8,.88,-1.8],[-.8,1.2,-1.8],.013);bar(g,steel,[-.8,1.2,-1.805],[-.8,1.2,-1.56],.013);box(g,black,.6,.008,.4,-.8,.89,-1.55);
      box(g,stone,2.5,.06,1.0,0,.9,.35);box(g,stone,.06,.87,1.0,-1.22,.435,.35,.3);box(g,stone,.06,.87,1.0,1.22,.435,.35,.3);
      box(g,wood,2.36,.86,.62,0,.43,.2);
      for(let i=1;i<4;i++)box(g,M('#7d5c3e',.7),.006,.8,.01,-1.18+i*.59,.43,.512);
      for(const x of[-.62,.12,.86]){cyl(g,dark,.17,.05,x-.1,.66,.98);for(const[a,b]of[[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]])bar(g,black,[x-.1+a,.64,.98+b],[x-.1+a*1.35,0,.98+b*1.35],.01)}
      for(const x of[-.65,.65]){bar(g,black,[x,3.6,.35],[x,2.02,.35],.006);cyl(g,black,.05,.2,x,1.95,.35,.13);cyl(g,glow,.1,.01,x,1.846,.35)}
      cyl(g,white,.055,.26,-.75,1.06,.3,.075);const lf=M('#5d8f63',.8);for(let i=0;i<9;i++){const a=i*2.4;bar(g,lf,[-.75,1.18,.3],[-.75+Math.cos(a)*.17,1.42+(i%3)*.07,.3+Math.sin(a)*.17],.006);const s=new T.Mesh(new T.SphereGeometry(.036,14,10),lf);s.scale.set(1,1.5,.5);s.position.set(-.75+Math.cos(a)*.17,1.44+(i%3)*.07,.3+Math.sin(a)*.17);s.castShadow=true;g.add(s)}
      cyl(g,wood,.16,.05,.5,.955,.3,.1)},
    thang(g){room(g);const n=11,r=.29,h=.17,W=1.35,z=-1.2,x0=-1.75;
      for(let i=0;i<n;i++){const x=x0+i*r,y=(i+1)*h;
        
        box(g,stone,r+.035,.035,W+.03,x+r/2-.017,y-.017,z,i*.11);box(g,stone,.018,h-.035,W,x-.009,y-.035-(h-.035)/2,z,i*.17);
        if(i<n-1||1)bar(g,black,[x+r/2,y,z+W/2-.05],[x+r/2,y+.86,z+W/2-.05],.009)}
      const xe=x0+n*r,ye=n*h,sh=new T.Shape();sh.moveTo(x0,0);for(let i=0;i<n;i++){sh.lineTo(x0+i*r,(i+1)*h-.03);sh.lineTo(x0+(i+1)*r,(i+1)*h-.03)}sh.lineTo(xe+2.6,ye-.03);sh.lineTo(xe+2.6,0);
      const sg=new T.ExtrudeGeometry(sh,{depth:W-.02,bevelEnabled:false}),sm=new T.Mesh(sg,white);sm.position.z=z-W/2+.01;sm.castShadow=sm.receiveShadow=true;g.add(sm);box(g,stone,2.6,.04,W+.03,xe+1.3,ye-.02,z);
      const hz=z+W/2-.05;bar(g,wood,[x0+r/2-.12,h+.79,hz],[xe-r/2,ye+.86,hz],.026);bar(g,wood,[xe-r/2,ye+.86,hz],[xe+2.6,ye+.86,hz],.026);
      for(let i=0;i<9;i++)bar(g,black,[xe+.14+i*.29,ye,hz],[xe+.14+i*.29,ye+.86,hz],.009);
      box(g,stone,14,.012,2.2,0,.006,.57);
      cyl(g,M('#dfe3dd',.7),.24,.46,-2.75,.23,-.75,.18);const lf=M('#4d7d55',.8);for(let i=0;i<16;i++){const a=i*2.4,q=.22+.02*i;const s=new T.Mesh(new T.SphereGeometry(.11,16,12),lf);s.scale.set(.55,1.9,.16);s.position.set(-2.75+Math.cos(a)*q*.7,.75+(i%5)*.13,-.75+Math.sin(a)*q*.7);s.rotation.set(Math.sin(a)*.6,-a,Math.cos(a)*-.6);s.castShadow=true;g.add(s)}},
    may(g){room(g,stone);const z=-1.55;
            const o=.62,H=2.25;
      for(const c of[-1.25,1.25]){for(const s of[-1,1])box(g,black,.07,H+.07,.2,c+s*(o-.02),(H+.07)/2,z+.1);box(g,black,o*2+.03,.07,.2,c,H+.035,z+.1);
        for(const s of[-1,1])box(g,steel,o-.06,H,.03,c+s*(o/2-.028),H/2,z+.02);
        box(g,black,.26,.1,.012,c,H+.24,z+.095);const e=box(g,glow,.06,.045,.005,c,H+.24,z+.104);e.castShadow=false}
      box(g,stone,1.26,3.4,.18,0,1.7,z);for(const s of[-1,1])box(g,stone,6,3.4,.18,s*(1.87+3),1.7,z,s*.7);for(const c of[-1.25,1.25])box(g,stone,1.24,3.4-H-.07,.18,c,H+.07+(3.4-H-.07)/2,z);
      box(g,steel,.09,.24,.015,0,1.12,z+.097);for(const y of[1.17,1.07])cyl(g,glow,.016,.008,0,y,z+.107).rotation.x=Math.PI/2;
      box(g,gold,8,.02,.012,0,3.12,z+.095);
      for(const s of[-1,1]){box(g,M('#dfe3dd',.7),.36,.5,.36,s*2.45,.25,-1.1);const lf=M('#4d7d55',.8);for(let i=0;i<14;i++){const a=i*2.4,q=.2+.015*i;const m=new T.Mesh(new T.SphereGeometry(.1,16,12),lf);m.scale.set(.5,2,.16);m.position.set(s*2.45+Math.cos(a)*q*.7,.8+(i%5)*.12,-1.1+Math.sin(a)*q*.6);m.rotation.set(Math.sin(a)*.6,-a,Math.cos(a)*-.6);m.castShadow=true;g.add(m)}}}
  };
  const views={bep:{t:[0,1.0,-.35],r:5.7,a:.5,p:.33,w:4.6},thang:{t:[.3,1.4,-.8],r:6.9,a:-.42,p:.2,w:5},may:{t:[0,1.42,-1.2],r:6.6,a:.3,p:.1,w:4.9}};
  const G={};let cur=null,V=views.bep,az=.5,po=.33,ta=0,tp=0,da=0,dp=0,vis=false,raf=0,W=0,Hh=0;
  function scene(k){for(const i in G)G[i].visible=false;if(!G[k]){G[k]=new T.Group();build[k](G[k]);S.add(G[k])}G[k].visible=true;cur=k;V=views[k];da=dp=0;az=V.a+.35;R.shadowMap.needsUpdate=true;kick()}
  const cache={},L=new T.TextureLoader();let want='',anim=null;
  function setStone(src){want=src;return new Promise((ok,no)=>{const go=t=>{if(want!==src)return ok();
      U.mA.value=U.mB.value;U.rA.value.copy(U.rB.value);U.mB.value=t;const w=2.6,a=t.image.width/t.image.height;U.rB.value.set(1/w,a/w);U.pr.value=still||U.mA.value===blank?1:0;anim=still||U.mA.value===blank?null:performance.now();kick();ok()};
    cache[src]?go(cache[src]):L.load(src,t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=8;cache[src]=t;go(t)},undefined,no)})}
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function size(){W=el.clientWidth;Hh=el.clientHeight;if(!W)return;R.setSize(W,Hh);cam.aspect=W/Hh;cam.updateProjectionMatrix();kick()}
  function frame(now){raf=0;if(!vis)return;
    if(anim!==null){const k=Math.min((now-anim)/1300,1);U.pr.value=k<.5?2*k*k:1-2*(1-k)*(1-k);if(k===1)anim=null}
    const sway=still||drag?0:Math.sin(now/5200)*.07;ta=V.a+da+sway;tp=V.p+dp;az+=(ta-az)*.06;po+=(tp-po)*.08;
    const fit=Math.max(1,(V.w/2)/(Math.tan(cam.fov*Math.PI/360)*cam.aspect*V.r)),r=V.r*Math.min(fit,1.9);
    cam.position.set(V.t[0]+Math.sin(az)*Math.cos(po)*r,V.t[1]+Math.sin(po)*r,V.t[2]+Math.cos(az)*Math.cos(po)*r);cam.lookAt(...V.t);
    R.render(S,cam);if(!still||anim!==null||drag||Math.abs(ta-az)>.001)kick()}
  function kick(){if(!raf)raf=requestAnimationFrame(frame)}
  let drag=null;const c=R.domElement;c.style.touchAction='pan-y';
  c.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,da,dp];c.setPointerCapture(e.pointerId);kick();opt&&opt.onDrag&&opt.onDrag()});
  c.addEventListener('pointermove',e=>{if(!drag)return;da=Math.max(-.95-V.a,Math.min(.95-V.a,drag[2]-(e.clientX-drag[0])*.005));dp=Math.max(.04-V.p,Math.min(.75-V.p,drag[3]+(e.clientY-drag[1])*.004));kick()});
  for(const t of['pointerup','pointercancel'])c.addEventListener(t,()=>{drag=null});
  new ResizeObserver(size).observe(el);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(el);
  size();return{scene,setStone}
};
