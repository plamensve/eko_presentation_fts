// Decorative WebGL layer; static SVG remains when WebGL or CDN is unavailable.
(async () => {
 const intro=document.querySelector('#intro');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!intro||motion.matches)return;
 let renderer;
 try {
 const T=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js');
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.domElement.className='energy-canvas';
 renderer.domElement.setAttribute('aria-hidden','true');
 intro.prepend(renderer.domElement);
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(42,1,.1,100);
 camera.position.z=15;
 const group=new T.Group();scene.add(group);
 for(let i=0;i<5;i++){
 const mesh=new T.LineLoop(new T.BufferGeometry().setFromPoints(Array.from({length:96},(_,j)=>{const a=j*Math.PI*2/96,r=2.1+i*.48;return new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,0)})),new T.LineBasicMaterial({color:i===2?0xe8c27d:0x79d5d0,transparent:true,opacity:i===2?.35:.19}));
 mesh.rotation.x=.45+i*.14;mesh.rotation.y=.35+i*.09;group.add(mesh);
 }
 const points=[];for(let i=0;i<100;i++){const a=i*2.399963,r=2.2+(i%17)*.13;points.push(Math.cos(a)*r,Math.sin(a)*r,Math.sin(i)*1.3)}
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
 group.add(new T.Points(geometry,new T.PointsMaterial({color:0xb4e9e5,size:.045,transparent:true,opacity:.65})));
 let visible=true,frame=0;
 function resize(){const w=intro.clientWidth,h=intro.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);group.position.x=w<800?0:camera.aspect*2.2;group.position.y=w<800?-1.5:0;renderer.render(scene,camera)}
 function tick(t){frame=0;if(!visible||document.hidden||motion.matches)return;group.rotation.y=Math.sin(t*.00022)*.35;group.rotation.z=t*.000065;renderer.render(scene,camera);frame=requestAnimationFrame(tick)}
 function sync(){if(frame)cancelAnimationFrame(frame);frame=0;if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick)}
 new ResizeObserver(resize).observe(intro);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(intro);
 document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();visible=false;sync();renderer.domElement.remove()},{once:true});
 resize();sync();
 }catch(e){if(renderer){renderer.domElement.remove();renderer.dispose()} }
})();