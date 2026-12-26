(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=[].slice.call(document.querySelectorAll('.c'));
  var strip=$('#desk'),book=$('.open'),q=$('#q'),lv=$('#lv'),n=$('#n'),cur=null;
  var wide=matchMedia('(min-width:1400px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var li=document.createElement('li');li.className='dk';
  var link=function(c){return c.firstElementChild},group=function(c){return $('h3 span',c.closest('.grp')).textContent};

  /* the open book goes under the row its cover stands in */
  function place(){
    li.remove();
    if(wide.matches){cur.closest('.pair').after(strip);return}
    var last=cur,top=cur.offsetTop,s=cur;
    while(s=s.nextElementSibling)if(!s.classList.contains('off')){if(s.offsetTop!==top)break;last=s}
    li.append(strip);last.after(li);
  }
  function shut(){
    if(!cur)return;
    cur.classList.remove('out');link(cur).setAttribute('aria-expanded','false');cur=null;strip.hidden=true;li.remove();document.body.append(strip);
  }
  function open(c,move){
    var y=link(c).parentNode.getBoundingClientRect().top;shut();cur=c;
    c.classList.add('out');link(c).setAttribute('aria-expanded','true');
    $('.pl img').src=$('img',c).getAttribute('src');$('.cat span').textContent=group(c);
    $('.open h3').innerHTML=$('b',c).innerHTML;$('.tx').replaceChildren($('template',c).content.cloneNode(true));
    strip.hidden=false;place();
    if(!move)return;
    /* a book closing further up must not move the page under the pointer */
    scrollBy({top:c.getBoundingClientRect().top-y,behavior:'instant'});
    var r=strip.getBoundingClientRect(),d=Math.min(r.bottom-innerHeight,r.top-84);
    if(d>0)scrollBy({top:d,behavior:calm?'instant':'smooth'});
    if(calm||!book.animate)return;
    var E='cubic-bezier(.2,.8,.2,1)',flat=innerWidth<761;
    book.animate([{transform:'translateY(60px) rotate('+(flat?0:-9)+'deg) scale(.86)',opacity:0},{opacity:1,offset:.35},{}],{duration:650,easing:E});
    $('.pl').animate([{transform:flat?'rotateX(-80deg)':'rotateY(100deg)'},{transform:'none'}],{duration:760,delay:120,easing:E,fill:'backwards'});
  }
  function save(){try{history.replaceState(null,'',cur?'#'+cur.id:location.pathname)}catch(e){}}

  all.forEach(function(c){
    var a=link(c);a.setAttribute('role','button');a.setAttribute('aria-expanded','false');
    c._t=[$('b',c).textContent,group(c),$('template',c).content.textContent].join(' ').toLowerCase();
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();if(c===cur)shut();else open(c,true);save();
    });
    a.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();a.click()}});
  });
  function back(){if(!cur)return;var a=link(cur);shut();save();a.focus({preventScroll:true});var t=a.getBoundingClientRect().top;if(t<90||t>innerHeight-160)a.scrollIntoView({block:'center'})}
  $('.cl').addEventListener('click',back);
  addEventListener('keydown',function(e){if(e.key==='Escape'&&e.target!==q)back()});
  function find(){
    var w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),on=w.length||lv.checked,k=0;
    shut();
    all.forEach(function(c){var ok=(!lv.checked||c.hasAttribute('data-live'))&&w.every(function(x){return c._t.indexOf(x)>-1});if(ok)k++;c.classList.toggle('off',!ok)});
    document.querySelectorAll('.grp').forEach(function(g){$('h3 i',g).textContent=g.querySelectorAll('.c:not(.off)').length});
    n.textContent=!on?'':k?k+(k===1?' book':' books')+' found':'No book matches. Try a shorter word.';
  }
  q.addEventListener('input',find);lv.addEventListener('change',find);
  q.addEventListener('keydown',function(e){
    if(e.key!=='Enter')return;var c=q.value.trim()&&all.filter(function(x){return !x.classList.contains('off')})[0];
    if(c){e.preventDefault();if(c!==cur)open(c,true);save()}
  });
  function show(){cur.scrollIntoView({block:'start',behavior:'instant'})}
  function start(){
    var c=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(c&&c._t&&c!==cur){open(c,false);show()}
  }
  addEventListener('hashchange',start);
  /* the browser scrolls to the address by itself once the page has loaded: do it again with the book open */
  addEventListener('load',function(){if(cur&&location.hash==='#'+cur.id)setTimeout(show,60)});
  var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){if(cur)place()},120)});
  start();
})();
