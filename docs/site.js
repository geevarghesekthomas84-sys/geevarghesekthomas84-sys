(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* intro: first visit in a session only */
  var pre=document.getElementById('preloader'),seen=false;
  try{seen=sessionStorage.getItem('introSeen')==='1'}catch(e){}
  function ready(){
    document.body.classList.add('ready');if(pre)pre.classList.add('done');document.documentElement.classList.remove('intro');
    try{sessionStorage.setItem('introSeen','1')}catch(e){}
  }
  if(!pre||seen||calm){if(pre)pre.classList.add('done');requestAnimationFrame(ready)}
  else intro();
  /* the logo changes material on every cut, then the camera flies through it */
  function intro(){
    var cuts=[].slice.call(pre.querySelectorAll('.ic')),hole=pre.querySelector('.in-hole path'),t0=performance.now(),over=false;
    var end=function(){over=true;ready()};
    pre.querySelector('.pre-skip').addEventListener('click',end);
    var load=[].slice.call(pre.querySelectorAll('img')).map(function(m){m.src=m.dataset.src;return m.decode?m.decode().then(function(){m.ok=true},function(){}):Promise.resolve()});
    setTimeout(function(){if(!over)end()},8000);
    var late=new Promise(function(r){setTimeout(r,2200)});
    Promise.race([Promise.all(load),late]).then(function(){
      cuts=cuts.filter(function(c,i){var m=c.querySelector('img');return !m||m.ok||!i});
      setTimeout(function(){
        if(over)return;var i=0;if(cuts[0].querySelector('img').ok)cuts[0].classList.add('inked');
        var next=function(){if(over)return;cuts[i].classList.remove('on');i++;if(i<cuts.length){cuts[i].classList.add('on');setTimeout(next,300)}else fly()};
        setTimeout(next,360);
      },Math.max(0,480-(performance.now()-t0)));
    });
    function fly(){
      var W=innerWidth,H=innerHeight,k=Math.min(W*.8,H*.92)/83.2,s=performance.now(),HOLD=240,DUR=720;
      /* zoom centre: the upright of the front G, so the opening swallows the screen */
      var fx=-7,fy=6;
      var put=function(z,p){var q=k*z,cx=W/2+fx*k*(1-p),cy=H/2+fy*k*(1-p);hole.setAttribute('transform','translate('+(cx-fx*q)+' '+(cy-fy*q)+') scale('+q+')')};
      put(1,0);pre.classList.add('hole');
      var go=function(now){if(over)return;var u=Math.min(1,Math.max(0,(now-s-HOLD)/DUR)),e=u*u*u;
        put(Math.pow(260,e),e);
        if(u>.5)document.body.classList.add('ready');
        if(u<1)requestAnimationFrame(go);else end()};
      requestAnimationFrame(go);
    }
  }

  /* cable: points are fractions of the section, drawn in real pixels */
  var wide=[[.235,.30],[.30,.50],[.24,.68],[.285,.81],[.33,.75],[.295,.67],[.265,.78],[.40,.91],[.60,.80],[.70,.60],[.71,.36],[.80,.30],[.86,.46],[.84,.62]],
      tall=[[.24,.20],[.12,.32],[.20,.36],[.50,.33],[.86,.30],[.93,.42],[.91,.70],[.62,.725],[.32,.72],[.16,.80]],
      cw=[[-.03,.22],[.10,.20],[.17,.42],[.09,.62],[.05,.44],[.17,.32],[.27,.60],[.40,.90],[.62,.90],[.80,.80],[.86,.52],[.94,.30],[1.03,.34]],
      ct=[[-.05,.10],[.4,.07],[.86,.12],[.93,.3],[.93,.62],[.8,.9],[.4,.94],[-.05,.9]];
  function path(p,w,h){
    p=p.map(function(q){return[q[0]*w,q[1]*h]});
    var d='M'+p[0].join(' ');
    for(var i=0;i<p.length-1;i++){
      var a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(p.length-1,i+2)];
      d+='C'+[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(function(n){return n.toFixed(1)}).join(' ');
    }
    return d;
  }
  var cables=[].slice.call(document.querySelectorAll('.cable'));
  function lay(){
    cables.forEach(function(s,i){
      var r=s.parentNode.getBoundingClientRect(),t=r.width<760;
      s.setAttribute('viewBox','0 0 '+r.width+' '+r.height);
      var d=path(i?(t?ct:cw):(t?tall:wide),r.width,r.height);
      [].forEach.call(s.children,function(p){p.setAttribute('d',d)});
      var L=s.children[1].getTotalLength();s.style.setProperty('--len',Math.ceil(L));
    });
  }
  lay();addEventListener('resize',lay);if(document.fonts)document.fonts.ready.then(lay);
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
    document.querySelectorAll('.hi,.cg,.wall,.sheet,.zine,.contact').forEach(function(el){el.classList.add('wait');io.observe(el)});
  }

  /* gadgets drift a little with the pointer */
  var hero=document.querySelector('.hero');
  if(hero&&!calm&&matchMedia('(hover:hover)').matches){
    var tx=0,ty=0,x=0,y=0,on=false;
    var step=function(){x+=(tx-x)*.08;y+=(ty-y)*.08;hero.style.setProperty('--mx',x.toFixed(4));hero.style.setProperty('--my',y.toFixed(4));
      if(Math.abs(tx-x)+Math.abs(ty-y)>.001)requestAnimationFrame(step);else on=false};
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;if(!on){on=true;requestAnimationFrame(step)}});
  }

  /* project books: pull one to the front, the rest fan out behind it */
  var w=document.querySelector('.work2');
  if(w){
    var bk=[].slice.call(w.querySelectorAll('.bk')),pj=[].slice.call(w.querySelectorAll('.pj')),ix=[].slice.call(w.querySelectorAll('.idx button')),N=bk.length,cur=0,ask=0;
    var img=function(i){var m=bk[(i+N)%N].firstElementChild;if(m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src')}return m};
    var pick=function(i){
      i=(i+N)%N;var my=++ask;for(var k=0;k<6;k++)img(i+k);img(i-1);
      var ready=img(i).decode?img(i).decode().catch(function(){}):Promise.resolve();
      Promise.race([ready,new Promise(function(r){setTimeout(r,500)})]).then(function(){
        if(my!==ask)return;cur=i;
        bk.forEach(function(b,n){var s=(n-i+N)%N;b.dataset.s=s<5?s:'off'});
        pj.forEach(function(p,n){p.classList.toggle('on',n===i)});
        ix.forEach(function(b,n){if(n===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
      });
    };
    w.classList.add('live');
    /* auto: next book every 2.8s, on hold while off screen, hovered or focused */
    var au=w.querySelector('.au'),live=w.querySelector('.infos'),stage=w.querySelector('.stage'),run=false,seen=false,hold=false,t=0,T=2800;
    var auto=function(v){run=v;t=0;au.setAttribute('aria-pressed',v);au.style.setProperty('--p',0);live.setAttribute('aria-live',v?'off':'polite')};
    au.addEventListener('click',function(){auto(!run)});
    stage.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hold=true});
    stage.addEventListener('pointerleave',function(){hold=false});
    setInterval(function(){
      if(!run||!seen||hold||document.hidden||stage.contains(document.activeElement))return;
      t+=100;if(t>=T){t=0;pick(cur+1)}au.style.setProperty('--p',t/T);
    },100);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting},{threshold:.3}).observe(w.querySelector('.books'));else seen=true;
    auto(!calm);
    bk.forEach(function(b,n){b.addEventListener('click',function(e){if(n!==cur){e.preventDefault();auto(false);pick(n)}})});
    ix.forEach(function(b,n){b.addEventListener('click',function(){auto(false);pick(n);if(w.clientWidth<=1100)w.querySelector('.infos').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})})});
    w.querySelector('.pv').addEventListener('click',function(){auto(false);pick(cur-1)});
    w.querySelector('.nx').addEventListener('click',function(){auto(false);pick(cur+1)});
    var sx=null,pile=w.querySelector('.books');
    pile.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    pile.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>45){auto(false);pick(cur+(d<0?1:-1))}});
    if('IntersectionObserver' in window&&!calm){
      w.classList.add('pre');
      new IntersectionObserver(function(es,o){if(es.some(function(e){return e.isIntersecting})){o.disconnect();w.classList.remove('pre');img(5);img(-1)}},{threshold:.2}).observe(pile);
    }
  }
})();
