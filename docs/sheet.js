/* the sketch page draws itself, then the gadgets move. Parts and drawing order: art/sketch/*-l.webp, *-t.webp */
(function(){
  var sheet=document.querySelector('.sheet');
  if(!sheet||!window.IntersectionObserver||!window.Promise||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var M={"hero":{"cam":{"R":[0.8387,0.5446,0.0,-0.2723,0.4193,0.866,0.4717,-0.7263,0.5],"D":11,"c":[833.0,669.6],"s":236,"k":0.88235,"o":[0,194],"l":4},"L":{"g":[0,0,1458,924,0.0,-0.9,1457.6,923.8],"b":[0,926,1500,852,0.0,0.0,1500.0,852.4],"p3_6":[0,1780,95,251,798.5,438.5,152.6,404.1],"p3_7":[97,1780,70,249,810.0,439.4,112.9,401.5],"p3_5":[169,1780,179,237,742.9,446.5,289.4,382.9],"p3_8":[350,1780,170,230,718.2,450.9,273.5,371.5],"p3_4":[522,1780,272,207,673.2,465.9,439.4,334.4],"p3_9":[796,1780,265,195,635.3,472.9,427.9,315.0],"p2_10":[1063,1780,87,179,124.4,245.3,140.3,288.5],"p2_11":[1152,1780,67,175,150.9,247.9,108.5,281.5],"p2_9":[1221,1780,176,174,45.9,247.9,284.1,280.6],"p3_3":[0,2033,347,164,611.5,494.1,560.3,264.7],"p2_0":[349,2033,123,158,110.3,258.5,198.5,255.0],"p2_8":[474,2033,240,153,0.0,261.2,387.4,246.2],"p0_7":[716,2033,113,152,1143.5,163.2,181.8,244.4],"p0_6":[831,2033,61,151,1179.7,163.2,97.9,243.5],"p3_10":[894,2033,341,149,575.3,503.8,550.6,240.0],"p0_5":[1237,2033,80,142,1156.8,168.5,128.8,229.4],"p0_8":[0,2199,189,142,1087.9,169.4,305.3,229.4],"p2_1":[191,2199,206,131,48.5,277.1,331.8,210.9],"p0_9":[399,2199,254,123,1036.8,181.8,410.3,198.5],"p2_7":[655,2199,270,122,0.0,276.2,435.0,196.8],"p0_4":[927,2199,161,121,1087.1,183.5,260.3,195.9],"p1_9":[1090,2199,41,117,610.6,37.9,66.2,187.9],"p1_10":[1133,2199,106,112,552.4,40.6,170.3,180.9],"p3_2":[0,2343,398,111,565.6,531.2,642.4,178.2],"p1_8":[400,2343,71,106,589.4,39.7,114.7,170.3],"p1_11":[473,2343,171,101,496.8,48.5,275.3,162.4],"p0_3":[646,2343,232,96,1028.8,201.2,374.1,154.4],"p0_10":[880,2343,303,96,997.1,200.3,487.9,155.3],"p2_2":[1185,2343,271,96,0.0,301.8,436.8,154.4],"p3_11":[0,2456,394,94,539.1,543.5,635.3,150.9],"p1_7":[396,2456,118,91,547.1,43.2,190.6,146.5],"p2_6":[516,2456,292,85,0.0,304.4,470.3,137.6],"p1_0":[810,2456,224,82,453.5,62.6,361.8,132.4],"p1_6":[1036,2456,167,74,498.5,56.5,270.0,119.1],"p1_5":[1205,2456,241,65,458.8,72.4,388.2,105.0],"p0_2":[0,2552,286,63,987.4,224.1,461.5,101.5],"p0_11":[288,2552,328,63,970.6,225.0,529.4,102.4],"p1_1":[618,2552,263,59,424.4,75.9,424.4,95.3],"p2_5":[883,2552,303,54,0.0,333.5,488.8,86.5],"p2_3":[1188,2552,294,53,0.0,334.4,473.8,85.6],"p3_1":[0,2617,423,53,536.5,573.5,682.1,84.7],"p3_0":[425,2617,422,52,526.8,573.5,681.2,83.8],"p1_4":[849,2617,274,42,429.7,91.8,442.1,67.1],"p0_1":[1125,2617,321,38,965.3,244.4,517.9,60.9],"p1_2":[0,2672,284,33,411.2,97.9,458.8,52.9],"p2_4":[286,2672,304,31,0.0,350.3,490.6,50.3],"p0_0":[592,2672,335,29,959.1,250.6,540.9,46.8],"p1_3":[929,2672,288,20,412.9,107.6,465.0,31.8]}},"side":{"cam":{"R":[0.9976,0.0698,0.0,-0.0061,0.0869,0.9962,0.0695,-0.9938,0.0872],"D":16,"c":[500.0,223.2],"s":132,"k":0.94645,"o":[83,83],"l":2.4},"L":{"gb":[0,0,787,172,8.5,0.0,786.5,172.3],"p3_8":[789,0,74,25,578.3,66.3,92.8,31.2],"p3_9":[865,0,42,24,596.3,67.2,52.1,30.3],"p2_7":[909,0,126,23,52.1,65.3,158.1,29.3],"p2_8":[1037,0,55,23,100.3,65.3,69.1,29.3],"p2_9":[1094,0,61,23,101.3,65.3,75.7,29.3],"p3_7":[1157,0,137,23,544.2,68.1,171.3,29.3],"p2_10":[0,174,112,22,72.9,66.3,140.1,27.4],"p3_10":[114,174,106,22,551.8,68.1,132.5,27.4],"p3_6":[222,174,199,21,507.3,69.1,248.9,26.5],"p2_6":[423,174,191,20,9.5,67.2,238.5,25.6],"p2_11":[616,174,178,20,33.1,67.2,222.4,24.6],"p3_11":[796,174,173,20,507.3,70.0,216.7,24.6],"p2_5":[971,174,241,19,-21.8,68.1,301.0,23.7],"p0_4":[1214,174,36,18,584.0,46.4,44.5,22.7],"p0_5":[1252,174,64,18,566.9,46.4,80.4,22.7],"p3_5":[0,198,249,18,476.1,70.0,311.4,22.7],"p0_3":[251,198,80,17,552.7,46.4,100.3,21.8],"p0_6":[333,198,116,17,537.6,47.3,144.8,20.8],"p0_7":[451,198,166,17,508.2,47.3,207.3,20.8],"p1_0":[619,198,102,17,146.7,45.4,127.8,21.8],"p1_11":[723,198,44,17,185.5,45.4,54.9,21.8],"p3_0":[769,198,230,17,472.3,71.0,287.7,20.8],"p1_1":[1001,198,153,16,113.6,46.4,191.2,19.9],"p1_9":[1156,198,92,16,160.9,46.4,114.5,19.9],"p1_10":[1250,198,50,16,184.6,46.4,62.5,19.9],"p0_2":[0,218,136,15,516.8,48.3,169.4,18.9],"p2_0":[138,218,231,15,0.0,70.0,288.7,18.9],"p2_4":[371,218,276,15,-41.6,70.0,344.5,18.9],"p0_1":[649,218,181,14,488.4,49.2,226.2,17.0],"p0_8":[832,218,204,14,483.6,48.3,255.5,17.0],"p1_2":[1038,218,194,14,88.0,47.3,242.3,18.0],"p1_8":[1234,218,145,14,128.7,47.3,180.8,18.0],"p3_4":[0,235,282,14,453.3,71.9,352.1,18.0],"p1_7":[284,235,181,12,102.2,48.3,226.2,15.1],"p3_1":[467,235,270,12,449.6,73.8,336.9,15.1],"p0_0":[739,235,213,11,470.4,51.1,266.0,13.3],"p0_9":[954,235,229,11,465.7,49.2,286.8,14.2],"p1_3":[0,251,217,11,71.9,48.3,270.7,14.2],"p2_1":[219,251,269,11,-26.5,71.9,336.0,14.2],"p2_3":[490,251,292,11,-48.3,72.9,364.4,13.3],"p3_3":[784,251,297,11,440.1,74.8,371.0,14.2],"p1_4":[1083,251,222,9,65.3,50.2,277.3,11.4],"p1_6":[0,264,202,9,81.4,49.2,252.7,11.4],"p3_2":[204,264,292,9,439.2,75.7,365.3,11.4],"p0_10":[498,264,239,8,459.0,52.1,298.1,9.5],"p0_11":[739,264,226,8,469.4,52.1,282.0,10.4],"p1_5":[967,264,219,8,69.1,51.1,273.5,9.5],"p2_2":[0,275,290,8,-43.5,74.8,362.5,10.4]}},"front":{"cam":{"R":[0.6691,0.7431,0.0,-0.1798,0.1619,0.9703,0.7211,-0.6493,0.2419],"D":13,"c":[500.0,264.0],"s":118,"k":0.95477,"o":[162,128],"l":2.4},"L":{"gb":[0,0,653,240,0.0,0.0,653.1,239.6],"p3_5":[655,0,57,78,271.2,97.4,71.6,97.4],"p3_6":[714,0,62,78,262.6,97.4,77.3,97.4],"p3_4":[778,0,106,74,246.3,100.3,132.7,92.6],"p3_7":[886,0,133,72,212.9,101.2,166.1,89.7],"p3_3":[1021,0,172,66,208.1,104.1,214.8,82.1],"p3_8":[1195,0,195,62,172.8,105.0,243.5,77.3],"p0_8":[0,242,83,55,556.6,43.0,104.1,68.7],"p0_7":[85,242,46,54,576.7,43.9,57.3,67.8],"p2_11":[133,242,54,53,10.5,38.2,67.8,66.8],"p3_2":[189,242,227,53,173.8,110.8,283.6,65.9],"p0_6":[418,242,60,52,564.3,44.9,74.5,64.9],"p0_9":[480,242,138,52,525.1,44.9,172.8,64.9],"p2_0":[620,242,47,52,19.1,39.1,58.2,64.9],"p2_10":[669,242,112,51,-28.6,39.1,140.4,64.0],"p2_1":[783,242,84,48,-1.0,41.1,105.0,60.2],"p3_9":[869,242,244,48,143.2,112.7,304.6,60.2],"p2_9":[1115,242,163,47,-62.1,42.0,203.4,58.2],"p0_10":[0,299,186,45,496.5,48.7,232.0,56.3],"p0_5":[188,299,118,44,525.1,48.7,148.0,55.4],"p2_2":[308,299,139,40,-33.4,45.8,173.8,49.6],"p2_8":[449,299,202,39,-86.9,45.8,253.0,48.7],"p0_11":[653,299,220,36,474.5,53.5,275.0,44.9],"p3_1":[875,299,266,36,147.0,119.3,332.3,44.9],"p0_4":[1143,299,170,35,492.7,54.4,212.0,43.9],"p1_5":[0,346,141,31,253.0,5.7,175.7,39.1],"p2_3":[143,346,185,31,-63.0,50.6,231.1,38.2],"p3_10":[330,346,277,31,126.0,123.2,345.6,38.2],"p2_7":[609,346,228,30,-102.2,50.6,285.5,37.2],"p1_11":[839,346,151,28,235.8,6.7,189.0,35.3],"p0_3":[992,346,209,25,469.7,59.2,260.7,31.5],"p0_0":[0,379,240,24,460.2,60.2,299.8,29.6],"p1_4":[242,379,172,24,233.0,9.5,214.8,30.6],"p1_0":[416,379,181,21,217.7,10.5,226.3,26.7],"p3_0":[599,379,287,20,128.9,128.9,359.0,24.8],"p3_11":[888,379,290,20,122.2,128.9,362.8,24.8],"p2_6":[0,405,239,19,-105.0,57.3,298.8,23.9],"p2_4":[241,405,217,18,-85.0,57.3,271.2,22.9],"p0_1":[460,405,244,15,453.5,65.9,305.5,18.1],"p0_2":[706,405,234,15,456.4,65.9,293.1,19.1],"p1_3":[942,405,193,15,218.6,15.3,241.6,19.1],"p1_1":[1137,405,196,14,210.1,14.3,245.4,17.2],"p2_5":[0,426,236,12,-100.3,61.1,295.0,15.3],"p1_2":[238,426,200,10,211.0,18.1,250.2,12.4],"p1_6":[440,426,29,9,277.8,2.9,36.3,11.5],"p1_7":[471,426,18,8,303.6,1.0,22.9,10.5],"p1_8":[491,426,16,6,324.6,1.0,20.1,7.6],"p1_10":[509,426,17,5,380.0,3.8,21.0,5.7],"p1_9":[528,426,7,3,364.7,1.9,8.6,3.8]}},"top":{"cam":{"R":[1.0,0.0,0.0,-0.0,1.0,0.0087,0.0,-0.0087,1.0],"D":30,"c":[410.0,380.0],"s":122,"k":0.93834,"o":[36,9],"l":2.3},"L":{"gb":[0,0,707,696,-6.6,0.0,706.6,696.2],"p1":[709,0,85,293,107.0,0.0,85.4,292.8],"p3":[796,0,242,191,432.6,454.2,242.1,191.4],"p2":[1040,0,271,146,14.1,476.7,271.2,146.4],"p0":[0,698,277,135,414.7,78.8,276.8,135.1]},"H":{"p0":[552.7,145.9],"p1":[149.2,145.9],"p2":[149.0,549.5],"p3":[552.9,549.5]}},"usb":{"cam":{"R":[0.788,-0.6157,0.0,0.3078,0.394,0.866,-0.5332,-0.6824,0.5],"D":13,"c":[598.0,332.8],"s":150,"k":0.8866,"o":[64,107],"l":2.8},"L":{"g":[0,0,781,300,0.0,58.5,781.1,299.7],"b":[783,0,348,215,274.0,85.1,347.5,214.6],"s":[0,302,272,137,34.6,227.9,272.2,136.5],"c":[274,302,183,133,678.2,0.0,182.6,133.0],"pg":[459,302,158,104,544.4,70.9,157.8,103.7]}},"hand":{"cam":{"R":[0.866,-0.5,0.0,0.2034,0.3522,0.9135,-0.4568,-0.7912,0.4067],"D":12,"c":[357.2,693.0],"s":172,"k":1,"o":[186,90],"l":2.9},"L":{"gb":[0,0,340,907,-1.0,-1.0,340.0,907.0]}},"board":{"cam":{"R":[0.848,-0.5299,0.0,0.3263,0.5221,0.788,-0.4176,-0.6683,0.6157],"D":13,"c":[600.0,380.0],"s":172,"k":0.92937,"o":[108,48],"l":2.7}},"lock":{"cam":{"R":[0.8988,0.4384,0.0,-0.1208,0.2477,0.9613,0.4214,-0.864,0.2756],"D":12,"c":[380.0,558.0],"s":205,"k":0.88586,"o":[160,0],"l":2.9},"L":{"g":[0,0,5,711,193.1,0.0,5.3,711.3],"b":[7,0,393,404,0.0,333.1,393.3,404.0],"h":[402,0,291,345,51.4,24.8,291.4,345.5],"k":[695,0,377,159,142.6,573.2,377.4,159.5]}},"pins":{"cam":{"R":[1.0,0.0,0.0,-0.0,0.0,1.0,0.0,-1.0,0.0],"D":60,"c":[525.0,239.20000000000002],"s":150,"k":0.90052,"o":[67,49],"l":2.4},"L":{"g":[0,0,863,343,-5.4,0.0,862.7,343.1],"p3":[865,0,41,131,460.2,103.6,41.4,130.6],"p1":[908,0,41,120,244.0,104.5,40.5,119.8],"p4":[951,0,41,109,568.2,88.3,40.5,109.0],"p0":[994,0,41,103,136.0,86.5,40.5,102.7],"p2":[1037,0,41,93,351.2,87.4,41.4,92.8]}},"key":{"cam":{"R":[0.809,0.5878,0.0,-0.2668,0.3673,0.891,0.5237,-0.7208,0.454],"D":13,"c":[310.0,450.0],"s":150,"k":0.97252,"o":[70,92],"l":2.7},"L":{"g":[0,0,7,536,228.5,0.0,6.8,535.9],"b":[9,0,351,302,56.4,272.3,351.1,302.5],"pl":[362,0,461,274,0.0,443.5,461.0,274.2],"c":[825,0,361,245,52.5,35.0,360.8,245.1],"st":[1188,0,74,79,196.4,254.8,73.9,78.8]}}};
  var INK='41,40,43',TICK=1000/24,PAD={hero:[60,60],side:[24,30],front:[24,30],top:[20,20],hand:[130,90],usb:[30,30],key:[20,40],lock:[60,70],board:[10,10],pins:[20,20]},FIRST=['hero','side','hand','front','board','usb','lock','top','key','pins'],all=[],by={};
  sheet.classList.add('live');
  [].forEach.call(sheet.querySelectorAll('.sk'),function(el){
    var n=el.className.match(/s-(\w+)/)[1],img=el.querySelector('img'),s={n:n,el:el,img:img,w:+img.getAttribute('width'),h:+img.getAttribute('height'),m:M[n],pad:PAD[n],f:0,v:0,q:-1};
    s.c=document.createElement('canvas');s.c.setAttribute('aria-hidden','true');s.x=s.c.getContext('2d');el.insertBefore(s.c,img.nextSibling);
    s.c.style.left=-s.pad[0]/s.w*100+'%';s.c.style.width=(1+2*s.pad[0]/s.w)*100+'%';s.c.style.top=-s.pad[1]/s.h*(100)+'%';
    all.push(s);by[n]=s;
  });

  var logo=sheet.querySelector('.sh-logo');if(logo)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();logo.classList.add('go')}},{threshold:.5}).observe(logo);

  all.sort(function(a,b){return FIRST.indexOf(a.n)-FIRST.indexOf(b.n)});
  /* ---- loading, only when the page gets near */
  function get(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(function(){ok(i)},function(){ok(i)})};i.onerror=no;i.src=src})}
  function load(){
    all.forEach(function(s){
      s.map=Promise.all([get(s.img.currentSrc||s.img.src),get('art/sketch/'+s.n+'-t.webp')]).then(function(r){s.pic=r[0];s.t=r[1];s.ready=1;go()},function(){s.bad=1;go()});
      if(s.m.L)get('art/sketch/'+s.n+'-l.webp').then(function(i){s.l=i;move(s)},function(){});else s.map.then(function(){move(s)});
    });
  }
  new IntersectionObserver(function(e,o){if(e.some(function(x){return x.isIntersecting})){o.disconnect();load()}},{rootMargin:'1000px 0px'}).observe(sheet);

  /* ---- drawing */
  var last=0;
  function go(){
    all.forEach(function(s){
      if(!s.seen||s.st)return;
      if(s.bad){s.st=2;return shown(s)}
      if(!s.ready)return;
      s.st=1;var now=performance.now(),at=Math.max(now,last+170);last=at;setTimeout(function(){draw(s)},at-now);
    });
  }
  var see=new IntersectionObserver(function(l){l.forEach(function(e){
    var s=by[e.target.className.match(/s-(\w+)/)[1]];s.on=e.isIntersecting;
    if(s.on&&e.intersectionRatio>=.2&&!s.seen){s.seen=1;setTimeout(function(){if(!s.st){s.st=2;shown(s)}},4000);go()}
    if(s.on)run();
  })},{threshold:[0,.2]});
  all.forEach(function(s){see.observe(s.el);s.el.addEventListener('pointerenter',function(){s.ask=1;run()})});

  function size(s){
    var r=s.img.clientWidth||s.w,k=Math.min(1,r*Math.min(devicePixelRatio||1,2)/s.w);
    var W=Math.round((s.w+2*s.pad[0])*k),H=Math.round((s.h+2*s.pad[1])*k);
    if(s.c.width!==W||s.c.height!==H){s.c.width=W;s.c.height=H}s.k=k;
  }
  function px(i,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(i,0,0,w,h);return x.getImageData(0,0,w,h).data}
  function order(T,ch,N){ /* pixels sorted by the moment they are drawn */
    var n=new Uint32Array(257),i,v;for(i=0;i<N;i++)n[T[i*4+ch]+1]++;
    for(i=1;i<257;i++)n[i]+=n[i-1];var at=n.slice(),o=new Uint32Array(N);
    for(i=0;i<N;i++){v=T[i*4+ch];o[at[v]++]=i}
    return{o:o,n:n};
  }
  function draw(s){
    size(s);var w=Math.max(1,Math.round(s.w*s.k)),h=Math.max(1,Math.round(s.h*s.k)),N=w*h,ox=Math.round(s.pad[0]*s.k),oy=Math.round(s.pad[1]*s.k),P,T;
    try{
      var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(s.pic,0,0,w,h);P=x.getImageData(0,0,w,h).data;T=px(s.t,w,h);
    }catch(e){s.st=2;return shown(s)}
    var ink=order(T,0,N),col=order(T,1,N),D=s.x.createImageData(w,h),d=D.data,a=ink.n[1],b=col.n[1],t0=0,big=s.n==='hero',I=big?3600:1900,C=big?1000:600,pen=big&&pencil();
    requestAnimationFrame(function f(now){
      if(!t0)t0=now;var t=now-t0,p=Math.min(1,t/I),q=Math.min(1,Math.max(0,(t-I*.86)/C)),i,j,e;
      var la=Math.round(1+254*p),lb=Math.round(1+254*q),from=a;
      for(e=ink.n[la+1>256?256:la+1];a<e;a++){j=ink.o[a]*4;i=Math.max(P[j],P[j+1],P[j+2]);d[j]=d[j+1]=d[j+2]=i;d[j+3]=255}
      var tip=a>from?ink.o[a-1]:-1;
      if(q>0){from=b;for(e=col.n[lb+1>256?256:lb+1];b<e;b++){j=col.o[b]*4;d[j]=P[j];d[j+1]=P[j+1];d[j+2]=P[j+2];d[j+3]=255}if(p===1&&b>from)tip=col.o[b-1]}
      s.x.putImageData(D,ox,oy);
      if(pen)pen(tip<0?null:[(tip%w)/w,Math.floor(tip/w)/h]);
      if(p<1||q<1)requestAnimationFrame(f);else{if(pen)pen(0);s.st=2;shown(s)}
    });
  }
  function shown(s){s.el.classList.add('done');s.done=1;move(s)}
  function pencil(){
    var el=document.createElement('div'),s=by.hero,x=null,y=null,r=s.img.getBoundingClientRect(),o=sheet.getBoundingClientRect();
    el.className='pencil';el.setAttribute('aria-hidden','true');
    el.innerHTML='<svg viewBox="0 0 60 210" fill="none" stroke="#29282b" stroke-width="3" stroke-linejoin="round"><path d="M30 207 12 160V30h36v130z" fill="#fff"/><path d="M12 160V30h36v130l-9-7-9 7-9-7z" fill="#eb2c21"/><path d="M24 30v124M37 30v124" stroke-width="2"/><path d="m24.500 192 5.500 15 5.500-15z" fill="#29282b"/><path d="M12 30V20h36v10z" fill="#d9d7d5"/><path d="M12 20V11q0-8 8-8h20q8 0 8 8v9z" fill="#3973ed"/></svg>';
    sheet.appendChild(el);
    return function(p){
      if(p===0){el.style.transition='transform .7s cubic-bezier(.5,0,.8,.4),opacity .3s .4s';el.style.transform='translate('+(x+260)+'px,'+(y-420)+'px) rotate(48deg)';el.style.opacity=0;setTimeout(function(){el.remove()},900);return}
      if(!p)return;
      r=s.img.getBoundingClientRect();o=sheet.getBoundingClientRect();
      var X=r.left-o.left+p[0]*r.width,Y=r.top-o.top+p[1]*r.height;
      if(x===null){x=X;y=Y;el.style.opacity=1}x+=(X-x)*.3;y+=(Y-y)*.3;
      el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(28+(X-x)*.06).toFixed(1)+'deg)';
    };
  }

  /* ---- helpers: the same camera the sketches were drawn with */
  function P(s,x,y,z){var c=s.m.cam,R=c.R,a=R[0]*x+R[1]*y+R[2]*z,b=R[3]*x+R[4]*y+R[5]*z,d=R[6]*x+R[7]*y+R[8]*z,f=c.D/(c.D-d);return[(c.c[0]+a*f*c.s-c.o[0])*c.k,(c.c[1]-b*f*c.s-c.o[1])*c.k]}
  function by3(s,at,d){var a=P(s,at[0],at[1],at[2]),b=P(s,at[0]+d[0],at[1]+d[1],at[2]+d[2]);return[b[0]-a[0],b[1]-a[1]]}
  function L(s,n,d){var m=s.m.L[n];s.x.drawImage(s.l,m[0],m[1],m[2],m[3],m[4]+(d?d[0]:0),m[5]+(d?d[1]:0),m[6],m[7])}
  function clip(s,pts,f){var x=s.x;x.save();x.beginPath();pts.forEach(function(p){x.lineTo(p[0],p[1])});x.clip();f();x.restore()}
  function pen(x,p,w,a,seed,rgb){ /* a pencil line: two shaky passes */
    var r=seed*7919%2147483647||1,rnd=function(){r=r*16807%2147483647;return r/2147483647-.5};
    x.lineCap=x.lineJoin='round';
    for(var k=0;k<2;k++){
      x.strokeStyle='rgba('+(rgb||INK)+','+a*(k?.5:.9)+')';x.lineWidth=w*(k?.7:1);x.beginPath();
      for(var i=0;i<p.length;i++){
        var A=p[i],B=p[i+1];x.lineTo(A[0]+rnd()*w*.5,A[1]+rnd()*w*.5);
        if(B){var n=Math.floor(Math.hypot(B[0]-A[0],B[1]-A[1])/24);for(var j=1;j<n;j++)x.lineTo(A[0]+(B[0]-A[0])*j/n+rnd()*w*.6,A[1]+(B[1]-A[1])*j/n+rnd()*w*.6)}
      }
      x.stroke();
    }
  }
  function sm(a,b,q){q=Math.min(1,Math.max(0,(q-a)/(b-a)));return q*q*(3-2*q)}
  function pop(a,b,q){q=Math.min(1,Math.max(0,(q-a)/(b-a)));var c=1.9;q-=1;return 1+(c+1)*q*q*q+c*q*q} /* springs a little past the end */

  /* ---- what each one does; q runs 0..1 during its turn, else -1 */
  function drone(bob,sway){return function(s,q,t){
    var x=s.x,v=s.v;if(s.m.L.g)L(s,'g');x.save();
    x.translate(s.w/2,s.h/2+Math.sin(t*1.7)*bob*v);x.rotate(Math.sin(t*1.1)*sway*v);x.translate(-s.w/2,-s.h/2);
    L(s,s.m.L.b?'b':'gb');for(var i=0;i<4;i++)L(s,'p'+i+'_'+(Math.floor(s.f)%12));x.restore();
  }}
  var KEY=[],i;for(i=0;i<12;i++)KEY.push([(i%3-1)*.46,-.02-Math.floor(i/3)*.36]);
  var WAVE=[[-.45,.9],[-.3,.9],[-.2,1.12],[-.08,.66],[.05,1.05],[.14,.84],[.24,.9],[.46,.9]],TRACE=[[-1.4,-.7,-.5,-.2],[-.98,.27,-.5,.1],[1.5,.6,.7,.1],[1.6,-.5,.7,-.3],[-.1,-1.1,-.1,-.6]],PL=[.36,.5,.3,.56,.42],PU=[.12,0,.12,0,.12];
  var DO={
    hero:drone(9,.006),side:drone(7,.012),front:drone(7,.014),
    top:function(s){L(s,'gb');for(var i=0;i<4;i++){var h=s.m.H['p'+i],x=s.x;x.save();x.translate(h[0],h[1]);x.rotate((i%2?1:-1)*s.f*Math.PI/12);x.translate(-h[0],-h[1]);L(s,'p'+i);x.restore()}},
    usb:function(s,q){
      var a=q<0?0:sm(0,.28,q)-sm(.66,1,q),e=2.575-1.5*a;L(s,'g');L(s,'c',by3(s,[3.15,0,.2],[-1.5*a,0,0]));
      if(e<1.98)clip(s,[P(s,e,1.4,.34),P(s,e,-.36,.34),P(s,e,-.36,.06),P(s,e,-1.4,-.2),P(s,-4,-1.4,-.2),P(s,-4,1.4,.34)],function(){L(s,'pg')});else L(s,'pg');
      L(s,'b');var d=by3(s,[-2.55,0,.2],[1.05*a,0,0]);
      if(a>.02)clip(s,[P(s,-1.45,2,.2),P(s,-1.45,-2,.2),P(s,-6,-2,.2),P(s,-6,2,.2)],function(){L(s,'s',d)});else L(s,'s');
    },
    key:function(s,q){
      var a=q<0?0:q<.55?sm(0,.2,q)+.0*q:1-pop(.55,.95,q),b=q<0?0:.16*(sm(.28,.33,q)-sm(.36,.42,q));L(s,'g');L(s,'pl',by3(s,[0,0,-1.8],[0,0,.5*a]));L(s,'b');L(s,'st');L(s,'c',by3(s,[0,0,1.5],[0,0,-.7*a-b]));
    },
    lock:function(s,q){
      var x=s.x,a=q<0?0:q<.7?sm(0,.1,q):1-pop(.7,.84,q),j=q>.16&&q<.7?Math.sin(q*95)*.05+Math.sin(q*41)*.03:0,c=P(s,.05,-.7,-.25);
      L(s,'g');L(s,'h',by3(s,[0,.13,1.7],[0,0,-.62*a]));L(s,'b');x.save();x.translate(c[0],c[1]);x.rotate(j+(q>=.7?.12*(sm(.7,.74,q)-sm(.88,1,q)):0));x.translate(-c[0],-c[1]);L(s,'k');x.restore();
    },
    hand:function(s,q,t){
      var x=s.x,w=s.m.cam.l*1.3*s.m.cam.k,o=t*.42%.91,p=[],i,k,u,e=-.301;L(s,'gb');
      for(k=0;k<2;k++)for(i=0;i<7;i++){u=WAVE[i][0]-o+k*.91;p.push([u,WAVE[i][1]])}
      p=p.filter(function(z){return z[0]>-.45&&z[0]<.46});
      pen(x,[[-.45,at(-.45+o)]].concat(p,[[.46,at(.46+o)]]).map(function(z){return P(s,z[0],e,z[1])}),w,.9,3+Math.floor(t*6));
      if(q<0)return;
      k=Math.floor(q*9);if(q*9%1<.55&&k<8){u=KEY[[0,4,2,7,1,5,3,11][k]];x.fillStyle='rgba('+INK+',.42)';x.beginPath();[[-.15,-.1],[.15,-.1],[.15,.1],[-.15,.1]].forEach(function(z){z=P(s,u[0]+z[0],e,u[1]+z[1]);x.lineTo(z[0],z[1])});x.fill()}
      var c=P(s,.62,0,3.3);
      for(i=0;i<3;i++){u=(q*3-i*.22)%1;if(q*3<i*.22||q*3-i*.22>=3)continue;u=Math.sin(Math.min(1,Math.max(0,u))*Math.PI);[0,Math.PI].forEach(function(z){for(var g=[],j=-6;j<=6;j++)g.push([c[0]+Math.cos(z+j*.11)*(24+i*20),c[1]+Math.sin(z+j*.11)*(24+i*20)]);pen(x,g,w*1.15,u*.95,11+i+Math.floor(t*6),'224,38,28')})}
    },
    board:function(s,q){
      var x=s.x,w=s.m.cam.l*s.m.cam.k;x.drawImage(s.pic,0,0,s.w,s.h);if(q<0)return;
      TRACE.forEach(function(r,i){for(var k=0;k<3;k++){var u=q*3.6-k-i*.12;if(u<0||u>1)continue;var z=k%2?u:1-u,a=Math.max(0,z-.22),b=Math.min(1,z+.22);pen(x,[a,b].map(function(m){return P(s,r[0]+(r[2]-r[0])*m,r[1]+(r[3]-r[1])*m,.06)}),w*2.4,.95,5+i,i%2?'52,110,232':'224,38,28')}});
      for(var i=0;i<20;i++){var g=Math.max(0,1-Math.abs(q*1.25*24-2-i)/3);if(g>0)[1,1.17].forEach(function(y){pen(x,[P(s,-2.2+i*.17,y,.12),P(s,-2.2+i*.17,y,.38+.16*g)],w*1.9,g,9+i,'224,38,28')})}
    },
    pins:function(s,q){
      var x=s.x,k=s.m.cam.k*s.m.cam.l,tx=-.3,tz=-.42,D=[],i,j;
      for(i=0;i<5;i++){D[i]=0;if(q>=0){var n=4-i,a=.06+n*.13;D[i]=(.2*Math.sin(Math.PI*Math.min(1,Math.max(0,(q-a)/.12)))-PU[i]*sm(a+.04,a+.12,q))*1+PU[i]*sm(.88,.98,q)}}
      L(s,'g');
      for(i=0;i<5;i++){
        var X=-1.9+i*.8,b=.125-PL[i]+PU[i]+D[i],lo=b+PL[i]+.38,g=[];
        for(j=0;j<26;j++)g.push(P(s,X+.11*Math.sin(j*1.35),0,lo+(1.13-lo)*j/25));pen(x,g,2*s.m.cam.k,.8,21+i);
        L(s,'p'+i,by3(s,[X,0,0],[0,0,D[i]]));
      }
      if(q>=0){var at=[[0,-.3],[.05,1.3],[.18,1.3],[.2,.5],[.31,.5],[.33,-.3],[.44,-.3],[.46,-1.1],[.57,-1.1],[.59,-1.9],[.74,-1.9],[.88,-.3],[1,-.3]];for(j=1;j<at.length&&at[j][0]<q;j++);tx=at[j-1][1]+(at[j][1]-at[j-1][1])*sm(at[j-1][0],at[j][0],q);
        var near=Math.round((tx+1.9)/.8),of=Math.min(1,Math.abs(tx+1.9-near*.8)/.2);tz=(.125-PL[near]+PU[near]+D[near]-.02)*(1-of)-.56*of;if(q<.03||q>.97)tz=-.42}
      pen(x,[[3.3,-.75],[Math.min(3.1,tx+1.9),-.7],[tx+.6,-.66],[tx+.15,-.63],[tx,tz]].map(function(z){return P(s,z[0],0,z[1])}),k*1.75,.95,2);
    }
  };
  function at(u){while(u>.46)u-=.91;for(var i=1;i<8;i++)if(u<=WAVE[i][0]){var a=WAVE[i-1],b=WAVE[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return .9}
  var LEN={usb:3,key:2.4,lock:3.6,hand:3.2,board:2.8,pins:5},TURN=['lock','usb','key','hand','board','pins'],turn=0,wait=0;

  /* ---- one clock for all of them, asleep when nothing is in view */
  function move(s){if(s.done&&(s.l||!s.m.L&&s.pic)&&!s.mv){size(s);s.mv=1;s.t0=0;paint(s,0);s.el.classList.add('mv');run()}}
  function paint(s,t){size(s);var x=s.x;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,s.c.width,s.c.height);x.setTransform(s.k,0,0,s.k,s.pad[0]*s.k,s.pad[1]*s.k);DO[s.n](s,s.q,t)}
  var alive=0,prev=0,clock=0;
  function run(){if(!alive&&all.some(function(s){return s.mv&&s.on})){alive=1;prev=0;requestAnimationFrame(beat)}}
  function beat(now){
    var up=all.filter(function(s){return s.mv&&s.on});if(!up.length){alive=0;return}
    requestAnimationFrame(beat);if(prev&&now-prev<TICK-2)return;
    var dt=prev?Math.min(.1,(now-prev)/1000):TICK/1000;prev=now;clock+=dt;
    if(!all.some(function(s){return s.q>=0})&&(wait-=dt)<=0)for(var i=0;i<TURN.length;i++){var c=by[TURN[turn++%TURN.length]];if(c&&c.mv&&c.on){c.q=0;break}}
    up.forEach(function(s){
      var old=s.q;
      if(LEN[s.n]){if(s.ask&&s.q<0)s.q=0;s.ask=0;if(s.q>=0){s.q+=dt/LEN[s.n];if(s.q>=1){s.q=-1;wait=.5}}}
      else{s.v=Math.min(1,s.v+dt/1.6);s.f+=s.v*s.v}
      if(!LEN[s.n]||s.n==='hand'||old>=0||s.q>=0)paint(s,s.t0+=dt);
    });
  }
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){all.forEach(function(s){if(s.mv)paint(s,s.t0)})});ro.observe(sheet)}
})();
