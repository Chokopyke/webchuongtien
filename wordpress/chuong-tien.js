/* =========================================================
   CHƯƠNG TIẾN GRANITE — Demo 2 (JS tách riêng cho WordPress/Flatsome)
   Cách nạp: Flatsome > Theme Options > Custom JS (nếu có), HOẶC
             plugin "Simple Custom CSS/JS" (chọn chạy ở Footer), HOẶC
             thêm bằng wp_enqueue_script trong functions.php (khuyến khích nhất).
   Toàn bộ code chỉ chạy bên trong #ctg, có kiểm tra tồn tại phần tử
   trước khi gắn sự kiện — an toàn nếu bạn bớt/xoá vài section.
========================================================= */
document.addEventListener('DOMContentLoaded', function(){
"use strict";

var root = document.getElementById('ctg');
if(!root) return; // không tìm thấy khối demo trên trang này -> bỏ qua

var $  = function(sel, ctx){ return (ctx||root).querySelector(sel); };
var $$ = function(sel, ctx){ return Array.prototype.slice.call((ctx||root).querySelectorAll(sel)); };

/* ===== Preloader: đếm % rồi mở rèm ===== */
(function(){
  var loader = $('#loader'), pctEl = $('#pct');
  if(!loader || !pctEl) return;
  var n = 0;
  var iv = setInterval(function(){
    n = Math.min(n + Math.ceil(Math.random()*16), 100);
    pctEl.textContent = n;
    if(n >= 100){
      clearInterval(iv);
      setTimeout(function(){
        loader.classList.add('done');
        root.classList.add('ready');
        setTimeout(function(){ loader.remove(); }, 1400);
      }, 200);
    }
  }, 110);
  // an toàn: luôn mở màn sau tối đa 2.6s dù ảnh/font chưa load xong
  setTimeout(function(){
    if(document.body.contains(loader) && !loader.classList.contains('done')){
      loader.classList.add('done');
      root.classList.add('ready');
      setTimeout(function(){ loader.remove(); }, 1400);
    }
  }, 2600);
})();

/* ===== Header khi cuộn + thanh tiến độ + nút lên đầu trang ===== */
(function(){
  var hd = $('#hd'), prog = $('#progress'), top2 = $('#top2');
  if(!hd && !prog && !top2) return;
  window.addEventListener('scroll', function(){
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    if(hd) hd.classList.toggle('scrolled', y > 50);
    if(prog) prog.style.width = (h > 0 ? (y/h*100) : 0) + '%';
    if(top2) top2.classList.toggle('show', y > 700);
  }, {passive:true});
  if(top2) top2.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
})();

/* ===== Menu mobile ===== */
(function(){
  var mBtn = $('#mBtn'), mNav = $('#mNav');
  if(!mBtn || !mNav) return;
  mBtn.addEventListener('click', function(){
    mBtn.classList.toggle('open');
    mNav.classList.toggle('open');
    document.body.style.overflow = mNav.classList.contains('open') ? 'hidden' : '';
  });
  $$('a', mNav).forEach(function(a){
    a.addEventListener('click', function(){
      mBtn.classList.remove('open');
      mNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ===== Cuộn mượt tới các section khi bấm menu (thay cho html{scroll-behavior}) ===== */
(function(){
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(!id || id === '#') return;
      var target = document.getElementById(id.slice(1)) || root.querySelector(id);
      if(!target) return;
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
})();

/* ===== Nhân đôi dải chữ chạy trong hero ===== */
(function(){
  var ticker = $('#ticker');
  if(ticker) ticker.innerHTML += ticker.innerHTML;
})();

/* ===== Hiệu ứng hiện dần khi cuộn tới (scroll reveal) ===== */
(function(){
  var items = $$('.rv, .rv-clip');
  if(!items.length) return;
  if(!('IntersectionObserver' in window)){
    items.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.13, rootMargin:'0px 0px -5% 0px'});
  items.forEach(function(el){ io.observe(el); });
})();

/* ===== Bộ đếm số liệu ===== */
(function(){
  var items = $$('.cnt-up');
  if(!items.length || !('IntersectionObserver' in window)) return;
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      var el = e.target, target = +el.dataset.t, t0 = performance.now();
      (function step(now){
        var k = Math.min((now-t0)/1700, 1), ease = 1 - Math.pow(1-k, 4);
        el.textContent = Math.round(target*ease).toLocaleString('vi-VN');
        if(k < 1) requestAnimationFrame(step);
      })(t0);
      cio.unobserve(el);
    });
  }, {threshold:.6});
  items.forEach(function(el){ cio.observe(el); });
})();

/* ===== Nút "hút" theo chuột ===== */
(function(){
  if(!window.matchMedia || !matchMedia('(hover:hover)').matches) return;
  $$('.magnetic').forEach(function(el){
    el.addEventListener('mousemove', function(e){
      var r = el.getBoundingClientRect();
      el.style.transform = 'translate(' + ((e.clientX-r.left-r.width/2)*.22) + 'px,' + ((e.clientY-r.top-r.height/2)*.3) + 'px)';
    });
    el.addEventListener('mouseleave', function(){ el.style.transform = ''; });
  });
})();

/* ===== Accordion dịch vụ ===== */
(function(){
  var items = $$('.acc-item');
  if(!items.length) return;
  items.forEach(function(item){
    var btn = $('.acc-btn', item), body = $('.acc-body', item);
    if(!btn || !body) return;
    if(item.classList.contains('open')) body.style.maxHeight = body.scrollHeight + 'px';
    btn.addEventListener('click', function(){
      var isOpen = item.classList.contains('open');
      items.forEach(function(o){
        if(o.classList.contains('open')){
          o.classList.remove('open');
          var b = $('.acc-body', o);
          if(b) b.style.maxHeight = 0;
        }
      });
      if(!isOpen){
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
})();

/* ===== Kéo tay để lướt bộ sưu tập đá ===== */
(function(){
  var rail = $('#rail'), railBar = $('#railBar');
  if(!rail) return;
  var down = false, startX = 0, startL = 0;
  rail.addEventListener('pointerdown', function(e){
    down = true; startX = e.clientX; startL = rail.scrollLeft; rail.classList.add('grabbing');
  });
  window.addEventListener('pointermove', function(e){
    if(down) rail.scrollLeft = startL - (e.clientX - startX);
  });
  window.addEventListener('pointerup', function(){
    down = false; rail.classList.remove('grabbing');
  });
  function updBar(){
    if(!railBar) return;
    var max = rail.scrollWidth - rail.clientWidth;
    var p = max > 0 ? rail.scrollLeft/max : 0;
    railBar.style.width = (20 + p*80) + '%';
  }
  rail.addEventListener('scroll', updBar, {passive:true});
  updBar();
})();

/* ===== Thanh trượt so sánh đá thô / đá bóng ===== */
(function(){
  var cmp = $('#cmp');
  if(!cmp) return;
  function setCut(clientX){
    var r = cmp.getBoundingClientRect();
    var x = Math.min(Math.max(clientX - r.left, 0), r.width);
    cmp.style.setProperty('--cut', (x/r.width*100) + '%');
  }
  var cmpDown = false;
  cmp.addEventListener('pointerdown', function(e){ cmpDown = true; setCut(e.clientX); });
  window.addEventListener('pointermove', function(e){ if(cmpDown) setCut(e.clientX); });
  window.addEventListener('pointerup', function(){ cmpDown = false; });
})();

/* ===== Câu trích dẫn sáng dần từng chữ theo cuộn trang ===== */
(function(){
  var q = $('#quoteWords');
  if(!q) return;
  q.innerHTML = q.textContent.trim().split(/\s+/).map(function(w){
    return '<span class="word">' + w + '</span>';
  }).join(' ');
  var words = $$('.word', q);
  function litWords(){
    var r = q.getBoundingClientRect();
    var p = Math.min(Math.max((window.innerHeight*.82 - r.top) / (r.height + window.innerHeight*.4), 0), 1);
    var upto = Math.floor(p * words.length);
    words.forEach(function(w, i){ w.classList.toggle('lit', i <= upto); });
  }
  window.addEventListener('scroll', litWords, {passive:true});
  litWords();
})();

/* ===== Form liên hệ (demo) =====
   Lưu ý: đây chỉ là hiệu ứng giao diện khi bấm gửi.
   Khi lên WordPress thật, hãy thay <form id="qform"> trong file HTML
   bằng shortcode Contact Form 7 / WPForms để nhận email thật,
   rồi xoá khối bên dưới. */
(function(){
  var form = $('#qform');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var span = $('button[type="submit"] span', form);
    if(!span) return;
    var old = span.textContent;
    span.textContent = '✓ Đã gửi — chúng tôi sẽ gọi lại ngay!';
    form.reset();
    setTimeout(function(){ span.textContent = old; }, 3500);
  });
})();

});
