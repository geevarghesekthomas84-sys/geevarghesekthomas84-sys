/* certs: the tickets get checked by a scanner, the posters come alive. Styles in certs.css under .live */
(function(){
  var sec=document.querySelector('.certs2');
  if(!sec||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var all=function(s,r){return [].slice.call((r||sec).querySelectorAll(s))},M={"gg":{"b":[188,122,699,634],"w":317,"h":317,"c":8,"n":31},"lk":{"b":[237,307,630,853],"w":267,"h":371,"c":5,"n":15},"off":{"b":[160,86,730,312],"w":456,"h":181,"c":1,"n":1},"lit":{"b":[7,6,813,916],"w":806,"h":910,"c":1,"n":1}};
  sec.classList.add('live');

  /* ---- tickets */
  var tk=all('.tk').map(function(el){
    var a=el.querySelector('.t2x'),id=el.querySelector('.t5x');a.innerHTML='<i>&gt;</i><i>&gt;</i><i>&gt;</i>';
    return{el:el,id:id,txt:id.textContent,on:0,ok:0};
  }),AB='0123456789ABCDEFXYZ#%*';
  function decode(t){
    if(t.dec)return;var n=0,L=t.txt.length;
    t.dec=setInterval(function(){
      n++;var k=Math.floor(n/16*L),s='';if(n>=16){clearInterval(t.dec);t.dec=0;t.id.textContent=t.txt;return}
      for(var i=0;i<L;i++)s+=i<k||t.txt[i]===' '?t.txt[i]:AB[Math.floor(Math.random()*AB.length)];t.id.textContent=s;
    },45);
  }
  function scan(t){if(t.busy)return;t.busy=1;t.el.classList.add('scan');decode(t);setTimeout(function(){t.el.classList.remove('scan');t.busy=0},1700)}
  var arrive=new IntersectionObserver(function(l){l.forEach(function(e){
    if(!e.isIntersecting)return;arrive.unobserve(e.target);
    tk.filter(function(t){return e.target.contains(t.el)}).forEach(function(t,i){setTimeout(function(){t.el.classList.add('go')},350+i*110);setTimeout(function(){t.ok=1;scan(t)},1150+i*260)});
  })},{threshold:.15});
  all('.cg').forEach(function(g){arrive.observe(g)});
  var seen=new IntersectionObserver(function(l){l.forEach(function(e){tk.forEach(function(t){if(t.box===e.target)t.on=e.intersectionRatio>.7})})},{threshold:[0,.7]});
  tk.forEach(function(t){t.box=t.el.querySelector('a');seen.observe(t.box);t.el.addEventListener('pointerenter',function(){if(t.ok)scan(t)})});
  /* the scanner walks down the tickets you can see */
  var at=-1;
  setInterval(function(){
    if(document.hidden||tk.some(function(t){return t.busy}))return;
    for(var i=1;i<=tk.length;i++){var t=tk[(at+i)%tk.length];if(t.on&&t.ok){at=(at+i)%tk.length;scan(t);break}}
  },1900);

  /* ---- the big print jumps now and then */
  var ct=sec.querySelector('.ct'),cton=0;
  if(ct&&ct.animate){
    new IntersectionObserver(function(e){cton=e[e.length-1].intersectionRatio>.35},{threshold:[0,.35]}).observe(ct);
    setInterval(function(){
      if(!cton||document.hidden||ct.getAnimations&&ct.getAnimations().some(function(a){return a.playState==='running'}))return;
      ct.animate([{transform:'none',clipPath:'inset(0)'},{transform:'translateX(-9px)',clipPath:'polygon(0 0,100% 0,100% 58%,0 58%,0 66%,100% 66%,100% 100%,0 100%)'},{transform:'translateX(7px)',clipPath:'polygon(0 0,100% 0,100% 80%,0 80%,0 88%,100% 88%,100% 100%,0 100%)'},{transform:'translateX(-3px) skewX(-2deg)',clipPath:'polygon(0 0,100% 0,100% 70%,0 70%,0 74%,100% 74%,100% 100%,0 100%)'},{transform:'none',clipPath:'inset(0)'}],{duration:420,easing:'steps(5)'});
    },5200);
  }

  /* ---- posters */
  var wall=sec.querySelector('.wall'),P=all('.wall a'),run=0,cv=[];
  if(!wall||P.length!==3)return;
  function put(a,cls,b,html){var e=document.createElement(cls==='cv'?'canvas':'div');e.className='fx '+cls;e.setAttribute('aria-hidden','true');if(b){e.style.left=b[0]/8.2+'%';e.style.top=b[1]/11.75+'%';e.style.width=(b[2]-b[0])/8.2+'%';e.style.height=(b[3]-b[1])/11.75+'%'}if(html)e.innerHTML=html;a.appendChild(e);return e}
  function pic(src,f){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(f.bind(null,i),f.bind(null,i))};i.src='art/'+src}
  function film(a,m,src,way){pic(src,function(i){var c=put(a,'cv',m.b);c.width=m.w;c.height=m.h;var o={x:c.getContext('2d'),i:i,m:m,way:way,t:way/2,f:-1};a.insertBefore(c,a.querySelector('.fx'));cv.push(o);beat()})}
  function card(a,m,src,cls){pic(src,function(){put(a,cls,m.b).style.backgroundImage='url(art/'+src+')'})}
  var near=new IntersectionObserver(function(l){
    if(!l.some(function(e){return e.isIntersecting}))return;near.disconnect();
    put(P[0],'dim',[109,102,778,922]);put(P[0],'holo sq',[645,789,747,891]);put(P[0],'beam',[336,1082,794,1149]);
    put(P[1],'holo',[675,802,777,904]);put(P[1],'beam',[473,1070,775,1121]);
    put(P[1],'line',null,'<svg viewBox="0 0 900 1290"><g transform="translate(22 22)"><path d="M40 60V420L110 490V760" pathLength="100"/><path d="M560 60H700L760 120V210" pathLength="100"/><path d="M816 40V300L720 396V520" pathLength="100"/></g></svg>');
    put(P[2],'beam',[524,1066,780,1127]);
    put(P[2],'line',null,'<svg viewBox="0 0 900 1290"><path d="M90 26H820L874 80V990L830 1036H70L26 990V300L60 266V56Z" pathLength="100"/></svg>');
    P.forEach(function(a){put(a,'sheen')});
    film(P[0],M.lk,'poster-btf-lock.webp',2.5);card(P[0],M.off,'poster-btf-off.webp','off');
    card(P[1],M.lit,'poster-crta-lit-2.webp','lit');film(P[2],M.gg,'poster-csf-gg.webp',2.7);
  },{rootMargin:'700px 0px'});near.observe(wall);
  new IntersectionObserver(function(l){run=l[l.length-1].isIntersecting;wall.classList.toggle('still',!run);if(run)beat()}).observe(wall);
  var going=0,last=0;
  function beat(){if(!going&&run&&cv.length){going=1;last=0;requestAnimationFrame(step)}}
  function step(now){
    if(!run){going=0;return}requestAnimationFrame(step);if(last&&now-last<55)return;var dt=last?Math.min(.1,(now-last)/1000):0;last=now;
    cv.forEach(function(o){
      o.t+=dt;var m=o.m,u=o.t/o.way%2;if(u>1)u=2-u;var f=Math.round(u*(m.n-1));if(f===o.f)return;o.f=f;
      o.x.drawImage(o.i,f%m.c*m.w,Math.floor(f/m.c)*m.h,m.w,m.h,0,0,m.w,m.h);
    });
  }
})();
