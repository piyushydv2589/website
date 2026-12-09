(function(){
  var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
  // Page router (#home, #work, #about, #explore, #insight, #contact)
  var VIEWS=['home','work','about','explore','insight','contact'],T={home:'DESIGNNAV – Medical & Pharma Animation Studio',work:'Our Work – DESIGNNAV',about:'About – DESIGNNAV',explore:'Explore – DESIGNNAV',insight:'Insight – DESIGNNAV',contact:'Contact Us – DESIGNNAV'};
  function route(){var n=location.hash.slice(1);if(VIEWS.indexOf(n)<0)n='home';
    $$('.view').forEach(function(v){v.classList.toggle('on',v.id==='v-'+n)});
    $$('#nav a').forEach(function(a){if(a.getAttribute('href')==='#'+n)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    $('#nav').classList.remove('open');$('#mb').setAttribute('aria-expanded','false');
    document.title=T[n];scrollTo(0,0)}
  addEventListener('hashchange',route);route();
  // Contact form validation
  var cf=$('#cf');cf.onsubmit=function(e){e.preventDefault();var ok=true;
    [['name',function(v){return v.trim().length>1},'Please enter your name'],['email',function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)},'Please enter a valid email'],['phone',function(v){return v===''||/^[+\d][\d\s-]{6,}$/.test(v.trim())},'Please enter a valid phone number'],['message',function(v){return v.trim().length>4},'Please enter your message']].forEach(function(r){var f=cf.elements[r[0]],g=r[1](f.value);$('#e-'+r[0]).textContent=g?'':r[2];f.setAttribute('aria-invalid',!g);if(!g)ok=false});
    if(ok){$('#ok').textContent='Thank you! Opening your email app…';var q=cf.elements;location.href='mailto:hi@designnav.com?subject='+encodeURIComponent('Website enquiry from '+q.name.value)+'&body='+encodeURIComponent(q.message.value+'\n\n'+q.name.value+'\n'+q.email.value+'\n'+q.phone.value)}};
  // Navbar shrink + mobile menu
  addEventListener('scroll',function(){$('#hdr').classList.toggle('small',scrollY>40)},{passive:true});
  $('#mb').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
  $$('#nav a').forEach(function(a){a.onclick=function(){$('#nav').classList.remove('open');$('#mb').setAttribute('aria-expanded','false')}});
  // Scroll reveal
  document.documentElement.classList.add('js-motion');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    $$('.rv').forEach(function(el){io.observe(el)});
  }else{$$('.rv').forEach(function(el){el.classList.add('in')})}
  // Draggable carousel + arrows
  var r=$('#rail'),d=false,sx=0,sl=0;
  r.onpointerdown=function(e){if(e.pointerType!=='mouse')return;d=true;sx=e.clientX;sl=r.scrollLeft;r.style.cursor='grabbing'};
  addEventListener('pointerup',function(){d=false;r.style.cursor='grab'});
  r.onpointercancel=function(){d=false;r.style.cursor='grab'};
  r.onpointermove=function(e){if(d)r.scrollLeft=sl-(e.clientX-sx)};
  function carouselScroll(left){var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;r.scrollBy({left:left,behavior:reduced?'auto':'smooth'})}
  $('#prev').onclick=function(){carouselScroll(-304)};
  $('#next').onclick=function(){carouselScroll(304)};
  // Portfolio filters
  $$('.filters button').forEach(function(b){b.onclick=function(){
    $$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $$('.work').forEach(function(w){w.hidden=b.dataset.f!=='all'&&w.dataset.c!==b.dataset.f});
  }});
  // Why DESIGNNAV: accordion drives the illustration
  $$('details[data-i]').forEach(function(d){d.addEventListener('toggle',function(){if(d.open){$$('.wi').forEach(function(im,j){im.classList.toggle('on',j==d.dataset.i)})}})});
  // Draggable strips
  $$('.expert').forEach(function(s){var dn=false,x0=0,l0=0;s.onpointerdown=function(e){if(e.pointerType!=='mouse')return;dn=true;x0=e.clientX;l0=s.scrollLeft};addEventListener('pointerup',function(){dn=false});s.onpointercancel=function(){dn=false};s.onpointermove=function(e){if(dn)s.scrollLeft=l0-(e.clientX-x0)}});
  // Blog articles (Read More)
  $$('.rm').forEach(function(b){b.onclick=function(){var d=document.getElementById(b.dataset.p);d.querySelector('.ah img').src=b.closest('.post').querySelector('img').src;d.showModal();d.scrollTop=0}});
  $$('dialog.article').forEach(function(d){d.querySelector('.x').onclick=function(){d.close()};d.addEventListener('click',function(e){if(e.target===d)d.close()})});
  // Lightbox
  var dlg=$('#dlg');
  $$('.work').forEach(function(w){w.onclick=function(){$('#dt').textContent=w.querySelector('h3').textContent;$('#dp').textContent=w.querySelector('p').textContent;dlg.showModal()}});
  $('#dc').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
