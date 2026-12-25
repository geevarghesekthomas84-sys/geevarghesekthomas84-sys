(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* intro: first visit in a session only */
  var pre=document.getElementById('preloader'),seen=false;
  try{seen=sessionStorage.getItem('introSeen')==='1'}catch(e){}
  function ready(){
    if(document.body.classList.contains('ready'))return;
    document.body.classList.add('ready');if(pre)pre.classList.add('done');
    try{sessionStorage.setItem('introSeen','1')}catch(e){}
  }
  if(!pre||seen||calm){if(pre)pre.style.display='none';requestAnimationFrame(ready)}
  else{setTimeout(ready,1700);pre.querySelector('.pre-skip').addEventListener('click',ready)}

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
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});
    document.querySelectorAll('.about,.zine,.contact').forEach(function(el){el.classList.add('wait');io.observe(el)});
  }

  /* gadgets drift a little with the pointer */
  var hero=document.querySelector('.hero');
  if(hero&&!calm&&matchMedia('(hover:hover)').matches){
    var tx=0,ty=0,x=0,y=0,on=false;
    var step=function(){x+=(tx-x)*.08;y+=(ty-y)*.08;hero.style.setProperty('--mx',x.toFixed(4));hero.style.setProperty('--my',y.toFixed(4));
      if(Math.abs(tx-x)+Math.abs(ty-y)>.001)requestAnimationFrame(step);else on=false};
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;if(!on){on=true;requestAnimationFrame(step)}});
  }

  /* folder tabs */
  var f=document.querySelector('.folder');
  if(f){
    var tabs=[].slice.call(f.querySelectorAll('[role=tab]'));f.classList.add('js');
    var show=function(t,focus){
      tabs.forEach(function(b){var s=b===t;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!s});
      if(focus)t.focus();
    };
    tabs.forEach(function(b,i){
      b.addEventListener('click',function(){show(b)});
      b.addEventListener('keydown',function(e){
        var n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
        if(n!==undefined){e.preventDefault();show(tabs[(n+tabs.length)%tabs.length],true)}
      });
    });
    show(tabs[0]);
  }
})();
