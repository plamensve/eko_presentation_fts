// One continuous ribbon of parallel contours, behind the cards only.
(async()=>{
 const host=document.querySelector('#intro .hero-art'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!host||motion.matches)return;
 let renderer;
 try{
 const T=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js');
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.domElement.className='energy-canvas';renderer.domElement.setAttribute('aria-hidden','true');host.prepend(renderer.domElement);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100);camera.position.z=10;
 const group=new T.Group();scene.add(group);
 for(let i=0;i<5;i++){
 const points=[];for(let j=0;j<=96;j++){const a=-.42+j*1.95/96,r=1.65+i*.15;points.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,0))}
 const line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:i===3?0xe8c27d:0x79d5d0,transparent:true,opacity:i===3?.36:.23}));group.add(line);
 }
 let visible=true,frame=0,lost=false;
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h||lost)return;const a=w/h;camera.left=-a*2.7;camera.right=a*2.7;camera.top=2.7;camera.bottom=-2.7;camera.updateProjectionMatrix();renderer.setSize(w,h,false);group.position.set(-.1,-.2,0);renderer.render(scene,camera)}
 function tick(t){frame=0;if(!visible||document.hidden||motion.matches||lost)return;group.rotation.z=.1+Math.sin(t*.00028)*.10;renderer.render(scene,camera);frame=requestAnimationFrame(tick)}
 function sync(){if(frame)cancelAnimationFrame(frame);frame=0;if(visible&&!document.hidden&&!motion.matches&&!lost)frame=requestAnimationFrame(tick)}
 new ResizeObserver(resize).observe(host);new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(host);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;sync();renderer.domElement.remove()},{once:true});resize();sync();
 }catch(e){if(renderer){renderer.domElement.remove();renderer.dispose()}}
})();