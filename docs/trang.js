(()=>{
const root=document.getElementById('ct');if(!root)return;
const $=(s,p=root)=>p.querySelector(s),$$=(s,p=root)=>[...p.querySelectorAll(s)],main=$('main');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=n=>window.ANH?.[n]||`anh/${n}.webp`,bg=id=>`style="background-image:url(${img('s'+id)})"`;
const HM={'ban-bep':'Bàn bếp','cau-thang':'Cầu thang','lavabo':'Lavabo','mat-tien':'Mặt tiền','thang-may':'Thang máy','nen':'Nền nhà'};
const TONE={'Trắng':920,'Kem':954,'Vàng':929,'Nâu':952,'Đỏ':901,'Xanh':891,'Tím':939,'Xám':886,'Đen':912};
const VAN={lon:'Vân lớn',manh:'Vân mảnh',hat:'Hạt đều',tron:'Trơn, ít vân'},VK={'lớn':'lon','mảnh':'manh','hạt':'hat','trơn':'tron'};
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const T_=Object.fromEntries(Object.keys(TONE).map(t=>[slug(t),t]));
const xen=L=>{const g={},o=[];L.forEach(n=>(g[n.h]??=[]).push(n));while(o.length<L.length)for(const k of['ban-bep','cau-thang','mat-tien','lavabo','thang-may','nen'])g[k]?.length&&o.push(g[k].shift());return o};
const DA=window.DA.map(d=>({...d,v:VK[d.v],ten:`Đá ${d.k} ${d.n}`})),NHA=xen([...window.NHA.filter(n=>n.id>99),...window.NHA.filter(n=>n.id<99)]);
const da=id=>DA.find(d=>d.id===+id),nha=id=>NHA.find(d=>d.id===+id),thuc=id=>NHA.filter(n=>n.s===id);
const m2=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:1});
const ZALO='https://zalo.me/0772246079',GOC='https://chuongtiengranite.com/';

/* ---------- bảng chọn, lưu trên máy của khách ---------- */
let B={da:[],nha:[],dt:[],note:''};try{B={...B,...JSON.parse(localStorage.getItem('ct-bang-chon')||'{}')}}catch{}
B.da=B.da.filter(da);B.nha=B.nha.filter(nha);
const luu=()=>{try{localStorage.setItem('ct-bang-chon',JSON.stringify(B))}catch{}dem()};
const dem=()=>{const n=B.da.length+B.nha.length+B.dt.length,e=$('#dem');e.hidden=!n;e.textContent=n};
let tt;const bao=(t,link=true)=>{const e=$('#toast');e.innerHTML=`<span></span>${link?'<a href="#bang-chon">Xem bảng chọn</a>':''}`;e.firstChild.textContent=t;if(!link)e.firstChild.style.paddingRight='8px';e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)};
const nutLuu=(k,id,ten,chu='Lưu mẫu')=>{const on=B[k].includes(id);return`<button type="button" class="save" data-k="${k}" data-id="${id}" data-chu="${chu}" aria-pressed="${on}" aria-label="${on?'Bỏ lưu':'Lưu'} ${ten}">${on?'Đã lưu':chu}</button>`};
root.addEventListener('click',e=>{const b=e.target.closest('.save');if(!b)return;e.preventDefault();const{k,id}=b.dataset,i=+id,on=!B[k].includes(i),ten=k==='da'?da(i).ten:nha(i).n;
  B[k]=on?[...B[k],i]:B[k].filter(x=>x!==i);luu();
  $$(`.save[data-k="${k}"][data-id="${id}"]`).forEach(x=>{x.setAttribute('aria-pressed',on);x.textContent=on?'Đã lưu':x.dataset.chu;x.setAttribute('aria-label',(on?'Bỏ lưu ':'Lưu ')+ten)});
  bao(on?`Đã thêm ${ten}`:`Đã bỏ ${ten}`)});

/* ---------- mảnh dùng chung ---------- */
const the=d=>`<article class="card"><a href="#da-${d.id}"><div class="im"><img src="${img('s'+d.id)}" alt="" loading="lazy" width="600" height="600">${thuc(d.id).length?'<b class="real" style="font-weight:500">Có ảnh nhà thật</b>':''}</div><strong>${d.ten}</strong><span>Tông ${d.t.toLowerCase()}, ${VAN[d.v].toLowerCase()}</span></a>${nutLuu('da',d.id,d.ten)}</article>`;
const chips=(on,co)=>Object.entries(HM).map(([k,n])=>`<button type="button" class="chip" data-h="${k}" aria-pressed="${k===on}">${n}</button>`).join('');
const tones=(on,co)=>Object.keys(TONE).filter(t=>NHA.some(n=>n.t===t)).map(t=>`<button type="button" class="tone" data-t="${t}" aria-pressed="${t===on}" ${co(t)?'':'disabled hidden'}><i ${bg(TONE[t])}></i>${t}</button>`).join('');
const khung=n=>`<button type="button" data-xem="${n.id}"><span class="im"><img src="${img(n.im[0][0])}" alt="${n.n}" loading="lazy" width="${n.im[0][1]}" height="${n.im[0][2]}">${n.im.length>1?`<b class="n">${n.im.length} ảnh</b>`:''}</span><strong>${n.n}</strong><span>${HM[n.h]}${n.p?', '+n.p:''}</span></button>`;

/* ---------- xem công trình ---------- */
const dlg=$('#xem');let ds=[],vt=0;
function xem(id,list){ds=list&&list.length?list:[nha(id)];vt=Math.max(0,ds.findIndex(n=>n.id===+id));ve();if(!dlg.open)dlg.showModal()}
function ve(){const n=ds[vt],s=n.s&&da(n.s),goi=s?[]:DA.filter(d=>d.t===n.t).sort((a,b)=>(b.v==='lon')-(a.v==='lon')).slice(0,2);
  dlg.innerHTML=`<button class="x" type="button" aria-label="Đóng"></button><div class="lb"><div class="big"><img src="${img(n.im[0][0])}" alt="${n.n}"></div><div>
  <div><p class="mute">${HM[n.h]}, tông ${n.t.toLowerCase()}</p><h2>${n.n}</h2>${n.p?`<p>${n.p}</p>`:''}</div>
  ${n.im.length>1?`<div class="thumbs">${n.im.map((m,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}" aria-label="Ảnh ${i+1}"><img src="${img(m[0])}" alt=""></button>`).join('')}</div>`:''}
  ${nutLuu('nha',n.id,n.n,'Lưu ý tưởng này').replace('class="save"','class="save" style="box-shadow:inset 0 0 0 1.5px currentColor"')}
  ${s?`<div style="width:100%"><p style="margin-bottom:8px">Mẫu đá cùng tên trong kho mẫu</p><a class="same" href="#da-${s.id}"><img src="${img('s'+s.id)}" alt=""><span><strong>${s.ten}</strong>Xem phiến đá</span></a></div>`:`<div style="width:100%;display:grid;gap:8px"><p>Phiến đá cùng tông ${n.t.toLowerCase()}</p>${goi.map(d=>`<a class="same" href="#da-${d.id}"><img src="${img('s'+d.id)}" alt=""><span><strong>${d.ten}</strong>${VAN[d.v]}</span></a>`).join('')}</div>`}
  ${ds.length>1?`<div class="nav2"><button class="btn line" type="button" data-d="-1">Ảnh trước</button><button class="btn line" type="button" data-d="1">Ảnh sau</button></div>`:''}</div></div>`;dlg.scrollTop=0}
dlg.addEventListener('click',e=>{const t=e.target;if(t===dlg||t.closest('.x')||t.closest('a'))return dlg.close();const i=t.closest('[data-i]'),d=t.closest('[data-d]');
  if(i){$('.big img',dlg).src=img(ds[vt].im[i.dataset.i][0]);$$('.thumbs button',dlg).forEach(b=>b.setAttribute('aria-pressed',b===i))}
  if(d){vt=(vt+ +d.dataset.d+ds.length)%ds.length;ve();$(`[data-d="${d.dataset.d}"]`,dlg).focus()}});
dlg.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&ds.length>1){vt=(vt+d+ds.length)%ds.length;ve();$('.x',dlg).focus()}});

/* ---------- TRANG CHỦ ---------- */
const DEP={'ban-bepTrắng':980,'ban-bepĐen':997,'lavaboTrắng':1016,'lavaboĐen':1007,'mat-tienVàng':1022,'cau-thangTrắng':986,'thang-mayTrắng':1036};
function trangChu(){
  let h='ban-bep',t='Trắng';const DU=window.NHA.filter(n=>n.p),dem=x=>DA.filter(d=>d.t===x).length;
  main.innerHTML=`<section class="hero"><div>
    <h1>Xem đá trong nhà thật trước khi chọn</h1>
    <p class="lead">Chọn chỗ cần ốp và tông màu bạn thích. Trang sẽ đưa ra ảnh công trình Chương Tiến đã làm.</p>
    <div class="find"><fieldset><legend>Bạn cần đá cho</legend><div class="chips" id="fh">${chips(h)}</div></fieldset><fieldset><legend>Tông màu</legend><div class="chips" id="ft"></div></fieldset><a class="btn" id="fg"></a></div>
  </div><div class="collage" id="col"></div></section>
  <section class="sec"><div class="in hd"><h2>86 mẫu đá, xếp theo tông màu</h2><p>Bắt đầu từ màu tường, màu tủ bếp nhà bạn rồi chọn đá cho hợp.</p></div>
    <div class="strips in">${Object.entries(TONE).map(([k,id])=>`<a href="#mau-da-${slug(k)}" ${bg(id)}><span>${k}<small>${dem(k)} mẫu</small></span></a>`).join('')}</div></section>
  <section class="in" style="padding-bottom:clamp(64px,8vw,124px)"><div class="hd"><h2>Từ lúc xem mẫu đến lúc hỏi giá</h2></div><div class="steps">
    <div><a class="stage st1" href="#mau-da" aria-label="Xem mẫu đá"><i ${bg(909)}></i><i ${bg(962)}></i><i ${bg(887)}></i></a><h3>Lưu những mẫu bạn thích</h3><p>Đặt các phiến cạnh nhau để so tông và vân. Không cần đăng ký tài khoản.</p></div>
    <div><a class="stage st2" href="#cam-nang" aria-label="Tính diện tích đá"><svg viewBox="0 0 360 220" aria-hidden="true"><defs><pattern id="pv" patternUnits="userSpaceOnUse" width="360" height="260"><image href="${img('s887')}" width="360" height="260" preserveAspectRatio="xMidYMid slice"/></pattern></defs><rect x="20" y="24" width="300" height="60" fill="url(#pv)"/><rect x="20" y="96" width="300" height="60" fill="url(#pv)"/><g font-family="Be Vietnam Pro" font-weight="500" font-size="16" fill="#12301f"><text x="170" y="184" text-anchor="middle">3 m</text><text x="328" y="59">0,6</text><text x="328" y="131">0,6</text><text x="20" y="212" font-weight="600" font-size="19" fill="#1c6b20">Khoảng 4 m²</text></g></svg></a><h3>Tính số mét vuông cần dùng</h3><p>Nhập kích thước bếp, cầu thang, mặt tiền. Có tính cả phần hao hụt khi cắt.</p></div>
    <div><a class="stage st3" href="#bang-chon" aria-label="Mở bảng chọn"><q>Chào Chương Tiến, tôi muốn hỏi giá:
1. Đá Granite Black Magic
2. Đá Marble Vàng Màng Nhện
Diện tích: bàn bếp khoảng 4 m²</q></a><h3>Gửi một tin nhắn đủ thông tin</h3><p>Trang tự soạn tin gồm mẫu đá, diện tích và ghi chú. Bạn gửi qua Zalo để nhận báo giá.</p></div></div></section>
  <section style="padding-bottom:clamp(64px,8vw,124px)"><div class="in hd"><h2>Công trình ở Hải Phòng và Hà Nội</h2><a class="lnk" href="#nha-that">Xem cả ${NHA.length} công trình</a></div><div class="rail" id="rail" tabindex="0" role="region" aria-label="Công trình đã thi công">${DU.map(n=>`<button type="button" data-xem="${n.id}"><img src="${img(n.im[0][0])}" alt="" loading="lazy"><strong>${n.n}</strong><span>${n.p}</span></button>`).join('')}</div></section>
  <section class="shop"><img src="${img('kho')}" alt="Các phiến đá xếp trên giá trong kho" loading="lazy" width="1200" height="1200"><div><h2>Hơn 20 năm đồng hành cùng những công trình đá</h2><p>Đội ngũ thợ lành nghề, chuyên nghiệp, theo công trình từ thiết kế đến hoàn thiện.</p><dl class="nums"><div><dt>Năm kinh nghiệm</dt><dd>20+</dd></div><div><dt>Công trình</dt><dd>500+</dd></div><div><dt>Mẫu đá</dt><dd>100+</dd></div></dl><a class="btn" style="background:#fff;color:#12301f" href="#ve-chung-toi">Về Chương Tiến</a></div></section>
  <section class="in sec"><div class="hd"><h2>Khách hàng nói gì</h2></div><div class="revs">${[['Chất lượng đá rất đẹp, đường vân tự nhiên và bề mặt hoàn thiện sắc nét. Đội ngũ thi công làm việc cẩn thận, đúng tiến độ và xử lý từng chi tiết rất chỉn chu. Gia đình tôi rất hài lòng với công trình.','Anh Hùng','Hồ Sen, Hải Phòng'],['Đá có màu sắc đồng đều, độ bóng đẹp và tạo cảm giác rất sang trọng cho không gian. Các hạng mục được đo đạc, lắp đặt chính xác. Dịch vụ bảo hành và hỗ trợ sau thi công cũng rất chu đáo.','Anh Minh','Đông Khê, Hải Phòng'],['Chương Tiến tư vấn rất tận tâm, giúp tôi lựa chọn được loại đá phù hợp với thiết kế và ngân sách. Quá trình thi công chuyên nghiệp, sạch sẽ, bàn giao đúng hẹn. Thành phẩm thực tế đẹp hơn mong đợi.','Anh Hùng','Cầu Diễn, Hà Nội']].map(r=>`<article><p>${r[0]}</p><strong>${r[1]}</strong><span>${r[2]}</span></article>`).join('')}</div></section>`;
  const loc=()=>NHA.filter(n=>n.h===h&&n.t===t);
  function doi(){const co=x=>NHA.some(n=>n.h===h&&n.t===x);if(!co(t))t=Object.keys(TONE).find(co);
    $$('#fh .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===h));$('#ft').innerHTML=tones(t,co);
    const L=loc(),them=NHA.filter(n=>n.h===h&&n.t!==t),A=[...L].sort((a,b)=>(b.id===DEP[h+t])-(a.id===DEP[h+t])),B3=[...A.map(n=>[n,n.im[0]]),...A.flatMap(n=>n.im.slice(1).map(m=>[n,m])),...them.map(n=>[n,n.im[0]])].slice(0,3);
    $('#col').innerHTML=B3.map(([n,m],i)=>`<a href="#nha-that" data-xem="${n.id}"><img src="${img(m[0])}" alt="${n.n}">${i?'':`<span class="tag">${n.n}<span>${HM[n.h]}, tông ${n.t.toLowerCase()}</span></span>`}</a>`).join('');
    const g=$('#fg');g.textContent=`Xem ${L.length} ${HM[h].toLowerCase()} tông ${t.toLowerCase()}`;g.href=`#nha-that-${h}-${slug(t)}`}
  $('#fh').onclick=e=>{const b=e.target.closest('.chip');if(b){h=b.dataset.h;doi()}};$('#ft').onclick=e=>{const b=e.target.closest('.tone');if(b){t=b.dataset.t;doi();$(`#ft [data-t="${t}"]`).focus()}};
  doi();$('#col').onclick=e=>{const a=e.target.closest('[data-xem]');if(a){e.preventDefault();xem(a.dataset.xem,[...loc(),...NHA.filter(n=>n.h===h&&n.t!==t)])}};$('#rail').onclick=e=>{const a=e.target.closest('[data-xem]');if(a)xem(a.dataset.xem,DU)};
}

/* ---------- MẪU ĐÁ ---------- */
let F={k:'',t:'',v:'',q:'',r:false};
function mauDa(t){if(t!==undefined)F={k:'',t:t||'',v:'',q:'',r:false};
  main.innerHTML=`<div class="in cat"><aside class="side" id="side"><h1>Mẫu đá</h1><label>Tìm theo tên<input id="q" type="search" placeholder="Ví dụ: Volakas" autocomplete="off"></label><button type="button" class="btn line fbtn" id="fb" aria-expanded="false">Lọc theo loại, tông, vân</button>
   <fieldset id="ot"><legend>Tông màu</legend><div class="tones2"></div></fieldset><fieldset id="ov"><legend>Kiểu vân</legend><div></div></fieldset><fieldset id="ok"><legend>Loại đá</legend><div></div></fieldset></aside>
   <div><div class="count"><span id="n" role="status"></span><button type="button" class="lnk" id="xoa" hidden>Bỏ hết bộ lọc</button></div><div class="cards" id="kq"></div></div></div>`;
  const hop=(d,bo)=>(bo==='k'||!F.k||d.k===F.k)&&(bo==='t'||!F.t||d.t===F.t)&&(bo==='v'||!F.v||d.v===F.v)&&(!F.r||thuc(d.id).length)&&(!F.q||slug(d.ten).includes(slug(F.q.trim())));
  const o=(f,v,n,i)=>{const c=DA.filter(d=>hop(d,f)&&d[f]===v).length;return`<button type="button" class="opt" data-f="${f}" data-v="${v}" aria-pressed="${F[f]===v}" ${c||F[f]===v?'':'disabled'}>${i?`<i ${bg(i)}></i>`:''}${n}<em>${c}</em></button>`};
  function ve(){const L=DA.filter(d=>hop(d));L.sort((a,b)=>thuc(b.id).length-thuc(a.id).length);
    $('#ot div').innerHTML=Object.entries(TONE).map(([k,i])=>o('t',k,k,i)).join('');$('#ov div').innerHTML=Object.entries(VAN).map(([k,n])=>o('v',k,n,{lon:909,manh:950,hat:927,tron:960}[k])).join('');
    $('#ok div').innerHTML=o('k','Granite','Granite')+o('k','Marble','Marble')+`<button type="button" class="opt" data-f="r" aria-pressed="${F.r}">Có ảnh nhà thật<em>${DA.filter(d=>thuc(d.id).length).length}</em></button>`;
    $('#n').textContent=L.length?`${L.length} mẫu${F.t?' tông '+F.t.toLowerCase():''}`:'';$('#xoa').hidden=!(F.k||F.t||F.v||F.q||F.r);
    $('#kq').innerHTML=L.map(the).join('')||`<p style="grid-column:1/-1">Chưa có mẫu nào khớp. Kho còn nhiều mẫu chưa đăng, bạn có thể <a class="lnk" href="${ZALO}" target="_blank" rel="noopener">hỏi qua Zalo</a>.</p>`}
  $('#q').value=F.q;$('#q').oninput=e=>{F.q=e.target.value;ve()};$('#xoa').onclick=()=>{F={k:'',t:'',v:'',q:'',r:false};$('#q').value='';ve()};
  $('#side').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const{f,v}=b.dataset;F[f]=f==='r'?!F.r:F[f]===v?'':v;ve();($(`.opt[data-f="${f}"]${v?`[data-v="${v}"]`:''}`)||$('#q')).focus({preventScroll:true})});
  $('#fb').onclick=e=>{const s=$('#side').classList.toggle('show');e.target.setAttribute('aria-expanded',s);e.target.textContent=s?'Đóng bộ lọc':'Lọc theo loại, tông, vân'};ve()}

/* ---------- CHI TIẾT ---------- */
function motMau(id){const d=da(id);if(!d)return mauDa('');const R=thuc(d.id),cung=R.length?R:NHA.filter(n=>n.t===d.t).slice(0,4),G=d.k==='Granite';
  const gan=DA.filter(x=>x!==d&&x.t===d.t).sort((a,b)=>(b.v===d.v)-(a.v===d.v)).slice(0,4);
  main.innerHTML=`<section class="one"><div class="zoom" id="z"><img src="${img('s'+d.id)}" alt="Bề mặt ${d.ten}"><p>${matchMedia('(hover:hover)').matches?'Rê chuột để soi vân đá':'Chạm để soi vân đá'}</p></div><div class="info"><a class="lnk" href="#mau-da-${slug(d.t)}">Mẫu đá tông ${d.t.toLowerCase()}</a><h1>${d.ten}</h1>
   <dl class="spec"><dt>Loại đá</dt><dd>${d.k}</dd><dt>Tông màu</dt><dd>${d.t}</dd><dt>Kiểu vân</dt><dd>${VAN[d.v]}</dd><dt>Hay dùng cho</dt><dd>${G?'Bàn bếp, cầu thang, mặt tiền, nền nhà':'Thang máy, tường trong nhà, nền phòng khách'}</dd></dl>
   <p class="note">${G?'Granite cứng, khó xước và chịu nhiệt tốt nên hợp với chỗ dùng nhiều.':'Marble có vân đẹp nhưng mềm hơn granite, dễ ố khi gặp chanh, giấm. Nên cân nhắc nếu dùng làm bàn bếp.'} Màu trên màn hình có thể lệch so với phiến thật, bạn nên xem tại showroom trước khi chốt.</p>
   <div class="row"><a class="btn" href="${ZALO}" target="_blank" rel="noopener">Hỏi giá qua Zalo</a>${nutLuu('da',d.id,d.ten,'Lưu vào bảng chọn').replace('class="save"','class="save" style="min-height:52px;font-size:16px;box-shadow:inset 0 0 0 1.5px currentColor"')}</div>
   <p style="margin-top:20px"><a class="lnk" href="${GOC}san-pham/${d.u}/" target="_blank" rel="noopener">Trang sản phẩm trên website</a></p></div></section>
  ${cung.length?`<section class="in sec" style="padding-bottom:0"><div class="hd"><h2>${R.length?'Mẫu này trong nhà thật':`Công trình tông ${d.t.toLowerCase()} đã làm`}</h2><p>${R.length?'Công trình dùng đá cùng tên. Màu và vân có thể khác nhau giữa các lô đá.':'Chưa có ảnh công trình của đúng mẫu này. Đây là các công trình cùng tông màu để bạn hình dung.'}</p></div><div class="four" id="cg">${cung.flatMap(n=>n.im.map(m=>[n,m])).slice(0,4).map(([n,m])=>`<article class="card"><a href="#nha-that" data-xem="${n.id}"><div class="im"><img src="${img(m[0])}" alt="" loading="lazy" style="aspect-ratio:1"></div><strong>${n.n}</strong><span>${HM[n.h]}${n.p?', '+n.p:''}</span></a></article>`).join('')}</div></section>`:''}
  <section class="in sec"><div class="hd"><h2>Mẫu gần giống</h2></div><div class="four">${gan.map(the).join('')}</div></section>`;
  const z=$('#z'),im=$('img',z);const di=e=>{const r=z.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
  z.onpointermove=e=>{if(e.pointerType==='mouse'){di(e);z.classList.add('z')}};z.onpointerleave=e=>{if(e.pointerType==='mouse')z.classList.remove('z')};z.onclick=e=>{if(e.pointerType!=='mouse'){di(e);z.classList.toggle('z')}};
  const c=$('#cg');if(c)c.onclick=e=>{const a=e.target.closest('[data-xem]');if(a){e.preventDefault();xem(a.dataset.xem,cung)}}}

/* ---------- ĐÁ TRONG NHÀ THẬT ---------- */
let N={h:'',t:''};
function nhaThat(h,t){if(h!==undefined)N={h:h||'',t:t||''};
  main.innerHTML=`<section class="house in"><div class="hd"><h1>Đá trong nhà thật</h1><p>Ảnh chụp tại công trình Chương Tiến đã làm. Lưu lại căn nhà bạn thích để cho thợ xem khi tư vấn.</p></div><div class="fbar"><div class="chips" id="nh"></div><div class="chips" id="nt"></div></div><div class="wall" id="w"></div></section>`;
  let L=[];function ve(){const co=x=>NHA.some(n=>(!N.h||n.h===N.h)&&n.t===x);if(N.t&&!co(N.t))N.t='';L=NHA.filter(n=>(!N.h||n.h===N.h)&&(!N.t||n.t===N.t));
    $('#nh').innerHTML=`<button type="button" class="chip" data-h="" aria-pressed="${!N.h}">Tất cả</button>`+chips(N.h);$('#nt').innerHTML=tones(N.t,co);$('#w').innerHTML=L.map(khung).join('');history.replaceState(null,'','#'+['nha-that',N.h,N.t&&slug(N.t)].filter(Boolean).join('-'))}
  $('#nh').onclick=e=>{const b=e.target.closest('.chip');if(b){N.h=b.dataset.h;ve();$(`#nh [data-h="${N.h}"]`).focus({preventScroll:true})}};$('#nt').onclick=e=>{const b=e.target.closest('.tone');if(b){N.t=N.t===b.dataset.t?'':b.dataset.t;ve();$(`#nt [data-t="${b.dataset.t}"]`).focus({preventScroll:true})}};
  $('#w').onclick=e=>{const b=e.target.closest('[data-xem]');if(b)xem(b.dataset.xem,L)};ve()}

/* ---------- TÍNH ĐÁ ---------- */
const TINH={
 'ban-bep':{o:[['l','Tổng chiều dài bếp',3.6],['d','Chiều sâu mặt bếp',.6],['v','Chiều cao ốp vách (0 nếu không ốp)',.6],['il','Bàn đảo, chiều dài (0 nếu không có)',0],['iw','Bàn đảo, chiều rộng',.9]],m:x=>[['Mặt bếp',x.l,x.d,1],['Ốp vách',x.l,x.v,1],['Bàn đảo',x.il,x.iw,1]]},
 'cau-thang':{o:[['n','Số bậc',21,'bậc'],['w','Chiều rộng thang',.9],['d','Mặt bậc sâu',.27],['h','Cổ bậc cao',.17],['cl','Chiếu nghỉ, chiều dài (0 nếu không có)',1.8],['cw','Chiếu nghỉ, chiều rộng',.9]],m:x=>[['Mặt bậc',x.w,x.d,x.n],['Cổ bậc',x.w,x.h,x.n],['Chiếu nghỉ',x.cl,x.cw,1]]},
 'lavabo':{o:[['l','Chiều dài mặt lavabo',1.2],['d','Chiều sâu',.55],['v','Gờ ốp tường cao',.1],['f','Diềm mặt trước cao',.15]],m:x=>[['Mặt lavabo',x.l,x.d,1],['Gờ tường',x.l,x.v,1],['Diềm trước',x.l,x.f,1]]},
 'mat-tien':{o:[['w','Chiều rộng mặt tiền',5],['h','Chiều cao ốp',4],['c','Tổng diện tích cửa (trừ ra)',8,'m²']],m:x=>[['Mặt tiền',x.w,x.h,1]],tru:x=>x.c},
 'thang-may':{o:[['w','Chiều rộng mảng tường ốp',1.8],['h','Chiều cao ốp',2.8],['cw','Cửa thang, chiều rộng',.8],['ch','Cửa thang, chiều cao',2.1],['n','Số tầng',4,'tầng']],m:x=>[['Mỗi tầng',x.w,x.h,x.n]],tru:x=>x.cw*x.ch*x.n,cua:x=>[x.cw,x.ch]},
 'nen':{o:[['l','Chiều dài phòng',6],['w','Chiều rộng phòng',4.5]],m:x=>[['Nền',x.l,x.w,1]]}};
const CN=[['ban-bep','n998-0','Granite, đá nung kết','Chịu nhiệt, khó xước. Nếu thích marble, cần lau ngay khi dính chanh, giấm, nghệ.'],['cau-thang','n991-0','Granite','Bền với chỗ đi lại nhiều. Nên làm rãnh chống trượt ở mũi bậc, nhất là nhà có trẻ nhỏ và người lớn tuổi.'],['mat-tien','n983-0','Granite','Chịu nắng mưa tốt. Marble để ngoài trời dễ xuống bóng và bạc màu theo thời gian.'],['nen','n1028-0','Granite, marble','Marble hợp phòng khách, phòng ngủ. Lối đi nhiều hoặc sân nên dùng granite.'],['lavabo','n1009-0','Granite, đá nung kết','Tông tối dễ thấy vệt nước đọng, tông trắng dễ thấy vết ố. Nên lau khô sau khi dùng.'],['thang-may','n1036-0','Marble, granite, đá nung kết','Ốp đứng, ít va chạm nên có thể thoải mái chọn đá vân lớn làm điểm nhấn.']];
let C={h:'ban-bep',x:{},hao:10};
function camNang(){
  main.innerHTML=`<section class="calc"><form id="cf" onsubmit="return false"><h1 style="font-size:clamp(32px,3vw,46px)">Nhà mình cần bao nhiêu đá?</h1><div class="chips" id="ch"></div><div id="co" class="f2"></div><label><span id="hl"></span><input id="hao" type="range" min="0" max="20" step="1"></label></form>
   <div class="draw"><svg id="sv" role="img" aria-label="Các tấm đá cần dùng, vẽ theo tỉ lệ"></svg><div class="res"><div><p>Cần khoảng</p><output id="kq2" for="cf"></output></div><button type="button" class="btn" id="them">Thêm vào bảng chọn</button></div><p class="mute" style="font-size:15px">Con số để ước lượng khi hỏi giá. Thợ sẽ đo lại tại nhà trước khi cắt đá.</p></div></section>
   <section class="in sec"><div class="hd"><h2>Chỗ nào nên dùng đá gì</h2><p>Kinh nghiệm chung khi chọn đá. Nhà bạn có yêu cầu riêng thì cứ hỏi để được tư vấn kỹ hơn.</p></div><div class="guide">${CN.map(([h,i,d,g])=>`<article><img src="${img(i)}" alt="" loading="lazy"><div><h3>${HM[h]}</h3><p>${d}</p></div><div><p>${g}</p><p style="margin-top:8px"><a class="lnk" href="#nha-that-${h}">Xem ${HM[h].toLowerCase()} đã làm</a></p></div></article>`).join('')}</div>
   <p style="margin-top:28px">Đọc thêm: <a class="lnk" href="${GOC}tone-mau-da-op-lat/" target="_blank" rel="noopener">Cách chọn tone màu đá ốp lát phù hợp với không gian cho gia chủ</a></p></section>`;
  const gia=()=>{const D=TINH[C.h],x={};D.o.forEach(([k,,v])=>x[k]=C.x[C.h+k]??v);return x};
  function o(){const D=TINH[C.h],x=gia();$('#ch').innerHTML=chips(C.h);$('#co').innerHTML=D.o.map(([k,n,,u])=>`<label>${n}<span class="u"><input id="i-${k}" data-k="${k}" type="number" inputmode="decimal" min="0" max="999" step="${u==='bậc'||u==='tầng'?1:.01}" value="${x[k]}"><b>${u||'m'}</b></span></label>`).join('');ve()}
  let kq=0;function ve(){const D=TINH[C.h],x=gia(),M=D.m(x).filter(p=>p[1]>0&&p[2]>0&&p[3]>0),s=Math.max(0,M.reduce((a,p)=>a+p[1]*p[2]*p[3],0)-(D.tru?D.tru(x):0));kq=s*(1+C.hao/100);
    $('#kq2').textContent=m2(kq)+' m²';$('#hao').value=C.hao;$('#hl').textContent=`Cộng thêm hao hụt khi cắt: ${C.hao}%`;$('#them').disabled=!(kq>0);
    const sv=$('#sv'),W=Math.max(280,sv.clientWidth),H=Math.max(300,Math.min(460,innerHeight*.5));sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.style.flex='none';
    const P=M,vat=B.da[B.da.length-1]||887,gap=58,mw=Math.max(...P.map(p=>p[1]),.01),th=P.reduce((a,p)=>a+p[2],0)||.01,k=Math.min((W-96)/mw,(H-gap*P.length)/th);let y=0;
    sv.innerHTML=`<defs><pattern id="pt" patternUnits="userSpaceOnUse" width="${W}" height="${H}"><image href="${img('s'+vat)}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></pattern></defs>`+P.map(p=>{const w=p[1]*k,h=Math.max(p[2]*k,6);y+=26;const g=`<text x="0" y="${y-8}">${p[0]}${p[3]>1?`, ${p[3]} tấm`:''}</text><rect x="0" y="${y}" width="${w}" height="${h}" fill="url(#pt)"/>${D.cua?`<rect x="${(w-D.cua(x)[0]*k)/2}" y="${y+h-D.cua(x)[1]*k}" width="${D.cua(x)[0]*k}" height="${D.cua(x)[1]*k}" fill="#f1f4ee"/>`:''}<text x="${w+10}" y="${y+h/2+5}">${p[2].toLocaleString('vi-VN')} m</text><text x="${w/2}" y="${y+h+20}" text-anchor="middle">${p[1].toLocaleString('vi-VN')} m</text>`;y+=h+32;return g}).join('');sv.setAttribute('viewBox',`0 0 ${W} ${y}`);sv.style.height=y+'px'}
  $('#ch').onclick=e=>{const b=e.target.closest('.chip');if(b){C.h=b.dataset.h;o();$(`#ch [data-h="${C.h}"]`).focus()}};$('#co').oninput=e=>{C.x[C.h+e.target.dataset.k]=Math.max(0,parseFloat(e.target.value)||0);ve()};$('#hao').oninput=e=>{C.hao=+e.target.value;ve()};
  $('#them').onclick=()=>{B.dt=[...B.dt.filter(d=>d[0]!==HM[C.h]),[HM[C.h],Math.round(kq*10)/10]];luu();bao(`Đã thêm ${HM[C.h].toLowerCase()} ${m2(kq)} m²`)};o()}

/* ---------- BẢNG CHỌN ---------- */
function bangChon(){const D=B.da.map(da),I=B.nha.map(nha);
  if(!D.length&&!I.length&&!B.dt.length){main.innerHTML=`<section class="in board"><div class="empty"><div><h1>Bảng chọn của bạn</h1><p>Lưu vài mẫu đá để đặt cạnh nhau so sánh, rồi gửi cả danh sách cho Chương Tiến báo giá. Danh sách chỉ nằm trên máy của bạn.</p><div class="row"><a class="btn" href="#mau-da">Xem mẫu đá</a><a class="lnk" href="#nha-that">Xem đá trong nhà thật</a></div></div><div class="cards">${[909,962,928].map(i=>the(da(i))).join('')}</div></div></section>`;
    main.addEventListener('click',e=>{if(e.target.closest('.save')&&location.hash==='#bang-chon')setTimeout(bangChon,60)},{once:true});return}
  main.innerHTML=`<section class="in board"><div class="hd"><h1>Bảng chọn của bạn</h1><button type="button" class="lnk" id="het">Xoá hết, chọn lại</button></div>
   ${D.length?`<div class="side-by">${D.map(d=>`<article><a href="#da-${d.id}"><img src="${img('s'+d.id)}" alt="Bề mặt ${d.ten}"></a><div><strong>${d.ten}</strong><span class="mute">Tông ${d.t.toLowerCase()}, ${VAN[d.v].toLowerCase()}</span><span class="mute">${d.k==='Granite'?'Cứng, chịu nhiệt, hợp chỗ dùng nhiều':'Vân đẹp, mềm hơn, tránh axit'}</span><button type="button" class="rm" data-x="da" data-id="${d.id}">Bỏ mẫu này</button></div></article>`).join('')}</div>`:`<p class="note">Bạn chưa lưu phiến đá nào. <a class="lnk" href="#mau-da">Xem mẫu đá</a></p>`}
   <div class="two"><div><h2>Nhà bạn thích</h2>${I.length?`<div class="ideas">${I.map(n=>`<div><img src="${img(n.im[0][0])}" alt=""><p>${n.n}</p><button type="button" class="rm" data-x="nha" data-id="${n.id}">Bỏ</button></div>`).join('')}</div>`:`<p class="mute">Lưu ảnh công trình để thợ hiểu đúng kiểu bạn muốn. <a class="lnk" href="#nha-that">Xem công trình</a></p>`}
     <h2 style="margin-top:40px">Diện tích</h2>${B.dt.length?`<ul class="m2" style="margin-top:0">${B.dt.map((d,i)=>`<li>${d[0]}<b>${m2(d[1])} m²</b><button type="button" class="rm" data-x="dt" data-id="${i}" aria-label="Bỏ ${d[0]}">Bỏ</button></li>`).join('')}</ul>`:''}<p style="margin-top:12px"><a class="lnk" href="#cam-nang">Tính diện tích đá</a></p>
     <label style="margin-top:32px">Ghi chú thêm<textarea id="note" rows="3" placeholder="Ví dụ: nhà ở Lê Chân, cần làm trước Tết"></textarea></label></div>
   <div class="msg"><h2 style="margin:0">Tin nhắn gửi báo giá</h2><pre id="tin"></pre><a class="btn" id="gui" href="${ZALO}" target="_blank" rel="noopener">Sao chép và mở Zalo</a><p style="font-size:15px" id="hd">Tin nhắn được sao chép sẵn. Khi Zalo mở ra, bạn chỉ cần dán vào và gửi.</p></div></div></section>`;
  const tin=()=>['Chào Chương Tiến, tôi muốn hỏi giá:',...D.map((d,i)=>`${i+1}. ${d.ten}`),I.length?'Công trình tham khảo: '+I.map(n=>`${n.n} (${HM[n.h].toLowerCase()})`).join('; '):'',B.dt.length?'Diện tích ước tính: '+B.dt.map(d=>`${d[0].toLowerCase()} ${m2(d[1])} m²`).join(', '):'',B.note.trim()?'Ghi chú: '+B.note.trim():''].filter(Boolean).join('\n');
  const vt=()=>$('#tin').textContent=tin();$('#note').value=B.note;$('#note').oninput=e=>{B.note=e.target.value;luu();vt()};vt();
  $('#gui').onclick=()=>{const p=navigator.clipboard?navigator.clipboard.writeText(tin()):Promise.reject();p.then(()=>bao('Đã sao chép tin nhắn',false)).catch(()=>{const r=document.createRange();r.selectNodeContents($('#tin'));getSelection().removeAllRanges();getSelection().addRange(r);$('#hd').textContent='Trình duyệt không cho sao chép tự động. Tin nhắn đã được bôi đen, bạn chép rồi dán vào Zalo.'})};
  $('#het').onclick=()=>{const cu=JSON.stringify(B);B={da:[],nha:[],dt:[],note:''};luu();bangChon();bao('Đã xoá bảng chọn',false);const u=document.createElement('button');u.type='button';u.className='lnk';u.textContent='Lấy lại';u.style.paddingRight='8px';u.onclick=()=>{B=JSON.parse(cu);luu();bangChon();$('#toast').classList.remove('on')};$('#toast').append(u)};
  $$('.rm').forEach(b=>b.onclick=()=>{const{x,id}=b.dataset;B[x]=x==='dt'?B.dt.filter((_,i)=>i!==+id):B[x].filter(i=>i!==+id);luu();bangChon()})}

/* ---------- VỀ CHÚNG TÔI, LIÊN HỆ ---------- */
function veChungToi(){main.innerHTML=`<section class="who"><img src="${img('ong-chuong')}" alt="Ông Nguyễn Văn Chương" width="1125" height="1500"><div><h1>“Tôi tự hào về việc cung cấp những tấm đá granite với đa dạng màu sắc, mẫu mã và chất lượng tốt nhất cho khách hàng của mình.”</h1><p><strong style="font-weight:600">Ông Nguyễn Văn Chương</strong><br><span class="mute">Chủ cửa hàng Chương Tiến Granite</span></p><p>Với sứ mệnh làm đẹp không gian sống và làm việc của khách hàng, tôi đã dành nhiều năm để nắm bắt sâu sắc về các xu hướng thiết kế và chất lượng sản phẩm.</p><p><a class="lnk" href="${GOC}ong-nguyen-van-chuong/" target="_blank" rel="noopener">Đọc câu chuyện đầy đủ</a></p></div></section>
  <section class="in sec"><div class="hd"><h2>Chúng tôi làm gì cho bạn</h2></div><div class="vals">${[['thang-xoan','Đa dạng sản phẩm','Đá granite, marble nhiều màu sắc, kích thước và mẫu mã, từ bình dân đến cao cấp.'],['bep-den-trang','Tư vấn tận tình','Hỗ trợ từ lúc chọn đá, thiết kế đến thi công, theo nhu cầu và ý tưởng của bạn.'],['phong-khach','Kiểm tra trước khi bàn giao','Sản phẩm được kiểm tra kỹ lưỡng trước khi công trình đến tay khách hàng.']].map(v=>`<article><img src="${img(v[0])}" alt="" loading="lazy"><h3>${v[1]}</h3><p>${v[2]}</p></article>`).join('')}</div></section>`}
function lienHe(){const co=/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname),q=s=>encodeURIComponent(s);
  const P=[['Showroom','6 Nguyễn Văn Linh, Lạch Tray, Lê Chân, Hải Phòng','','trung-bay'],['Kho đá','190 Đường Đại Mỗ, Hà Đông, Hà Nội',' (đối diện cây xăng số 68)','kho']];
  main.innerHTML=`<section class="in reach"><div><h1>Gọi hoặc ghé xem đá tận nơi</h1><p class="mute" style="margin-top:14px;max-width:480px">Tư vấn miễn phí, khảo sát tận nơi tại Hải Phòng và Hà Nội.</p></div><div><a class="num" href="tel:0772246079">0772.246.079</a><div class="row" style="margin-top:18px"><a class="btn" href="${ZALO}" target="_blank" rel="noopener">Nhắn Zalo</a><a class="lnk" href="${GOC}lien-he/" target="_blank" rel="noopener">Gửi qua form liên hệ</a></div></div></section>
  <section class="in places">${P.map(p=>`<article><div class="map" style="background-image:url(${img(p[3])})">${co?`<iframe title="Bản đồ ${p[0]}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q(p[1])}&output=embed"></iframe>`:''}</div><div><h2>${p[0]}</h2><p>${p[1]}${p[2]}</p><a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q(p[1])}">Chỉ đường đến ${p[0].toLowerCase()}</a></div></article>`).join('')}</section>`}

/* ---------- chuyển trang ---------- */
const bar=$('.bar'),bg_=$('#burger'),menu=o=>{bar.classList.toggle('open',o);bg_.setAttribute('aria-expanded',o);bg_.setAttribute('aria-label',o?'Đóng menu':'Mở menu')};bg_.onclick=()=>menu(!bar.classList.contains('open'));
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
let dau=true,truoc='';function di(){const h=decodeURIComponent(location.hash.slice(1))||'trang-chu';let m,f,ten='',cha=h;
  if(m=h.match(/^da-(\d+)$/)){f=()=>motMau(m[1]);ten=da(m[1])?.ten;cha='mau-da'}
  else if(m=h.match(/^mau-da(?:-(\w+))?$/)){f=()=>mauDa(m[1]?T_[m[1]]:/^da-/.test(truoc)?undefined:'');ten='Mẫu đá';cha='mau-da'}
  else if(m=h.match(new RegExp(`^nha-that(?:-(${Object.keys(HM).join('|')}))?(?:-(\\w+))?$`))){f=()=>nhaThat(m[1]||'',T_[m[2]]);ten='Đá trong nhà thật';cha='nha-that'}
  else[f,ten]={'cam-nang':[camNang,'Tính đá'],'bang-chon':[bangChon,'Bảng chọn'],'ve-chung-toi':[veChungToi,'Về chúng tôi'],'lien-he':[lienHe,'Liên hệ']}[h]||[trangChu,''];
  const lam=()=>{truoc=h;if(dlg.open)dlg.close();menu(false);f();document.title=(ten?ten+' – ':'')+'Chương Tiến Granite';$$('.bar nav a').forEach(a=>a.hash==='#'+cha?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'});if(!dau)main.focus({preventScroll:true});dau=false};
  document.startViewTransition&&!still&&!dau?document.startViewTransition(lam):lam()}
addEventListener('hashchange',di);addEventListener('resize',()=>{if(location.hash==='#cam-nang'){const e=$('#hao');e&&e.dispatchEvent(new Event('input'))}});dem();di();
})();
