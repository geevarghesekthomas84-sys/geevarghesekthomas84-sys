(function(){
  var $=function(s,r){return (r||document).querySelector(s)},A=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var wall=$('.wall'),fan=$('.fan'),q=$('#q'),lv=$('#lv'),note=$('#n'),all=A('.c'),tabs=A('.tabs button');
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,list=[],cur=null,tab=0;
  var link=function(c){return c.firstElementChild};
  var name=function(b){return b.firstChild.textContent};
  all.forEach(function(c){
    c._g=$('h3',c.closest('.grp')).textContent;
    c._t=[$('b',c).textContent,c._g,$('template',c).content.textContent].join(' ').toLowerCase();
  });

  /* where each cover lies. When they do not all fit, the row slides so that the front book is in the middle */
  function place(){
    var W=wall.clientWidth,H=innerHeight,small=W<761,n=list.length,i=list.indexOf(cur);
    var pad=parseFloat(getComputedStyle($('.top')).paddingLeft),R=W-2*pad;
    var w=Math.round(small?Math.min(W*.6,300):Math.max(250,Math.min(W*.225,(H-74-$('.top').offsetHeight-$('.inf').offsetHeight-34)/1.475)));
    var gap=w*.95,back=i>0,front=i<n-1,s=n<2?0:Math.min(w*1.1,(R-w-(front?gap:0))/Math.max(1,n-1-(front?1:0))),more=s<w*.41;
    if(more)s=w*(small?.5:.46);
    gap=Math.max(gap,s);
    var x=[],p=0;list.forEach(function(c,k){x[k]=p;p+=k===i?gap:s});
    var total=x[n-1]+w,off=total<=R+1?(W-total)/2:Math.max(W-pad-total,Math.min(pad,W/2-x[i]-w/2));
    wall.classList.toggle('more',more&&n>1);
    fan.style.setProperty('--fh',Math.round(w*1.475+34)+'px');
    fan.style.setProperty('--cw',w+'px');
    list.forEach(function(c,k){
      var on=k===i,vis=on||k===n-1?w:Math.min(w,s),t=Math.max(-3.4,Math.min(3.4,(off+x[k]+w/2-W/2)/(W/2)*3.6));
      c.style.setProperty('--vis',vis+'px');c.style.setProperty('--fs',Math.max(13,Math.min(w*.1,(Math.min(w,s||w)-w*.11)/5.3))+'px');
      c.style.zIndex=on?100:k+1;
      c.style.transform='translate('+(off+x[k]).toFixed(1)+'px,'+(on?14:(small?34:46)+t*t*w*.012).toFixed(1)+'px) rotate('+(on?0:(t*2.7).toFixed(2))+'deg)';
    });
  }
  function fill(c){
    $('.inf h3').textContent=$('b',c).textContent;
    var f=$('template',c).content.cloneNode(true),d=document.createElement('div');d.append($('.d',f),$('.m',f));$('.tx').replaceChildren(d,f);
  }
  /* room for the longest text, so that the books keep their size from one to the next */
  function fit(){
    var f=$('.inf'),h=0;f.style.minHeight='';wall.classList.add('more');
    all.forEach(function(c){fill(c);h=Math.max(h,f.offsetHeight)});
    f.style.minHeight=h+'px';if(cur){fill(cur);place()}
  }
  function pick(c){
    if(cur){cur.classList.remove('cur');link(cur).removeAttribute('aria-current')}
    cur=c;wall.classList.toggle('none',!c);if(!c)return;
    c.classList.add('cur');link(c).setAttribute('aria-current','true');
    fill(c);place();
  }
  function deal(l,c){
    all.forEach(function(x){x.classList.toggle('on',l.indexOf(x)>-1);x.classList.remove('cur')});
    list=l;pick(c||l[Math.min(1,l.length-1)]||null);
    if(!cur||calm)return;
    /* the covers come out of one pile */
    var i=l.indexOf(cur),to=cur.style.transform;
    l.forEach(function(x,k){if(x.animate)x.animate([{transform:to.replace('rotate(0deg)','rotate('+(k-i)*1.5+'deg)'),opacity:k===i?1:.2},{opacity:1,offset:.4},{transform:x.style.transform}],{duration:620,delay:Math.min(8,Math.abs(k-i))*28,easing:'cubic-bezier(.2,.85,.25,1)',fill:'backwards'})});
  }
  function show(k,c){
    tab=k;q.value='';lv.checked=false;note.textContent='';
    tabs.forEach(function(b,j){b.setAttribute('aria-pressed',j===k)});
    deal(all.filter(function(x){return x._g===name(tabs[k])}),c);
  }
  function save(){try{history.replaceState(null,'','#'+cur.id)}catch(e){}}
  function step(d,focus){if(list.length<2)return;pick(list[(list.indexOf(cur)+d+list.length)%list.length]);save();if(focus)link(cur).focus({preventScroll:true})}
  function find(){
    var w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if(!w.length&&!lv.checked)return show(tab);
    var l=all.filter(function(c){return (!lv.checked||c.hasAttribute('data-live'))&&w.every(function(x){return c._t.indexOf(x)>-1})}),k=l.length;
    tabs.forEach(function(b){b.setAttribute('aria-pressed','false')});
    /* a book whose name fits comes to the front */
    deal(l,l.filter(function(c){return w.length&&$('b',c).textContent.toLowerCase().indexOf(w.join(' '))>-1})[0]);
    note.textContent=k?k+' found':'No book matches. Try a shorter word.';
  }

  tabs.forEach(function(b,k){b.addEventListener('click',function(){show(k);save()})});
  q.addEventListener('input',find);lv.addEventListener('change',find);
  q.addEventListener('keydown',function(e){if(e.key==='Enter'&&cur&&q.value.trim()){e.preventDefault();link(cur).focus()}});
  A('.ar button').forEach(function(b,k){b.addEventListener('click',function(){step(k?1:-1)})});
  var x0=null,y0,moved=false;
  all.forEach(function(c){
    /* first click brings a book to the front, a click on the front book opens its page */
    link(c).addEventListener('click',function(e){
      if(moved){e.preventDefault();moved=false;return}
      if(c===cur||e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();pick(c);save();
    });
    link(c).addEventListener('focus',function(){if(c!==cur&&this.matches(':focus-visible')){pick(c);save()}});
    link(c).addEventListener('dragstart',function(e){e.preventDefault()});
  });
  fan.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;moved=false});
  addEventListener('pointerup',function(e){
    if(x0===null)return;var d=e.clientX-x0;x0=null;
    if(Math.abs(d)>40&&Math.abs(d)>Math.abs(e.clientY-y0)){moved=true;setTimeout(function(){moved=false},80);var i=list.indexOf(cur)+(d<0?1:-1);if(list[i]){pick(list[i]);save()}}
  });
  addEventListener('pointercancel',function(){x0=null});
  wall.addEventListener('keydown',function(e){
    var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||e.target===q||e.altKey||e.metaKey||e.ctrlKey)return;
    e.preventDefault();step(d,fan.contains(e.target));
  });

  function book(){var c=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));return c&&c._t?c:null}
  function go(){wall.scrollIntoView({block:'start',behavior:'instant'})}
  function start(){var c=book();if(c&&c!==cur){show(tabs.map(name).indexOf(c._g),c);go()}}
  addEventListener('hashchange',start);
  fit();show(0,$('#redpilot'));start();
  addEventListener('load',function(){
    fit();if(book())setTimeout(go,60);
    setTimeout(function(){all.forEach(function(c){$('img',c).loading='eager'})},1500);
  });
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,80)});

  /* the stack fans out with the mouse and while you scroll past it */
  var stack=$('.stack'),mouse=0;
  function spread(){stack.style.setProperty('--f',(mouse+Math.min(1.4,scrollY/innerHeight*2)).toFixed(3))}
  if(!calm){
    addEventListener('scroll',spread,{passive:true});
    if(matchMedia('(hover:hover)').matches)$('.intro').addEventListener('pointermove',function(e){mouse=e.clientX/innerWidth*2-.7;spread()});
  }

  /* the catalogue below lies shut and opens when you get to it: 24 pictures of the same 3D book */
  (function(){
    var bk=$('.bk'),N=24,pics=[],ready=false,seen=false,run=0,cv=document.createElement('canvas'),g=cv.getContext&&cv.getContext('2d');
    if(calm||!g||!window.IntersectionObserver||(navigator.connection&&navigator.connection.saveData))return;
    cv.width=1080;cv.height=843;cv.setAttribute('aria-hidden','true');bk.append(cv);bk.classList.add('wait');
    function draw(i){g.clearRect(0,0,1080,843);g.drawImage(pics[i],0,0)}
    function get(i){return new Promise(function(ok,no){var m=pics[i]=new Image();m.onload=function(){(m.decode?m.decode():Promise.resolve()).then(ok,ok)};m.onerror=no;m.src='/art/lib/open/'+(i<10?'0':'')+i+'.webp?v=2'})}
    function give(){run++;bk.classList.remove('wait')}
    function play(){
      if(!ready||!seen||!bk.classList.contains('wait'))return;
      var me=++run,t0=Math.max(performance.now(),2000);
      requestAnimationFrame(function f(now){
        if(me!==run)return;
        var t=Math.min(1,Math.max(0,(now-t0)/1500));draw(Math.round((.5-Math.cos(t*Math.PI)/2)*(N-1)));
        if(t<1)requestAnimationFrame(f);else give();
      });
    }
    new IntersectionObserver(function(e){
      e=e[e.length-1];seen=e.intersectionRatio>=.4;
      if(seen)play();
      else if(ready&&e.intersectionRatio<.08){run++;draw(0);bk.classList.add('wait')}
    },{threshold:[0,.08,.4]}).observe(bk);
    get(0).then(function(){if(!ready)draw(0)},give);
    function rest(){
      var l=[];for(var i=1;i<N;i++)l.push(get(i));
      Promise.all(l).then(function(){ready=true;play()},give);
    }
    if(document.readyState==='complete')rest();else addEventListener('load',rest);
    /* on a very slow line the open book is simply shown */
    setTimeout(function(){if(!ready)give()},9000);
  })();
})();
