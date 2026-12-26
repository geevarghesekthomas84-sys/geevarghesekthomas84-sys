(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=[].slice.call(document.querySelectorAll('.b'));
  var desk=$('#desk'),b3=$('.b3'),q=$('#q'),lv=$('#lv'),n=$('#n'),room=desk.parentNode,first=room.firstElementChild;
  var small=matchMedia('(max-width:1100px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cur=null,fly=null,fly2=null;
  var REST='rotateY(27deg) rotateX(2deg)';

  function fill(b){
    b3.style.cssText=b.style.cssText;
    var k=(b.className.match(/k-./)||[''])[0],sp=$('.sp',b).cloneNode(true),s=document.createElement('div');
    s.className='sp';s.innerHTML=sp.innerHTML;
    $('.fs').className='f fs '+k;$('.fs').replaceChildren(s);
    var c=$('.fc');c.className='f fc '+k;c.replaceChildren($('template',b).content.cloneNode(true));
    var im=$('img',c),name=$('b',sp).textContent,words=name.split(' '),wide=/k-[de]/.test(k)?1.5:/k-f/.test(k)?1.2:1;
    if(im)im.src=im.dataset.src;
    /* title: as large as the longest word and the space above the picture allow */
    var L=Math.max.apply(0,words.map(function(w){return w.length}));
    c.style.setProperty('--cf',Math.min(im?.098:words.length>2?.115:.15,.63/(L*.5*wide),im&&words.length>1&&name.length*wide>13?.066:1).toFixed(3));
    $('.cat',desk).textContent=b.closest('.gr').querySelector('h2').firstChild.textContent.trim();
    $('.inf h2').textContent=name;
    $('.tx').replaceChildren.apply($('.tx'),[].map.call($('.x',b).children,function(x){return x.cloneNode(true)}));
  }
  function open(b,move){
    if(b===cur){if(small.matches)close();return}
    var from=$('.sp',b).getBoundingClientRect(),keep=small.matches?from.top:0;
    if(cur){cur.classList.remove('out');$('.sp',cur).removeAttribute('aria-current')}
    cur=b;fill(b);b.classList.add('out');$('.sp',b).setAttribute('aria-current','true');
    if(small.matches){
      b.appendChild(desk);
      if(move)scrollBy(0,$('.sp',b).getBoundingClientRect().top-keep);
    }else if(desk.parentNode!==room)room.insertBefore(desk,room.firstElementChild);
    if(fly)fly.cancel();
    if(!move||calm||!b3.animate)return;
    if(small.matches){fly=b3.animate([{transform:'translateX(-40%) rotateY(88deg)'},{transform:REST}],{duration:520,easing:'cubic-bezier(.2,.8,.25,1)'});return}
    var to=$('.bx').getBoundingClientRect(),H=to.height,W=H*.76,cx=to.left+$('.bx').offsetWidth*.1+W/2,cy=to.top+H/2,s=from.height/H;
    var at='translate('+(from.left+from.width/2-cx)+'px,'+(from.top+from.height/2-cy)+'px) ';
    /* the frame travels, the book only turns, so the perspective stays true */
    var bx=$('.bx'),T={duration:780,easing:'cubic-bezier(.45,.05,.2,1)'};bx.style.transformOrigin=(cx-to.left)+'px 50%';
    if(fly2)fly2.cancel();
    fly2=bx.animate([{transform:at+'scale('+s+')'},{transform:at+'translateY(-34px) scale('+s+')',offset:.2},{transform:'translate(0,0) scale(1)'}],T);
    fly=b3.animate([{transform:'rotateY(90deg) rotateX(0deg)'},{transform:'rotateY(90deg) rotateX(0deg)',offset:.3},{transform:REST}],T);
    $('.inf').animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:760});
  }
  function close(){if(!cur)return;cur.classList.remove('out');$('.sp',cur).removeAttribute('aria-current');cur=null;room.insertBefore(desk,room.firstElementChild)}
  function save(){try{history.replaceState(null,'',cur?'#'+cur.id:location.pathname)}catch(e){}}

  all.forEach(function(b){
    b._t=[$('.sp b',b).textContent,b.closest('.gr').querySelector('h2').firstChild.textContent,$('.d',b).textContent,$('.m',b).textContent].join(' ').toLowerCase();
    $('.sp',b).addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();open(b,true);save();
    });
  });
  function find(){
    var w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),on=w.length||lv.checked,c=0;
    all.forEach(function(b){
      var ok=(!lv.checked||b.hasAttribute('data-live'))&&w.every(function(x){return b._t.indexOf(x)>-1});
      if(ok)c++;b.classList.toggle('off',!ok);b.classList.toggle('hit',!!on&&ok);
    });
    document.querySelectorAll('.gr').forEach(function(g){var h=g.querySelector('h2 span');h.dataset.t=h.dataset.t||h.textContent;h.textContent=on?g.querySelectorAll('.hit').length:h.dataset.t});
    n.textContent=!on?'':c?c+(c===1?' book':' books')+' found':'No book matches. Try a shorter word.';
  }
  q.addEventListener('input',find);lv.addEventListener('change',find);
  q.addEventListener('keydown',function(e){
    if(e.key!=='Enter')return;var b=all.filter(function(x){return x.classList.contains('hit')})[0];
    if(b){e.preventDefault();if(b!==cur)open(b,true);save();if(small.matches)$('.sp',b).scrollIntoView({block:'center'})}
  });
  function start(){
    var b=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(b&&b._t){if(b!==cur)open(b,false);if(small.matches)$('.sp',b).scrollIntoView({block:'center'});else $('#find').scrollIntoView()}
    else if(!small.matches&&!cur)open(document.getElementById('redpilot'),false);
  }
  addEventListener('hashchange',start);
  /* the browser jumps to the shelf by itself once the page has loaded: bring the open book back into view */
  addEventListener('load',function(){if(cur&&location.hash==='#'+cur.id&&!small.matches)setTimeout(function(){$('#find').scrollIntoView()},60)});
  small.addEventListener('change',function(){var b=cur;close();if(b)open(b,false);else start()});
  find();start();
})();
