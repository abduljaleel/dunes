'use strict';
// Atlas renderer: bake the view and the sun into a lookup table. Only longitude,
// weather and the moons need to move each frame. No GPU or external API required.
const mountOrbit = (() => {
 const tau = Math.PI * 2;
 const clamp = (x, a=0, b=1) => Math.min(b,Math.max(a,x));
 const palettes = [
  // atmospheric scattering, cloud tint, city lights, sea reflection, initial longitude
  [[255,168,89], [255,213,151], false, false, .6],
  [[89,170,255], [252,253,255], false, true, .1],
  [[206,155,122], [163,151,134], true, false, .24],
  [[141,218,248], [255,250,231], true, true, .8],
  [[255,114,70], [255,212,182], false, false, .63],
  [[101,234,216], [225,250,246], true, true, .42],
  [[167,161,255], [244,235,255], false, true, .7]
 ];
 function projection(ctx,size,width,tilt){
  const image=ctx.createImageData(size,size), pixels=image.data;
  const uv=new Int32Array(size*size), fraction=new Float32Array(size*size), light=new Float32Array(size*size*4);
  const ca=Math.cos(tilt),sa=Math.sin(tilt),half=width/2;
  const rows=[];
  for(let row=0; row<size; row++){
   const y=1-(2*row+1)/size;
   const edge=Math.round((1-Math.sqrt(1-y*y))*size/2);
   const end=(row+1)*size-edge;
   rows.push([row*size+edge,end]);
   for(let p=row*size+edge; p<end; p++){
    const x=(2*(p%size)+1)/size-1, z=Math.sqrt(Math.max(0,1-x*x-y*y));
    const v=clamp(.5-Math.asin(clamp(y*ca-x*sa,-1,1))/Math.PI);
    // Pack the row and longitude separately for fast, seamless wrapping.
    const u=(.5+Math.atan2(x*ca+y*sa,z)/tau)*width;
    fraction[p]=u-Math.floor(u);
    uv[p]=(clamp(Math.floor(v*half),1,half-2)<<16) | Math.floor(u);
    const sun=-.744*x+.394*y+.539*z, day=clamp((sun+.105)*5.3);
    const i=p*4;
    light[i]=.048+.025*z+day*day*(3-2*day)*(.37+.64*Math.sqrt(Math.max(0,sun+.025)));
    light[i+1]=Math.pow(1-z,3.8)*(.08+.87*clamp(sun+.28))+Math.pow(1-z,1.3)*.086*day;
    light[i+2]=Math.pow(Math.max(0,-.424*x+.225*y+.877*z),54);
    light[i+3]=1-day;
    pixels[i+3]=255;
   }
  }
  return {image,pixels,uv,fraction,light,rows};
 }
 function shade(sphere,texture,world,longitude,wind){
  const {pixels,uv,fraction,light,rows}=sphere, {width:w, data:tex}=texture;
  const [air,cloud,cities,ocean,start]=palettes[world];
  const offset=((start+longitude)%1+1)%1*w;
  const weather=((start+longitude+wind)%1+1)%1*w;
  const scale=cities?1/106:1/250;
  const bottom=w*w/2;
  for(const [first,end] of rows){
   for(let p=first;p<end;p++){
    const i=p*4, u=uv[p]&65535, row=(uv[p]>>16)*w;
    const shift=offset+fraction[p],cloudShift=weather+fraction[p];
    const x=(u+Math.floor(shift))%w, cx=(u+Math.floor(cloudShift))%w;
    const f=shift-Math.floor(shift),g=cloudShift-Math.floor(cloudShift);
    const a=4*(row+x), a2=x+1===w?a+4-4*w:a+4, b=4*(row+bottom+cx)+1;
    const vapor=(tex[b]+(tex[cx+1===w?b+4-4*w:b+4]-tex[b])*g)*scale;
    const shadow=tex[b-4*w-8]*scale;
    const surface=(1-vapor)*(1-.32*shadow)*light[i];
    const white=vapor*Math.min(1.09,light[i]*1.17+.046);
    const flare=ocean && tex[a+2]>tex[a]+18 ? light[i+2]*surface*122 : 0;
    const lamps=cities?Math.max(0,tex[4*bottom+a]-tex[4*bottom+a+1]-7)*1.6*light[i+3]*(1-vapor*.6):0;
    const halo=light[i+1];
    pixels[i]  =(tex[a]+(tex[a2]-tex[a])*f)*surface+cloud[0]*white+air[0]*halo+flare+lamps+1;
    pixels[i+1]=(tex[a+1]+(tex[a2+1]-tex[a+1])*f)*surface+cloud[1]*white+air[1]*halo+flare+lamps*.53+2;
    pixels[i+2]=(tex[a+2]+(tex[a2+2]-tex[a+2])*f)*surface+cloud[2]*white+air[2]*halo+flare+lamps*.16+6;
   }
  }
 }
 async function textureFor(id){
  const img=new Image();img.src=`plates/${id}-globe.webp`;
  await img.decode();
  const c=document.createElement('canvas'),size=c.width=c.height=img.naturalWidth;
  const context=c.getContext('2d',{willReadFrequently:true});
  context.drawImage(img,0,0);
  return context.getImageData(0,0,size,size);
 }
 return function mount(root,worlds,initial){
  const canvas=root.querySelector('canvas'), ctx=canvas.getContext('2d');
  const motion=root.querySelector('.orbitMotion'),zoom=root.querySelector('.orbitZoom');
  const moons=[...root.querySelectorAll('.companion')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let world,texture,sphere,angle=0,seconds=0,wind=0,drag,velocity=0;
  let paused=reduced.matches,visible=true,last=0,raf=0,version=0,disposed=false;
  const signal=new AbortController();
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:signal.signal});
  const focused=()=>root.querySelector('[data-guide=planet][aria-pressed=true]');
  function updateMotion(){
   root.classList.toggle('still',paused||!visible||document.hidden);
   motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');
   motion.querySelector('span').textContent=paused?'Play':'Pause';
   last=0; request();
  }
  function request(){
   if(!raf&&!disposed&&visible&&!document.hidden)raf=requestAnimationFrame(frame);
  }
  function frame(now){
   raf=0;
   if(disposed||!visible||document.hidden)return;
   const running=!paused&&!drag;
   if(running&&last&&now-last<32){ request();return }
   const dt=running&&last?Math.min(.065,(now-last)/1000):0;
   last=now;
   seconds+=dt;angle+=dt*(1/38+velocity);wind+=dt/98;velocity*=Math.exp(-4.2*dt);
   if(texture){
    if(!sphere){
     const size=clamp(Math.round(canvas.clientWidth*devicePixelRatio*1.25),240,560);
     canvas.width=canvas.height=size;
     sphere=projection(ctx,size,texture.width,[.17,-.28,.05,.22,-.12,.34,-.21][world]);
    }
    shade(sphere,texture,world,angle,wind);
    ctx.putImageData(sphere.image,0,0);
    canvas.hidden=false;
   }
   if(!world) moons.forEach((m,j)=>{
    const t=seconds*tau/(j?22:14)+(j?3.62:.69),x=Math.cos(t)*(j?63:68);
    const y=Math.sin(t)*(j?39:28)+x*(j?.39:-.32);
    m.style.left=(50+x)+'%';m.style.top=(50+y)+'%';
    m.style.zIndex=Math.sin(t)<0?'0':'3';
    m.style.transform=`translate(-50%,-50%) scale(${1+.23*Math.sin(t)})`;
   });
   if(running)request();
  }
  function show(n){
   if(world===n)return;
   const ticket=++version;
   world=n;angle=wind=velocity=0;texture=sphere=drag=null;
   root.classList.remove('spinning');
   const focus=focused();focus.append(canvas,...moons);canvas.hidden=true;
   moons.forEach(m=>m.hidden=n!==0);
   root.style.setProperty('--air',palettes[n][0].join(' '));
   request();
   root.classList.remove('flat');
   if(!ctx)root.classList.add('flat');
   if(ctx)textureFor(worlds[n][0]).then(img=>{
    if(ticket!==version||disposed)return;
    texture=img;request();
   }).catch(()=>{if(ticket===version&&!disposed)root.classList.add('flat')}); // Leave the pre-rendered globe in place if offline.
  }
  function enlarge(){
   const big=root.classList.toggle('closeOrbit');
   zoom.setAttribute('aria-label',big?'Show all worlds':'Zoom in');
   zoom.querySelector('span').textContent=big?'Map':'Zoom';
   for(const b of root.querySelectorAll('[data-guide=planet]'))b.inert=big&&b!==focused();
   sphere=null;request();
  }
  listen(motion,'click',()=>{paused=!paused;velocity=0;updateMotion()});
  listen(zoom,'click',enlarge);
  listen(reduced,'change',()=>{paused=reduced.matches;velocity=0;updateMotion()});
  listen(document,'visibilitychange',updateMotion);
  listen(root,'keydown',e=>{
   if(e.key==='Escape'&&root.classList.contains('closeOrbit')){enlarge();zoom.focus();return}
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   if(e.target!==focused())return;
   e.preventDefault();angle+=(e.key==='ArrowRight'?-1:1)/32;velocity=0;request();
  });
  listen(root,'pointerdown',e=>{
   const target=focused();
   if(!e.isPrimary||e.button!==0||!target.contains(e.target))return;
   target.setPointerCapture(e.pointerId);
   drag={x:e.clientX,time:e.timeStamp,width:target.clientWidth,id:e.pointerId};
   velocity=0;root.classList.add('spinning');
  });
  listen(root,'pointermove',e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=(drag.x-e.clientX)/drag.width*.42;
   velocity=clamp(dx*1000/Math.max(10,e.timeStamp-drag.time),-.53,.53);
   angle+=dx;drag.x=e.clientX;drag.time=e.timeStamp;request();
  });
  listen(root,'lostpointercapture',e=>{
   if(drag?.id!==e.pointerId)return;
   if(paused||reduced.matches||e.timeStamp-drag.time>85)velocity=0;
   drag=null;root.classList.remove('spinning');last=0;request();
  });
  listen(root,'transitionend',e=>{
   if(e.target===focused()&&e.propertyName==='width'){sphere=null;request()}
  });
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateMotion()});
  const resize=new ResizeObserver(()=>{sphere=null;request()});
  observer.observe(root);resize.observe(root);
  show(initial);updateMotion();
  return {show(n){
   if(root.classList.contains('closeOrbit'))enlarge();
   show(n);
  },destroy(){
   disposed=true;observer.disconnect();resize.disconnect();signal.abort();cancelAnimationFrame(raf);
  }};
 };
})();
