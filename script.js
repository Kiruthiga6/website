(function(){
  function ph(w,b,c,x){return '<div class="p '+(c||'')+'" style="--w:'+w+'px;--b:'+b+';'+(x||'')+'"></div>'}
  var cats=[
   ['Smartphones',ph(34,'#2a2d33','c4')+ph(34,'#1b1d28','fr','--sc:#3b5bdb')],
   ['Tablets','<div class="tb"></div>'],
   ['Smartwatches','<div class="wt"></div>'],
   ['Accessories','<div class="ea"></div>'],
   ['Cases &amp; Covers',ph(40,'#a9857a','c4')],
   ['Chargers','<div class="ch"></div>']];
  document.getElementById('cats').innerHTML=cats.map(function(c){return '<div class="cat"><div class="im">'+c[1]+'</div>'+c[0]+'</div>'}).join('');
  var prods=[
   ['Apple iPhone 15 Pro','$999.00','126',ph(66,'#9a9489','')],
   ['Samsung Galaxy S24 Ultra','$1,199.00','98',ph(66,'#4a4c52','c4')],
   ['OnePlus 12R 5G','$549.00','75',ph(66,'#5aa0e6','c1')],
   ['Xiaomi 14 Understood','$899.00','60',ph(66,'#16171b','c1')],
   ['Google Pixel 8 Pro','$799.00','45',ph(66,'#6aa6e8','cb')]];
  prods[3][0]='Xiaomi 14 Ultra';
  document.getElementById('prods').innerHTML=prods.map(function(p){
   return '<div class="pr"><div class="im">'+p[3]+'</div><h3>'+p[0]+'</h3><small>From <b>'+p[1]+'</b></small><div class="rt"><div>★★★★☆ <span>('+p[2]+')</span></div><button class="cb2 add" aria-label="Add to cart"><svg class="i"><use href="#cart"/></svg></button></div></div>'}).join('');
  var n=0,cc=document.getElementById('cc');
  document.addEventListener('click',function(e){if(e.target.closest('.add')){n++;cc.textContent=n}});
  var nav=document.getElementById('nav');
  document.getElementById('bg').onclick=function(){nav.classList.toggle('on')};
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')nav.classList.remove('on')});
  document.getElementById('sb').onclick=function(){
    var v=document.getElementById('em').value.trim(),m=document.getElementById('sm');
    m.style.color=/^\S+@\S+\.\S+$/.test(v)?'#8fe3a8':'#ffb4a8';
    m.textContent=/^\S+@\S+\.\S+$/.test(v)?'Thank you! You are subscribed.':'Enter a valid email, like name@example.com.';
  };
})();

/* ===== 3D + ANIMATION ===== */
(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=[].slice.call(d.querySelectorAll('.sec .hd,.row,.deal,.wg div,.why h2,.nl,.fg>div'));
  els.forEach(function(e){e.classList.add('rv');if(e.parentNode.classList.contains('wg')){e.style.transitionDelay=([].indexOf.call(e.parentNode.children,e)*.1)+'s'}});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}
  var hd=d.querySelector('header');
  addEventListener('scroll',function(){hd.classList.toggle('sc',scrollY>10)},{passive:true});
  d.querySelectorAll('.cat,.pr').forEach(function(c){
    c.classList.add('tilt');
    c.addEventListener('pointermove',function(e){
      var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform='perspective(700px) rotateX('+(-y*16)+'deg) rotateY('+(x*18)+'deg) translateZ(10px)';
    });
    function rs(){c.style.transform=''}
    c.addEventListener('pointerleave',rs);c.addEventListener('pointerup',rs);c.addEventListener('pointercancel',rs);
  });
  var st=d.getElementById('stage'),ph=d.getElementById('ph3'),drag=false,sx=0,dY=0,my=0;
  if(st&&ph){
    st.addEventListener('pointerdown',function(e){drag=true;sx=e.clientX;try{st.setPointerCapture(e.pointerId)}catch(_){}});
    st.addEventListener('pointermove',function(e){
      var r=st.getBoundingClientRect();my=((e.clientY-r.top)/r.height-.5)*2;
      st.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);st.style.setProperty('--my',my);
      if(drag){dY+=(e.clientX-sx)*.7;sx=e.clientX}
    });
    function up(){if(!drag)return;drag=false;dY=((dY+180)%360+360)%360-180}
    st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
    st.addEventListener('pointerleave',function(){my=0;st.style.setProperty('--mx',0);st.style.setProperty('--my',0)});
    (function f(t){
      if(!drag)dY+=(0-dY)*.05;
      var y=(calm?0:Math.sin(t/1500)*22)+dY,fy=calm?0:Math.sin(t/900)*6;
      ph.style.transform='translateY('+fy+'px) rotateX('+(-my*8)+'deg) rotateY('+y+'deg)';
      ph.style.setProperty('--sh',(((y%360)+360)%360)/360*170-20+'%');
      requestAnimationFrame(f);
    })(0);
  }
  d.addEventListener('click',function(e){
    var b=e.target.closest('.add');if(!b||calm)return;
    var cb=d.querySelector('.ic button:nth-child(3)').getBoundingClientRect(),a=b.getBoundingClientRect();
    var dot=d.createElement('i');
    dot.style.cssText='position:fixed;z-index:99;width:14px;height:14px;border-radius:50%;background:#F47B20;pointer-events:none;left:'+(a.left+8)+'px;top:'+(a.top+8)+'px';
    d.body.appendChild(dot);
    dot.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(cb.left-a.left)+'px,'+(cb.top-a.top)+'px) scale(.4)',opacity:.4}],{duration:700,easing:'cubic-bezier(.5,-.3,.7,.4)'}).onfinish=function(){
      dot.remove();d.getElementById('cc').animate([{transform:'scale(1)'},{transform:'scale(1.8)'},{transform:'scale(1)'}],{duration:350});
    };
  });
})();
