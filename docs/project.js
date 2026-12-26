/* movement on the project pages. Without it, or when the visitor prefers no motion, everything is simply there */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver)return;
  var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};

  /* the book turns with the mouse, and a little further while you scroll past it */
  var book=$('.b3'),hero=$('.hero'),mx=0,my=0;
  function turn(){
    book.style.setProperty('--ry',(mx*15-Math.min(1,scrollY/hero.offsetHeight)*26).toFixed(1)+'deg');
    book.style.setProperty('--rx',(my*-7).toFixed(1)+'deg');
  }
  addEventListener('scroll',turn,{passive:true});
  if(matchMedia('(hover:hover)').matches)hero.addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;turn()});

  /* the parts below play once, when they come into view */
  all('.feats li').forEach(function(x,i){x.style.setProperty('--i',i)});
  all('.row .c').forEach(function(x,i){x.style.setProperty('--i',i)});
  var parts=[['.read','.spread'],['.plate','.plate'],['.next','.row']];
  function start(w){var t=w._t;io.unobserve(w);if(t.classList.contains('in'))return;t.classList.add('in');setTimeout(function(){t.classList.add('ok')},1100)}
  var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting)start(e.target)})},{rootMargin:'0px 0px -22% 0px'});
  /* the section is watched, not the part that moves */
  parts.forEach(function(p){var w=$(p[0]);w._t=$(p[1]);io.observe(w)});
  /* on a very tall screen the last part cannot scroll that far up: the end of the page starts it */
  function end(){if(scrollY+innerHeight>=document.documentElement.scrollHeight-60)parts.forEach(function(p){start($(p[0]))})}
  addEventListener('scroll',end,{passive:true});addEventListener('resize',end);addEventListener('load',end);
  document.documentElement.classList.add('mv');
})();
