(()=>{
const $=s=>document.querySelector('#ct '+s),$$=s=>[...document.querySelectorAll('#ct '+s)],root=document.getElementById('ct');
if(!root)return;
const D=window.STONES,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Đường dẫn ảnh; bản đóng gói một file thay window.CT_IMG bằng ảnh nhúng.
const img=n=>(window.CT_IMG&&window.CT_IMG[n])||(window.CT_BASE||'')+'img/'+n+'.webp',tex=s=>img('da-'+s.id);
const press=(box,b)=>[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));
const btn=(p,label,html,on,fn)=>{const b=document.createElement('button');b.type='button';if(label)b.setAttribute('aria-label',label);b.innerHTML=html;b.setAttribute('aria-pressed',!!on);b.onclick=()=>fn(b);p.append(b);return b};

/* ---------- đầu trang ---------- */
const top=$('.top'),hero=$('.hero'),burger=$('.burger');
const menu=o=>{top.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Đóng menu':'Mở menu');document.documentElement.style.overflow=o?'hidden':''};
burger.onclick=()=>menu(!top.classList.contains('open'));$$('.top nav a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

/* ---------- phiến đá mở đầu ---------- */
const H=D.slice(0,6).map(s=>({...s,src:img('hero-'+s.id),tone:/van-chan|trang-y|mang-nhen/.test(s.id)?'light':'dark'}));
const gl=heroGL($('#hero-gl')),bg=$('#hero-bg img');let hi=0,auto=0;
function setHero(i,b){hi=i;const s=H[i];press($('#hero-pick'),b||$('#hero-pick').children[i]);$('#hero-name').textContent=s.name;hero.dataset.tone=s.tone;top.classList.toggle('dark-ink',s.tone==='light');
  if(!gl||!gl.show(s.src))bg.src=s.src}
H.forEach((s,i)=>{btn($('#hero-pick'),s.name,'',!i,b=>{clearInterval(auto);setHero(i,b)}).style.backgroundImage=`url("${tex(s)}")`});
if(gl)gl.show(H[0].src);
if(!still)auto=setInterval(()=>{if(scrollY<innerHeight*.5&&!document.hidden)setHero((hi+1)%H.length)},7000);

function heroGL(c){
  const g=c.getContext('webgl',{antialias:false});if(!g)return null;
  const vs='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const fs=`precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 R,sA,sB,M;uniform float P,T,Z;
  vec2 cov(vec2 u,vec2 s){float r=R.x/R.y,q=s.x/s.y;vec2 k=r>q?vec2(1.,q/r):vec2(r/q,1.);return (u-.5)*k/Z+.5;}
  float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
  vec3 lit(sampler2D t,vec2 u,vec2 s){vec3 c=texture2D(t,u).rgb;vec2 e=5./s;float l=L(c);
    vec2 n=vec2(L(texture2D(t,u+vec2(e.x,0.)).rgb)-l,L(texture2D(t,u+vec2(0.,e.y)).rgb)-l);
    vec2 a=vec2(R.x/R.y,1.);vec2 d=(M-v)*a;float r2=dot(d,d);
    vec3 N=normalize(vec3(-n*1.5,1.)),Li=normalize(vec3(d,.42)),h=normalize(Li+vec3(0.,0.,1.));
    float sp=pow(max(dot(N,h),0.),70.);
    float x=(v.x-M.x)*a.x+(v.y-.5)*.55;float w=(smoothstep(-.34,-.31,x)-smoothstep(-.06,-.03,x))+(smoothstep(.02,.05,x)-smoothstep(.12,.15,x));
    float g=mix(1.,.45,smoothstep(.45,.75,l));return c*(1.-.14*g+.42*g*exp(-r2*2.6))+sp*.16*vec3(1.,.98,.93)+w*.045*(1.-v.y*.4);}
  void main(){float q=(v.x*1.25+(1.-v.y)*.6)/1.85,e=P*1.12-.06,k=P>=1.?1.:step(q,e);vec2 dr=vec2(.07,.02);
    vec3 c=k>.5?lit(B,cov(v+dr*(1.-P),sB),sB):lit(A,cov(v-dr*P,sA),sA);
    float ed=P>0.&&P<1.?exp(-abs(q-e)*420.):0.;gl_FragColor=vec4(c+ed*.9,1.);}`;
  const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
  g.attachShader(p,mk(g.VERTEX_SHADER,vs));g.attachShader(p,mk(g.FRAGMENT_SHADER,fs));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');g.vertexAttribPointer(g.getAttribLocation(p,'p'),2,g.FLOAT,false,0,0);
  const u=n=>g.getUniformLocation(p,n),U={};for(const n of['A','B','R','sA','sB','M','P','T','Z'])U[n]=u(n);
  const cache={};let a=null,b=null,t0=-1,m=[.68,.62],mt=[.68,.62],on=true,raf=0,want='',bad=false,mouse=0;
  function load(src,cb){if(cache[src])return cb(cache[src]);const i=new Image();i.onload=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
      try{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i)}catch(e){bad=true;c.style.display='none';bg.src=src;return}
      for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
      cb(cache[src]={t,w:i.width,h:i.height})};i.src=src}
  function size(){const d=Math.min(devicePixelRatio,1.75);c.width=c.clientWidth*d;c.height=c.clientHeight*d;g.viewport(0,0,c.width,c.height);kick()}
  function draw(now){raf=0;if(!on||!b)return;let P=1;if(t0>=0){const k=Math.min((now-t0)/1500,1);P=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;if(k===1)t0=-1}
    if(now-mouse>2500&&!still){mt=[.66+Math.sin(now/3100)*.2,.6+Math.cos(now/4300)*.18]}
    m[0]+=(mt[0]-m[0])*.05;m[1]+=(mt[1]-m[1])*.05;const A=a||b;
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A.t);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,b.t);
    g.uniform1i(U.A,0);g.uniform1i(U.B,1);g.uniform2f(U.R,c.width,c.height);g.uniform2f(U.sA,A.w,A.h);g.uniform2f(U.sB,b.w,b.h);g.uniform2f(U.M,m[0],m[1]);g.uniform1f(U.P,P);g.uniform1f(U.Z,1.16);
    g.drawArrays(g.TRIANGLES,0,3);if(!still||t0>=0)kick()}
  function kick(){if(!raf)raf=requestAnimationFrame(draw)}
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect();mt=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height];mouse=performance.now()});
  new ResizeObserver(size).observe(c);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(c);
  return{show(src){if(bad)return false;want=src;load(src,x=>{if(want!==src||x===b)return;a=b;b=x;t0=a&&!still?performance.now():-1;kick()});return true}}
}

/* ---------- thư viện mẫu đá ---------- */
let kind='Tất cả',color='',all=false;const grid=$('#grid'),more=$('#more'),FIRST=12;
['Tất cả','Granite','Marble'].forEach(k=>btn($('#f-kind'),'',k,k===kind,b=>{kind=k;press($('#f-kind'),b);list(true)}));
['Trắng','Kem','Vàng','Nâu','Đỏ','Xanh','Xám','Đen'].forEach(k=>{const s=D.find(x=>x.id===({Xanh:'granite-xanh-ngoc-bich',Vàng:'granite-vang-sa-mac',Nâu:'marble-nau-dam',Kem:'marble-treveteen-light',Trắng:'granite-trang-van-go'})[k])||D.find(x=>x.color===k);btn($('#f-color'),'',`<i></i>${k}`,false,b=>{color=color===k?'':k;press($('#f-color'),color?b:null);list(true)}).firstChild.style.backgroundImage=`url("${tex(s)}")`});
D.forEach((s,i)=>{const d=document.createElement('article');d.className='slab';d.innerHTML=`<button type="button" class="open-it"><img src="${tex(s)}" alt="" loading="lazy"><span class="nm">${s.name}</span></button><button type="button" class="t3" aria-label="Thử ${s.name} trong 3D">Thử trong 3D</button>`;
  d.style.viewTransitionName='slab'+i;d.children[0].onclick=()=>zoom(s);d.children[1].onclick=()=>tryIt(s);grid.append(d);s.el=d});
function list(anim){const run=()=>{const f=D.filter(s=>(kind==='Tất cả'||s.kind===kind)&&(!color||s.color===color)),n=all?f.length:Math.min(FIRST,f.length);
    D.forEach(s=>s.el.hidden=true);f.slice(0,n).forEach(s=>s.el.hidden=false);more.hidden=n>=f.length;more.textContent=`Xem thêm ${f.length-n} mẫu`;
    let e=$('.none');if(!f.length){if(!e){e=document.createElement('p');e.className='none';grid.append(e)}e.textContent=`Chưa có ảnh ${kind.toLowerCase()} màu ${color.toLowerCase()} ở đây. Gọi 0772.246.079 để hỏi mẫu trong kho.`}else if(e)e.remove()};
  anim&&document.startViewTransition&&!still?document.startViewTransition(run):run()}
more.onclick=()=>{all=true;list(true)};list();

const dlg=$('#dlg');let cur=D[0];
function zoom(s){cur=s;$('#d-img').src=tex(s);$('#d-img').alt=s.name;$('#d-name').textContent=s.name;$('#d-kind').textContent=`Đá ${s.kind}, tông ${s.color.toLowerCase()}`;$('#d-url').href=s.url;dlg.showModal()}
$('#d-x').onclick=()=>dlg.close();$('#d-try').onclick=()=>{dlg.close();tryIt(cur)};

/* ---------- phòng thử đá 3D ---------- */
let studio=null,pend=D[0],room='bep';const strip=$('#strip');
[['bep','Bàn bếp'],['thang','Cầu thang'],['may','Thang máy']].forEach(([k,n])=>btn($('#s-scene'),'',n,k===room,b=>{room=k;press($('#s-scene'),b);if(studio)studio.scene(k)}));
D.forEach(s=>{s.sw=btn(strip,s.name,'',false,()=>pick(s))});
function pick(s){pend=s;press(strip,s.sw);strip.scrollTo({left:s.sw.offsetLeft-strip.offsetLeft-strip.clientWidth/2+37,behavior:still?'auto':'smooth'});$('#s-name').textContent=s.name;if(studio)studio.setStone(tex(s))}
function tryIt(s){pick(s);$('#thu-da').scrollIntoView({behavior:still?'auto':'smooth'})}
pick(D[0]);
let loading=false;
function startStudio(){if(loading)return;loading=true;D.forEach(s=>s.sw.style.backgroundImage=`url("${tex(s)}")`);
  const go=()=>{try{studio=window.CTStudio($('#view'),{onDrag:()=>$('#hint').style.opacity=0});studio.scene(room);studio.setStone(tex(pend))}catch(e){fail()}};
  const fail=()=>{studio=null;$('#hint').textContent='Thiết bị này không hỗ trợ 3D. Bạn vẫn có thể xem từng phiến đá ở mục Mẫu đá.'};
  if(window.CTStudio)return go();const j=document.createElement('script');j.src=(window.CT_BASE||'')+'studio.js';j.onload=go;j.onerror=fail;document.head.append(j)}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();startStudio()}},{rootMargin:'900px'}).observe($('#thu-da'));

/* ---------- hạng mục ---------- */
const C='https://chuongtiengranite.com/danh-muc-san-pham/hang-muc-thi-cong/da-op-';
[['ban-bep','Đá ốp bàn bếp'],['cau-thang','Đá ốp cầu thang'],['mat-tien','Đá ốp mặt tiền'],['nen','Đá ốp nền'],['lavabo','Đá ốp lavabo'],['thang-may','Đá ốp thang máy']].forEach(([k,n],i)=>{
  const a=document.createElement('a');a.href=C+k+'/';a.innerHTML=`<img src="${img('hm-'+k)}" alt="" loading="lazy"><span>${n}</span>`;if(i===1)a.className='on';
  const on=()=>$$('.panels a').forEach(x=>x.classList.toggle('on',x===a));a.onmouseenter=a.onfocus=on;
  a.onclick=e=>{if(!a.classList.contains('on')){e.preventDefault();on()}};$('#panels').append(a)});

/* ---------- dự án ---------- */
[['Mặt tiền đá vàng Solarius','Hồ Sen, Hải Phòng',1343,1920],['Cầu thang đá trắng vân xám','Đông Khê, Hải Phòng',1343,1920],['Bàn lavabo đá trắng vân mây','Hải An, Hải Phòng',720,960],['Sàn đá vàng hoàng gia','Hai Bà Trưng, Hà Nội',1343,1920],['Bàn bếp đá trắng ánh kim','Cầu Diễn, Hà Nội',1914,1434],['Cầu thang đá đen vân tia đồng','Hà Đông, Hà Nội',1343,1920],['Thang máy đen tia chớp nhám','Lạch Tray, Hải Phòng',1343,1920],['Cầu thang đen nung kết trắng','An Biên, Hải Phòng',1236,1645]].forEach(([n,p,w,h],i)=>{
  const f=document.createElement('figure');f.innerHTML=`<img src="${img('da'+(i+1))}" alt="${n}" loading="lazy" width="${w}" height="${h}"><figcaption><strong>${n}</strong><span>${p}</span></figcaption>`;$('#track').append(f)});
const proj=$('.proj'),track=$('#track'),kho=$('.kho img');let dist=0;
const wide=matchMedia('(min-width:1081px) and (hover:hover)');
function pin(){const on=wide.matches&&!still&&innerHeight>=620;proj.classList.toggle('pinned',on);track.style.transform='';dist=on?Math.max(0,track.scrollWidth-innerWidth):0;proj.style.height=on?innerHeight+dist+'px':'';scroll()}
const mid=(e)=>{const r=e.getBoundingClientRect();return(r.top+r.height/2-innerHeight/2)/innerHeight};
function scroll(){const y=scrollY;top.classList.toggle('solid',y>hero.offsetHeight-90);
  if(dist){const k=Math.min(1,Math.max(0,-proj.getBoundingClientRect().top/dist));track.style.transform=`translate3d(${-k*dist}px,0,0)`}
  if(!still)kho.style.transform=`translate3d(0,${-9.5+Math.max(-1,Math.min(1,mid(kho.parentNode)))*9}%,0)`}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',pin);addEventListener('load',pin);track.querySelectorAll('img').forEach(i=>i.onload=pin);pin();
// Tab bằng bàn phím / kéo ngang trong khối dự án đang ghim
track.addEventListener('keydown',e=>{if(dist&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();scrollBy({top:e.key==='ArrowRight'?420:-420,behavior:'smooth'})}});

/* ---------- con số, bản đồ ---------- */
if(!still)new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1400)),q=1-(1-k)**4;$$('[data-n]').forEach(n=>n.textContent=Math.round(n.dataset.n*q));if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.4}).observe($('dl'));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$$('iframe[data-src]').forEach(f=>f.src=f.dataset.src)}},{rootMargin:'600px'}).observe($('.maps'));
})();
