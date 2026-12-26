(function(){
  var nav=document.querySelector('.nav');
  if(!nav)return;
  var links=[].slice.call(nav.querySelectorAll('nav a, .nav-links a')).filter(function(a){return !a.classList.contains('gh-link')});
  var gh=nav.querySelector('.pill, .gh-link');
  var ghHref=gh?gh.getAttribute('href'):'https://github.com/geevarghesekthomas84-sys';

  var btn=document.createElement('button');
  btn.className='menu-btn';btn.type='button';
  btn.setAttribute('aria-label','Open menu');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','mobile-menu');
  btn.innerHTML='<span></span><span></span>';
  var right=document.createElement('div');right.className='nav-r';
  var cta=document.createElement('a');cta.className='nav-cta';cta.setAttribute('aria-label',"Let's talk");
  /* one span per letter, so that they can roll over one by one */
  var word=document.createElement('span');word.className='ct-w';word.setAttribute('aria-hidden','true');
  "Let's talk".split('').forEach(function(c,i){var l=document.createElement('span');l.textContent=c;l.style.setProperty('--i',i);word.appendChild(l)});
  cta.appendChild(word);
  var contact=links.filter(function(l){return /contact/i.test(l.textContent)})[0];
  cta.href=contact?contact.getAttribute('href'):'/#contact';
  if(gh){gh.setAttribute('aria-label','GitHub');
    /* 16 squares that fill the button on hover, like the graph on a GitHub profile */
    var sq=document.createElement('span');sq.className='gh-g';sq.setAttribute('aria-hidden','true');
    [5,11,2,8,0,7,13,4,10,3,9,15,6,14,1,12].forEach(function(n){var q=document.createElement('span');q.style.setProperty('--i',n);sq.appendChild(q)});
    gh.appendChild(sq);
    gh.parentNode.removeChild(gh);}
  right.appendChild(cta);if(gh)right.appendChild(gh);right.appendChild(btn);
  nav.appendChild(right);

  var ov=document.createElement('div');
  ov.id='mobile-menu';ov.className='mm';ov.hidden=true;
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Menu');

  var top=document.createElement('div');top.className='mm-top';
  var brand=document.createElement('a');brand.className='mm-brand';brand.href='/';brand.innerHTML='<span class="mark"><svg viewBox="0 0 72 62" width="36" height="31" fill="none" stroke-width="8" aria-hidden="true"><g class="g1-m"><path class="g1" pathLength="1" stroke="#fff" d="M42 14 L42 8 L36 4 L14 4 L6 12 L6 36 L14 44 L36 44 L42 38 L42 26 L26 26"/></g><g class="g2"><path class="gc" transform="translate(22 12)" d="M13 0L37 0L46 9L46 39L37 48L13 48L2 39L2 9Z"/><path class="gr" pathLength="1" transform="translate(22 12)" stroke="#eb2820" d="M42 14 L42 8 L36 4 L14 4 L6 12 L6 36 L14 44 L36 44 L42 38 L42 26 L26 26"/></g></svg></span><span class="lock">Geevarghese<br>K Thomas</span>';
  var close=document.createElement('button');close.className='mm-close';close.type='button';close.setAttribute('aria-label','Close menu');close.innerHTML='<span></span><span></span>';
  top.appendChild(brand);top.appendChild(close);

  var list=document.createElement('nav');list.className='mm-links';list.setAttribute('aria-label','Mobile');
  links.forEach(function(a,i){
    var l=document.createElement('a');
    l.href=a.getAttribute('href');
    l.style.setProperty('--i',i);
    if(a.classList.contains('active'))l.className='active';
    var n=document.createElement('small');n.textContent=('0'+(i+1)).slice(-2);
    l.appendChild(n);l.appendChild(document.createTextNode(a.textContent.trim()));
    list.appendChild(l);
  });

  var foot=document.createElement('div');foot.className='mm-foot';
  foot.innerHTML='<p class="mm-hand">say hi</p><div><a href="mailto:geevarghesekthomas84@gmail.com">Email</a><a href="https://www.linkedin.com/in/geevarghese-k-thomas" target="_blank" rel="noreferrer">LinkedIn</a><a href="'+ghHref+'" target="_blank" rel="noreferrer">GitHub</a></div>';

  ov.appendChild(top);ov.appendChild(list);ov.appendChild(foot);
  document.body.appendChild(ov);

  var isOpen=false,timer=0;
  function open(){
    if(isOpen)return;isOpen=true;clearTimeout(timer);
    ov.hidden=false;
    requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('open')})});
    document.body.classList.add('mm-lock');
    btn.setAttribute('aria-expanded','true');
    close.focus();
  }
  function shut(restore){
    if(!isOpen)return;isOpen=false;
    ov.classList.remove('open');
    document.body.classList.remove('mm-lock');
    btn.setAttribute('aria-expanded','false');
    timer=setTimeout(function(){ov.hidden=true},320);
    if(restore)btn.focus();
  }
  btn.addEventListener('click',open);
  close.addEventListener('click',function(){shut(true)});
  list.addEventListener('click',function(e){if(e.target.closest('a'))shut(false)});
  foot.addEventListener('click',function(e){if(e.target.closest('a'))shut(false)});
  brand.addEventListener('click',function(){shut(false)});
  document.addEventListener('keydown',function(e){
    if(!isOpen)return;
    if(e.key==='Escape'){shut(true);return}
    if(e.key==='Tab'){
      var f=[].slice.call(ov.querySelectorAll('a,button')).filter(function(x){return x.offsetParent!==null});
      if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  window.addEventListener('resize',function(){if(window.innerWidth>760)shut(false)});
  var onScroll=function(){nav.classList.toggle('scrolled',window.scrollY>40)};window.addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
