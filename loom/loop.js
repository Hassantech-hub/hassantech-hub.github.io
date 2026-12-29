'use strict';
const canvas = document.querySelector('canvas');
const gl = canvas.getContext('webgl', {alpha:false, antialias:true});
function fallback() {
  canvas.hidden = document.querySelector('#controls').hidden = true;
  document.querySelector('img').hidden = false;
  document.querySelector('figcaption').textContent = 'Static preview · WebGL unavailable';
}
if (!gl) fallback();
else {
  try { init(); } catch (error) { fallback(); console.error(error); }
}
function init() {
  const program = gl.createProgram();
  function shader(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec2 uv;
    uniform vec2 angle;
    uniform float turns,ribs;
    varying vec3 normal;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 point(vec2 t){
      float a=t.x;
      vec2 section=rot(a*turns*.5)*vec2(.415*cos(t.y),.155*sin(t.y));
      section*=1.+.036*cos(a*ribs);
      vec3 p=vec3((.87+section.x)*vec2(cos(a),sin(a)),section.y+.105*sin(3.*a));
      p.yz=rot(angle.x)*p.yz;
      p.xz=rot(angle.y)*p.xz;
      return p;
    }
    void main(){
      vec2 d=vec2(.001,0.);
      normal=normalize(cross(point(uv+d)-point(uv-d),point(uv+d.yx)-point(uv-d.yx)));
      vec3 p=point(uv);
      gl_Position=vec4(p.xy*.735,-p.z*.42,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    uniform vec3 tint;
    varying vec3 normal;
    void main(){
      vec3 n=normalize(normal);
      vec3 r=reflect(vec3(0.,0.,-1.),n);
      float light=.43+.36*n.y-.15*n.x;
      float strip=pow(max(0.,1.-abs(r.y-.48)),12.);
      float edge=pow(1.-abs(n.z),3.);
      vec3 c=tint*(light+.43*max(0.,r.x))+.07+vec3(.8,.87,1.)*(strip*.68+edge*.46);
      gl_FragColor=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  // Join successive rings with degenerate triangles so the surface needs one draw call.
  const mesh=[], N=960, M=40, tau=2*Math.PI;
  for(let i=0;i<N;i++){
    if(i) mesh.push(i*tau/N,tau,i*tau/N,0);
    for(let j=0;j<=M;j++)mesh.push(i*tau/N,j*tau/M,(i+1)*tau/N,j*tau/M);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh),gl.STATIC_DRAW);
  const attr=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(245/255,243/255,239/255,1);
  const loc=name=>gl.getUniformLocation(program,name);
  const angle=loc('angle'), tint=loc('tint');
  const colors=[[.08,.30,1.1],[1.1,.44,.16],[.38,.4,.45]];
  const buttons=[...document.querySelectorAll('.choices button')];
  const sliders=[...document.querySelectorAll('input')];
  const motion=document.querySelector('#motion'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let x,y,play,drag,frame,last;
  function render(now){
    frame=0;
    if(play&&!drag) y+=Math.min(50,now-last)*.00032;
    last=now;
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(angle,x,y);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,mesh.length/2);
    if(play&&!drag) draw();
  }
  function draw(){if(!frame&&!document.hidden)frame=requestAnimationFrame(render);}
  function toggle(active){
    play=active;
    motion.textContent=play?'Pause rotation':'Start rotation';
    last=performance.now();
    draw();
  }
  function finish(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    gl.uniform3fv(tint,colors[i]);draw();
  }
  buttons.forEach((b,i)=>b.onclick=()=>finish(i));
  for(const s of sliders)s.oninput=()=>{
    s.previousElementSibling.querySelector('output').value=s.value;
    gl.uniform1f(loc(s.id),Number(s.value));draw();
  };
  function reset(){
    x=.48;y=-.31;finish(0);
    for(const s of sliders){s.value=s.defaultValue;s.oninput();}
    toggle(!reduced.matches);
  }
  document.querySelector('#reset').onclick=reset;
  motion.onclick=()=>toggle(!play);
  reduced.onchange=()=>{if(reduced.matches)toggle(false)};
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];};
  canvas.onpointermove=e=>{
    if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
    x+=(e.clientY-drag[1])*.009;y+=(e.clientX-drag[0])*.009;
    drag=[e.clientX,e.clientY];draw();
  };
  canvas.onlostpointercapture=()=>{drag=null;draw()};
  canvas.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();x+=.12*((e.key==='ArrowDown')-(e.key==='ArrowUp'));
    y+=.12*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));draw();
  };
  new ResizeObserver(()=>{
    canvas.width=canvas.height=Math.min(1440,Math.round(canvas.clientWidth*devicePixelRatio));
    gl.viewport(0,0,canvas.width,canvas.height);draw();
  }).observe(canvas);
  document.addEventListener('visibilitychange',draw);
  canvas.addEventListener('webglcontextlost',fallback);
  reset();
}
