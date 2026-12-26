/* movement on the homepage, see home.css. site.js runs first */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver)return;
  var all=function(s){return [].slice.call(document.querySelectorAll(s))},hero=all('.hero')[0],contact=all('.contact')[0];

  /* the gadgets part while you scroll past */
  function part(){var y=scrollY/hero.offsetHeight;if(y<1.2)hero.style.setProperty('--sy',Math.max(0,y).toFixed(4))}
  addEventListener('scroll',part,{passive:true});part();
  /* nothing keeps running off screen */
  var rest=new IntersectionObserver(function(l){l.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})});
  rest.observe(hero);rest.observe(contact);rest.observe(all('.paper')[0]);

  ['.focus li','.keys li','.nums div','.find li'].forEach(function(s){all(s).forEach(function(x,i){x.style.setProperty('--i',i)})});

  /* big sentences rise word by word */
  all('.zine h2,.contact h2').forEach(function(h){
    var n=0,w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),t=[];while(w.nextNode())t.push(w.currentNode);
    t.forEach(function(x){
      var f=document.createDocumentFragment();
      x.data.split(/(\s+)/).forEach(function(p){
        if(!p.trim()){f.append(p);return}
        var s=document.createElement('span');s.className='wd';s.textContent=p;s.style.setProperty('--i',n++);f.append(s);
      });
      x.replaceWith(f);
    });
  });

  /* numbers count up; the text ends exactly as written */
  function count(el){
    var end=el.textContent,to=+end.replace(/\D/g,''),t0=performance.now();
    requestAnimationFrame(function f(now){
      var t=Math.min(1,Math.max(0,(now-t0)/1300));
      if(t===1){el.textContent=end;return}
      el.textContent=Math.round(to*(1-Math.pow(1-t,3))).toLocaleString('en-US')+(/\+$/.test(end)?'+':'');requestAnimationFrame(f);
    });
  }
  var io=new IntersectionObserver(function(l){
    l.forEach(function(e){
      if(!e.isIntersecting)return;
      var x=e.target;io.unobserve(x);if(x.classList.contains('mw')){x.classList.remove('mw');x.classList.add('mi')}
      if(x.matches('.count b'))count(x);else [].forEach.call(x.querySelectorAll('dd'),count);
    });
  },{threshold:.15});
  all('.paper .hud,.paper-in>div,.ct').forEach(function(x){x.classList.add('mw');io.observe(x)});
  all('.count b').forEach(function(x){io.observe(x)});
})();
