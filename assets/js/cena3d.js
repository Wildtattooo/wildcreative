/* =====================================================================
   WILD · cena 3D do topo (Three.js)
   Uma forma orgânica colorida que ondula e segue o rato,
   rodeada de pequenas formas a flutuar.
   Cores: preto, branco e bege — muda os valores em CORES se quiseres outras.
   ===================================================================== */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const CORES = { preto: "#111111", branco: "#FFFFFF", bege: "#E8DFC9", areia: "#CBBE9F" };

const canvas = document.getElementById("cena");
const hero = document.querySelector(".hero");
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pequeno = matchMedia("(max-width: 860px)").matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (e) { canvas.remove(); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, pequeno ? 1.5 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
camera.position.set(0, 0, 9);

/* ---------- forma principal (shader) ---------- */
const noise = /* glsl */`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const uniforms = {
  uTime: { value: 0 }, uAmp: { value: .3 }, uMouse: { value: new THREE.Vector2() },
  cA: { value: new THREE.Color(CORES.branco) }, cB: { value: new THREE.Color(CORES.bege) },
  cC: { value: new THREE.Color(CORES.preto) }, cD: { value: new THREE.Color(CORES.branco) }
};

const blobMat = new THREE.ShaderMaterial({
  uniforms,
  vertexShader: noise + /* glsl */`
    uniform float uTime; uniform float uAmp; uniform vec2 uMouse;
    varying vec3 vPos; varying vec3 vView; varying float vN;
    void main(){
      vec3 p = position;
      float n = snoise(p*.9 + vec3(uTime*.3, uTime*.18, 0.) + vec3(uMouse*.5, 0.));
      float n2 = snoise(p*1.7 - uTime*.2)*.18;
      vN = n;
      p += normal * (n + n2) * uAmp;
      vec4 mv = modelViewMatrix * vec4(p,1.);
      vPos = (modelMatrix*vec4(p,1.)).xyz; vView = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 cA; uniform vec3 cB; uniform vec3 cC; uniform vec3 cD; uniform float uTime;
    varying vec3 vPos; varying vec3 vView; varying float vN;
    void main(){
      vec3 nrm = normalize(cross(dFdx(vPos), dFdy(vPos)));
      vec3 v = normalize(vView);
      vec3 L = normalize(vec3(-.6,.8,.9));
      float dif = clamp(dot(nrm,L)*.5+.5,0.,1.);
      float t = smoothstep(-.6,.8,nrm.y + vN*.6);
      vec3 col = mix(cA, cB, t);
      col = mix(col, cC, smoothstep(.55,1.1,-nrm.x*.7 - nrm.y*.5)*.8);
      col *= .55 + .55*dif;
      float fres = pow(1.-max(dot(nrm,v),0.),2.5);
      col = mix(col, cD, fres*.55);
      vec3 H = normalize(L+v);
      col += pow(max(dot(nrm,H),0.),60.)*.6;
      gl_FragColor = vec4(col,1.);
    }`
});
blobMat.extensions = { derivatives: true };

const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, pequeno ? 48 : 96), blobMat);
scene.add(blob);

/* ---------- formas pequenas ---------- */
scene.add(new THREE.HemisphereLight("#ffffff", CORES.areia, 1.4));
const sol = new THREE.DirectionalLight("#ffffff", 2.2); sol.position.set(-3, 4, 5); scene.add(sol);

const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .35, metalness: .05 });
const formas = [
  { m: new THREE.Mesh(new THREE.TorusGeometry(.45, .17, 32, 80), mat(CORES.preto)), p: [-2.7, 1.3, .3] },
  { m: new THREE.Mesh(new THREE.SphereGeometry(.32, 48, 48), mat(CORES.branco)), p: [2.5, -1.2, .8] },
  { m: new THREE.Mesh(new THREE.TorusKnotGeometry(.28, .1, 120, 16), mat(CORES.areia)), p: [2.3, 1.5, -.4] },
  { m: new THREE.Mesh(new THREE.CapsuleGeometry(.16, .5, 12, 24), mat(CORES.preto)), p: [-2.2, -1.5, .6] }
];
formas.forEach((f, i) => { f.m.position.set(...f.p); f.base = f.p; f.fase = i * 1.7; scene.add(f.m); });

const anel = new THREE.Mesh(new THREE.TorusGeometry(2.15, .015, 8, 200), new THREE.MeshBasicMaterial({ color: CORES.preto, transparent: true, opacity: .35 }));
anel.rotation.x = 1.2; scene.add(anel);

/* ---------- tamanho ---------- */
function ajustar() {
  const w = hero.clientWidth, h = hero.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  const s = Math.min(1, w / h * .85);
  scene.scale.setScalar(pequeno ? s * 1.05 : Math.max(.75, s));
  scene.position.y = pequeno ? .55 : .35;
}
ajustar(); addEventListener("resize", ajustar);

/* ---------- rato ---------- */
const rato = new THREE.Vector2(), alvo = new THREE.Vector2();
let energia = 0;
addEventListener("pointermove", e => {
  const nx = e.clientX / innerWidth * 2 - 1, ny = -(e.clientY / innerHeight * 2 - 1);
  energia = Math.min(1, energia + Math.hypot(nx - alvo.x, ny - alvo.y) * 1.5);
  alvo.set(nx, ny);
}, { passive: true });

/* ---------- animação ---------- */
const relogio = new THREE.Clock();
let visivel = true;
new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel && !calmo) loop(); }).observe(hero);

function desenhar(t) {
  rato.lerp(alvo, .06);
  energia *= .95;
  uniforms.uTime.value = t;
  uniforms.uMouse.value.copy(rato);
  uniforms.uAmp.value = .3 + energia * .12;

  blob.rotation.y = t * .15 + rato.x * .6;
  blob.rotation.x = -rato.y * .4;
  blob.position.x = rato.x * .35; blob.position.y = rato.y * .25;

  anel.rotation.z = t * .2; anel.rotation.y = rato.x * .3;

  formas.forEach(f => {
    f.m.position.x = f.base[0] + rato.x * .5 * (f.base[2] + 1);
    f.m.position.y = f.base[1] + Math.sin(t + f.fase) * .18 + rato.y * .3;
    f.m.rotation.x = t * .6 + f.fase; f.m.rotation.y = t * .4;
  });

  // ao descer a página a forma sobe e encolhe
  const p = Math.min(1, scrollY / hero.clientHeight);
  scene.rotation.z = p * .3;
  camera.position.z = 9 + p * 3;

  renderer.render(scene, camera);
}

let aCorrer = false;
function loop() {
  if (aCorrer) return;
  aCorrer = true;
  const passo = () => {
    if (!visivel) { aCorrer = false; return; }
    desenhar(relogio.getElapsedTime());
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

if (calmo) desenhar(1.5); else loop();
