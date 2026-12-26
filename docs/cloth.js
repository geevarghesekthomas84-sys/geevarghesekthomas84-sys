/* GG fabric: a printed cloth with slow folds. Falls back to art/cloth.webp */
(function(){
  var box=document.querySelector('.cloth'),cv=box&&box.firstElementChild;if(!cv)return;
  var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return;
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* the print: two joined Gs, repeated */
  var P=document.createElement('canvas'),W=P.width=1024,H=P.height=512,c=P.getContext('2d');
  c.fillStyle='#000';c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineJoin='round';c.lineCap='butt';c.lineWidth=46;
  var g=function(x,far){c.beginPath();c.moveTo(x+far,112);c.lineTo(x+118,112);c.quadraticCurveTo(x+46,112,x+38,184);c.lineTo(x+18,346);c.quadraticCurveTo(x+10,412,x+76,412);c.lineTo(x+300,412);c.quadraticCurveTo(x+346,412,x+352,366);c.lineTo(x+366,262);c.lineTo(x+168,262);c.stroke()};
  g(56,430);g(500,410);
  var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs='precision highp float;uniform vec2 r;uniform float t;uniform vec3 m;uniform sampler2D s;'+
  'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
  'float fold(vec2 p){vec2 q=p+.55*vec2(n(p*.9+t*.05),n(p*.9+7.-t*.04));'+
  'float a=n(q*vec2(.9,1.5)+vec2(t*.035,0.))*.40+n(q*vec2(2.3,3.4)+vec2(5.,t*.05))*.075;'+
  'float b=1.-abs(2.*n(q*vec2(1.1,.75)+vec2(3.,t*.045))-1.);a+=pow(b,5.)*.085;'+
  'float d=1.-abs(2.*n(q*vec2(.7,2.1)+vec2(9.,-t*.03))-1.);a+=pow(d,6.)*.06;'+
  'vec2 k=p-m.xy;a+=m.z*.20*exp(-dot(k,k)*7.);return a;}'+
  'void main(){vec2 p=gl_FragCoord.xy/r.y;float e=.012;float f=fold(p*1.25);'+
  'vec2 g=vec2(fold((p+vec2(e,0))*1.25)-f,fold((p+vec2(0,e))*1.25)-f)/e;'+
  'vec2 u=p+g*.052;float a=.262;u=mat2(cos(a),-sin(a),sin(a),cos(a))*u;'+
  'float R=.46;float row=floor(u.y/R);float v=(fract(u.y/R)-.5)*1.42+.5;float x=u.x/(R*1.16)+row*.37+t*.018*(mod(row,2.)<.5?1.:-1.);'+
  'x+=(v-.5)*-.09;float ink=smoothstep(.35,.65,texture2D(s,vec2(x,v)).r)*step(0.,v)*step(v,1.);'+
  'vec3 N=normalize(vec3(-g*1.05,1.));float l=max(dot(N,normalize(vec3(-.45,.62,.62))),0.);float sh=pow(l,2.2);'+
  'float w=.86+.14*sin(gl_FragCoord.x*1.9)*sin(gl_FragCoord.y*1.9);float gr=.80+.40*h(gl_FragCoord.xy*.71);'+
  'float pool=.13+1.12*smoothstep(.62,.04,abs(p.y-.52+.12*sin(p.x*1.3+1.)))*(.35+.65*smoothstep(.2,.75,n(p*.95+vec2(2.3,t*.03))));'+
  'vec3 cl=vec3(.085,.085,.09)*(sh*1.9+.12);vec3 ye=vec3(.80,.67,.02)*(sh*1.25+.10);'+
  'vec3 o=mix(cl,ye,ink)*w*gr*pool;gl_FragColor=vec4(pow(o,vec3(.92)),1.);}';
  var sh=function(k,x){var o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);return o};
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var L=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,P);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  var U=function(k){return gl.getUniformLocation(pr,k)},ur=U('r'),ut=U('t'),um=U('m');
  var mx=1,my=.5,mz=0,tx=1,ty=.5,tz=0,on=false,last=0,T=20,lost=false;
  var size=function(){var d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.max(1,box.clientWidth*d);cv.height=Math.max(1,box.clientHeight*d);gl.viewport(0,0,cv.width,cv.height)};
  var draw=function(){if(lost)return;gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,T);gl.uniform3f(um,mx,my,mz);gl.drawArrays(gl.TRIANGLES,0,3)};
  var tick=function(now){if(!on||lost)return;requestAnimationFrame(tick);if(now-last<30)return;var dt=Math.min(.1,(now-last)/1000);last=now;T+=dt;mx+=(tx-mx)*.12;my+=(ty-my)*.12;mz+=(tz-mz)*.07;draw()};
  size();draw();cv.classList.add('on');
  addEventListener('resize',function(){size();draw()});
  cv.addEventListener('webglcontextlost',function(){lost=true;cv.classList.remove('on')});
  if(calm||!('IntersectionObserver' in window))return;
  box.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var b=box.getBoundingClientRect();tx=(e.clientX-b.left)/b.height;ty=1-(e.clientY-b.top)/b.height;if(mz<.02){mx=tx;my=ty}tz=1});
  box.addEventListener('pointerleave',function(){tz=0});
  new IntersectionObserver(function(es){var v=es[es.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false}).observe(box);
})();
