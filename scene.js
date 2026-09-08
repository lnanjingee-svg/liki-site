import * as THREE from './assets/vendor/three.module.js';

const host = document.querySelector('.field-canvas');
const field = host.parentElement;
const links = [...field.querySelectorAll('.field-nodes a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches) start();

function start() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); } catch { return; }
  host.append(renderer.domElement);
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.1,100);
  camera.position.z = 20;
  scene.add(new THREE.HemisphereLight(0xffffff,0x687264,3));
  const light = new THREE.DirectionalLight(0xffffff,3); light.position.set(-3,5,10); scene.add(light);
  const pointer = new THREE.Vector2(100,100);
  const uniforms = {time:{value:0}, pointer:{value:pointer}, paper:{value:null}, strength:{value:0}};
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1,1,48,48),new THREE.ShaderMaterial({
    uniforms, transparent:true,
    vertexShader:`varying vec2 vUv; uniform float time; uniform vec2 pointer; uniform float strength; void main(){vUv=uv; vec3 p=position; float d=distance(uv,pointer); p.z+=sin(d*24.-time*1.5)*exp(-d*5.)*.25*strength; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec2 vUv; uniform sampler2D paper; uniform float time; uniform vec2 pointer; uniform float strength; void main(){float d=distance(vUv,pointer); float ripple=cos(d*30.-time*1.8)*exp(-d*7.)*strength; vec2 uv=vUv+vec2(ripple*.006); vec3 c=texture2D(paper,uv).rgb; c=mix(vec3(.93,.95,.92),c,.25); c+=ripple*.035; gl_FragColor=vec4(c,1.);}`
  }));
  sheet.position.z=-2; scene.add(sheet);
  new THREE.TextureLoader().load('./assets/materials/paper.png',texture=>{ uniforms.paper.value=texture; render(); });
  const colors=[0xe84b36,0x305bea,0xc3aa14,0x252b26];
  const ropes=colors.map(color=>{
    const geometry=new THREE.BufferGeometry();
    const line=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.42,metalness:.15})); scene.add(line); return line;
  });
  const knots=colors.map(color=>{const mesh=new THREE.Mesh(new THREE.TorusGeometry(.14,.045,10,40),new THREE.MeshStandardMaterial({color,roughness:.3,metalness:.25})); scene.add(mesh); return mesh;});
  let width=1,height=1,visible=true,frame=0,last=0,inside=false;
  const anchors=[];
  function resize(){
    width=field.clientWidth; height=field.clientHeight;
    renderer.setSize(width,height,false); camera.left=-width/100; camera.right=width/100; camera.top=height/100; camera.bottom=-height/100; camera.updateProjectionMatrix();
    sheet.scale.set(width/50,height/50,1);
    const box=field.getBoundingClientRect();
    links.forEach((link,i)=>{const r=link.getBoundingClientRect(); anchors[i]=new THREE.Vector3((r.left-box.left-width/2)/50,(height/2-(r.top-box.top))/50,0);});
    render();
  }
  function render(){
    const t=uniforms.time.value;
    ropes.forEach((rope,i)=>{
      const a=anchors[i]; if(!a)return;
      const b=anchors[(i+1)%4];
      const points=[];
      for(let j=0;j<=24;j++){
        const u=j/24; const x=THREE.MathUtils.lerp(a.x,b.x,u); const y=THREE.MathUtils.lerp(a.y,b.y,u)+Math.sin(u*Math.PI)*(i%2?2:-2);
        const px=(pointer.x-.5)*width/50, py=(pointer.y-.5)*height/50;
        const influence=Math.exp(-((x-px)**2+(y-py)**2)/5)*uniforms.strength.value;
        points.push(new THREE.Vector3(x+Math.sin(u*Math.PI)*Math.sin(t*.7+i)*.2,y+influence*.8,Math.sin(u*Math.PI*2+t*.5)*.4));
      }
      rope.geometry.dispose();
      rope.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),48,.027,6,false);
      knots[i].position.copy(a); knots[i].rotation.set(Math.sin(t*.4+i)*.4,t*.2,0);
    });
    renderer.render(scene,camera);
  }
  function tick(now){frame=0;if(!visible||document.hidden||reduced.matches)return;if(now-last>32){uniforms.time.value+=Math.min((now-last)/1000,.05);last=now;uniforms.strength.value+=(Number(inside)-uniforms.strength.value)*.04;render();}frame=requestAnimationFrame(tick);}
  function resume(){if(!frame&&visible&&!document.hidden&&!reduced.matches){last=performance.now();frame=requestAnimationFrame(tick);}}
  field.addEventListener('pointermove',e=>{const r=field.getBoundingClientRect();pointer.set((e.clientX-r.left)/width,1-(e.clientY-r.top)/height);inside=true;});
  field.addEventListener('pointerleave',()=>{inside=false;});
  new ResizeObserver(resize).observe(field);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;resume();}).observe(field);
  document.addEventListener('visibilitychange',resume);
  reduced.addEventListener('change',()=>{renderer.domElement.hidden=reduced.matches;resume();});
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);renderer.domElement.hidden=true;});
  resize();resume();
}
