(function(){
  var WA = "918010657456"; // WhatsApp number (country code + number, no +)
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function(){
    var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  });
  menu.addEventListener('click', function(e){ if(e.target.tagName==='A'){ menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);} });

  document.getElementById('yr').textContent = new Date().getFullYear();

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.12}) : null;
  document.querySelectorAll('.reveal').forEach(function(el){ io ? io.observe(el) : el.classList.add('in'); });

  var form = document.getElementById('enq'), err = document.getElementById('err');
  document.querySelectorAll('[data-size]').forEach(function(a){
    a.addEventListener('click', function(){ form.size.value = a.dataset.size; });
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var n = form.name.value.trim(), p = form.phone.value.trim();
    if(!n || p.replace(/\D/g,'').length < 8){ err.textContent = 'Please enter your name and a valid phone number.'; return; }
    err.textContent = '';
    var t = 'Hello Just Pure, I would like to enquire.\n\nName: '+n+'\nPhone: '+p+'\nSize: '+form.size.value+
            (form.msg.value.trim() ? '\nRequirement: '+form.msg.value.trim() : '');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t), '_blank', 'noopener');
  });
})();
