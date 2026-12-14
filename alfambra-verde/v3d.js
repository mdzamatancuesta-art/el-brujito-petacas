window.ALF3D=function(host,qs){host.innerHTML=' <header><h1>Purera Alfambra Verde · una sola pieza</h1><p>Vitola de muestra: Robusto 50 × 124 · 5 puros · funda y dos puertas con diseño</p></header> <div class="bar" id="bar"><button type="button" data-a="open" aria-pressed="false">Abrir</button><button type="button" data-a="win" aria-pressed="true">Ventana</button><button type="button" data-a="flat" aria-pressed="false">Troquel</button><button type="button" data-a="spin" aria-pressed="true">Girar</button></div> <div class="stage" id="stage"><div class="state" id="state">Caja abierta</div><div class="hint">Arrastra para girar · rueda para acercar</div></div> <div class="ctl">   <div>     <div class="row" id="opts"><span class="lab">Cierre</span>       <button data-o="A" aria-pressed="false">A · Lengüeta</button>       <button data-o="B" aria-pressed="false">B · Faldón</button>       <button data-o="C" aria-pressed="false">C · Cofre diagonal</button>       <button data-o="F" aria-pressed="true">Funda vertical</button>       <button data-o="P" aria-pressed="false">Dos puertas</button>       <button data-o="V" aria-pressed="false">Dos puertas vertical</button>       <button data-o="X" aria-pressed="false">Puertas al centro</button>     </div>     <div class="row" id="wins"><span class="lab">Ventana</span>       <button data-w="1" aria-pressed="true">Con ventana</button>       <button data-w="0" aria-pressed="false">Sin ventana</button>     </div>     <div class="row" id="go"><span class="lab">Ir a</span>       <button data-f="0">Troquel plano</button>       <button data-f="0.62">Caja abierta</button>       <button data-f="1">Caja cerrada</button>       <button id="play">▶ Ver plegado</button>     </div>     <span class="lab">Plegado</span>     <input type="range" id="f" min="0" max="1000" value="620" aria-label="Plegado">     <div class="ends"><span>Troquel plano</span><span>Caja cerrada</span></div>   </div>   <div class="note" id="note"></div> </div> ';

const L=127,D=102.2,H=22,GF=14;
const NOTES={
 R:['Funda vertical',['Los puros van de pie, en una fila de 5.','La solapa en arco baja por delante y entra por dentro del frontal.','La ventana redonda deja ver la anilla.']],
 A:['Cierre por lengüeta',['La bandeja se levanta: frontal, trasera y laterales.','Las solapas de pegado van por dentro de los laterales.','Los guardapolvos se doblan hacia dentro.','La tapa sale de la trasera y la lengüeta entra por dentro del frontal (uñero para abrir).']],
 B:['Cierre por faldón',['La bandeja se levanta igual que en A.','La tapa es un poco más grande y lleva faldón de 12 mm en frente y lados.','Las solapas del faldón frontal se pegan dentro de los faldones laterales.','Cierra por presión: el faldón abraza la caja por fuera.']],
 F:['Funda vertical (como la de piel)',['Los puros van de pie, en una fila de 5.','Los laterales salen de la trasera y el frontal se pega a ellos con dos solapas.','La base cierra abajo con dos solapas pegadas a los laterales.','La tapa sale de la trasera, la solapa baja por delante y la lengüeta entra en la ranura del frontal. La ventana va en la solapa, justo sobre la anilla.']],
 P:['Caja de dos puertas',['La bandeja se levanta: frontal, trasera y laterales, con 4 solapas de pegado.','De la trasera sale una puerta y del frontal la otra; la delantera es 14 mm más larga y monta sobre la trasera, así no queda ninguna rendija.','Se cierra primero la puerta trasera y luego la delantera.','La lengüeta de la puerta delantera entra en la ranura de la trasera. La ventana queda sobre las anillas, en el lado de la cabeza.']],
 X:['Puertas al centro',['Los puros van de pie, en una fila de 5.','Techo y base salen de la trasera y se pegan a los laterales con solapas.','Dos puertas salen de los laterales y cierran al centro con un corte escalonado.','La ventana redonda queda partida entre las dos puertas, justo sobre la anilla.','Se cierra primero la puerta A y luego la B: su lengüeta entra en la ranura de la A.']],
 V:['Dos puertas en vertical',['Los puros van de pie, en una fila de 5.','Techo y base salen de la trasera y se pegan a los laterales con solapas.','Las puertas salen de los laterales y abren hacia los lados, como un armario.','La puerta grande lleva la ventana sobre la anilla y la advertencia; monta 14 mm sobre la estrecha y su lengüeta entra en la ranura.']],
 C:['Cofre con laterales en diagonal',['La bandeja tiene frontal bajo (9 mm) y laterales en diagonal.','La tapa lleva frontal de 13 mm y laterales triangulares.','Al cerrar, 9 + 13 = 22 mm: la junta se ve en diagonal en los lados.','Una lengüeta del frontal de tapa entra por dentro del frontal y la sujeta.']]
};
const stage=host.querySelector('#'+'stage');
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
R.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(R.domElement);
const S=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(35,1,1,5000);cam.position.set(330,210,300);
const oc=new THREE.OrbitControls(cam,R.domElement);oc.target.set(L/2,10,10);oc.enableDamping=true;oc.enableZoom=false;oc.enablePan=false;oc.autoRotate=true;oc.autoRotateSpeed=1.2;R.domElement.addEventListener("pointerdown",()=>{oc.autoRotate=false;parent.postMessage({spin:false,o:opt},"*")});oc.update();
S.add(new THREE.HemisphereLight(0xffffff,0x8a8070,0.85));
const dl=new THREE.DirectionalLight(0xffffff,0.75);dl.position.set(200,400,250);S.add(dl);
const dl2=new THREE.DirectionalLight(0xffffff,0.25);dl2.position.set(-250,150,-200);S.add(dl2);
const ground=new THREE.Mesh(new THREE.CircleGeometry(420,64),new THREE.MeshLambertMaterial({color:0xd9d3c6,transparent:true,opacity:0.55}));ground.visible=false;
ground.rotation.x=-Math.PI/2;ground.position.set(L/2,-0.6,0);S.add(ground);
const mOut=new THREE.MeshStandardMaterial({color:0x1F3833,roughness:0.75,side:THREE.FrontSide});
const mIn=new THREE.MeshStandardMaterial({color:0xE4D9C3,roughness:0.95,side:THREE.BackSide});
const mGold=new THREE.MeshStandardMaterial({color:0xC9A463,metalness:0.7,roughness:0.35,side:THREE.FrontSide});
const mAce=new THREE.MeshPhysicalMaterial({color:0xdfeef0,transparent:true,opacity:0.12,roughness:0.05,side:THREE.DoubleSide,depthWrite:false});
const circ=(cx,cz,r)=>{const o=[];for(let i=0;i<64;i++){const a=i/64*2*Math.PI;o.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return o};
const oct=(cx,cz,w,h,c)=>{const x0=cx-w/2,x1=cx+w/2,z0=cz-h/2,z1=cz+h/2;return[[x0+c,z0],[x1-c,z0],[x1,z0+c],[x1,z1-c],[x1-c,z1],[x0+c,z1],[x0,z1-c],[x0,z0+c]]};
const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
const flapL=(xa,z0,z1,s,len=GF,ins=1.5,tp=5)=>[[xa,z0+ins],[xa+s*len,z0+ins+tp],[xa+s*len,z1-ins-tp*0.4],[xa,z1-ins]];
function shapeGeo(pts,holes,off){
  const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0]-off[0],p[1]-off[1]):sh.moveTo(p[0]-off[0],p[1]-off[1]));
  (holes||[]).forEach(hp=>{const h=new THREE.Path();hp.forEach((p,i)=>i?h.lineTo(p[0]-off[0],p[1]-off[1]):h.moveTo(p[0]-off[0],p[1]-off[1]));sh.holes.push(h)});
  const g=new THREE.ShapeGeometry(sh,24);g.rotateX(Math.PI/2);
  if(MAP){const pa=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<pa.count;i++){const X=pa.getX(i)+off[0],Z=pa.getZ(i)+off[1];uv.setXY(i,(MAP.C-X-MAP.minx)/MAP.tw,1-(Z+MAP.yoff)/MAP.th)}uv.needsUpdate=true}
  return g;
}
// node: {pts, holes, hinge:[x,z], axis, ang, r:[a,b], kids, deco}
const N=(pts,hinge,axis,ang,r,kids=[],extra={})=>Object.assign({pts,hinge,axis,ang,r,kids},extra);
let nodes=[],root=null,cigars=null,MAP=null,stickers=[];
const GX={"v": {"A": [[0.0, 0.0], [57.1, 0.0], [57.1, 14.25], [56.19, 13.89], [55.25, 13.59], [54.3, 13.35], [53.34, 13.17], [52.36, 13.05], [51.38, 13.0], [50.4, 13.02], [49.42, 13.09], [48.45, 13.24], [47.49, 13.44], [46.55, 13.71], [45.62, 14.04], [44.72, 14.42], [43.85, 14.87], [43.0, 15.37], [42.19, 15.93], [41.42, 16.54], [40.69, 17.2], [40.01, 17.9], [39.37, 18.65], [38.79, 19.43], [38.25, 20.26], [37.77, 21.11], [37.35, 22.0], [36.99, 22.91], [36.69, 23.85], [36.45, 24.8], [36.27, 25.76], [36.15, 26.74], [36.1, 27.72], [36.12, 28.7], [36.19, 29.68], [36.34, 30.65], [36.54, 31.61], [36.81, 32.55], [37.14, 33.48], [37.52, 34.38], [37.97, 35.25], [38.47, 36.1], [39.03, 36.91], [39.64, 37.68], [40.3, 38.41], [41.0, 39.09], [41.75, 39.73], [42.53, 40.31], [43.36, 40.85], [44.21, 41.33], [45.1, 41.75], [45.1, 63.3], [92.2, 63.3], [92.2, 127.0], [0.0, 127.0]], "B": [[102.2, 0.0], [57.5, 0.0], [57.5, 14.43], [57.51, 14.44], [57.73, 14.55], [57.95, 14.66], [58.17, 14.77], [58.39, 14.89], [58.6, 15.01], [58.81, 15.13], [59.02, 15.26], [59.23, 15.39], [59.43, 15.53], [59.64, 15.67], [59.84, 15.81], [60.04, 15.95], [60.23, 16.1], [60.42, 16.25], [60.62, 16.4], [60.8, 16.56], [60.99, 16.72], [61.17, 16.89], [61.35, 17.05], [61.53, 17.22], [61.71, 17.39], [61.88, 17.57], [62.05, 17.75], [62.21, 17.93], [62.38, 18.11], [62.54, 18.3], [62.7, 18.48], [62.85, 18.68], [63.0, 18.87], [63.15, 19.06], [63.29, 19.26], [63.43, 19.46], [63.57, 19.67], [63.71, 19.87], [63.84, 20.08], [63.97, 20.29], [64.09, 20.5], [64.21, 20.71], [64.33, 20.93], [64.44, 21.15], [64.55, 21.37], [64.66, 21.59], [64.76, 21.81], [64.86, 22.03], [64.96, 22.26], [65.05, 22.49], [65.14, 22.72], [65.22, 22.95], [65.3, 23.18], [65.38, 23.41], [65.45, 23.65], [65.52, 23.88], [65.59, 24.12], [65.65, 24.36], [65.71, 24.59], [65.76, 24.83], [65.81, 25.07], [65.86, 25.31], [65.9, 25.56], [65.94, 25.8], [65.97, 26.04], [66.0, 26.29], [66.03, 26.53], [66.05, 26.77], [66.07, 27.02], [66.08, 27.26], [66.09, 27.51], [66.1, 27.75], [66.1, 28.0], [66.1, 28.25], [66.09, 28.49], [66.08, 28.74], [66.07, 28.98], [66.05, 29.23], [66.03, 29.47], [66.0, 29.71], [65.97, 29.96], [65.94, 30.2], [65.9, 30.44], [65.86, 30.69], [65.81, 30.93], [65.76, 31.17], [65.71, 31.41], [65.65, 31.64], [65.59, 31.88], [65.52, 32.12], [65.45, 32.35], [65.38, 32.59], [65.3, 32.82], [65.22, 33.05], [65.14, 33.28], [65.05, 33.51], [64.96, 33.74], [64.86, 33.97], [64.76, 34.19], [64.66, 34.41], [64.55, 34.63], [64.44, 34.85], [64.33, 35.07], [64.21, 35.29], [64.09, 35.5], [63.97, 35.71], [63.84, 35.92], [63.71, 36.13], [63.57, 36.33], [63.43, 36.54], [63.29, 36.74], [63.15, 36.94], [63.0, 37.13], [62.85, 37.32], [62.7, 37.52], [62.54, 37.7], [62.38, 37.89], [62.21, 38.07], [62.05, 38.25], [61.88, 38.43], [61.71, 38.61], [61.53, 38.78], [61.35, 38.95], [61.17, 39.11], [60.99, 39.28], [60.8, 39.44], [60.62, 39.6], [60.42, 39.75], [60.23, 39.9], [60.04, 40.05], [59.84, 40.19], [59.64, 40.33], [59.43, 40.47], [59.23, 40.61], [59.02, 40.74], [58.81, 40.87], [58.6, 40.99], [58.39, 41.11], [58.17, 41.23], [57.95, 41.34], [57.73, 41.45], [57.51, 41.56], [57.29, 41.66], [57.07, 41.76], [56.84, 41.86], [56.61, 41.95], [56.38, 42.04], [56.15, 42.12], [55.92, 42.2], [55.69, 42.28], [55.45, 42.35], [55.22, 42.42], [54.98, 42.49], [54.74, 42.55], [54.51, 42.61], [54.27, 42.66], [54.03, 42.71], [53.79, 42.76], [53.54, 42.8], [53.3, 42.84], [53.06, 42.87], [52.81, 42.9], [52.57, 42.93], [52.33, 42.95], [52.08, 42.97], [51.84, 42.98], [51.59, 42.99], [51.35, 43.0], [51.1, 43.0], [50.85, 43.0], [50.61, 42.99], [50.36, 42.98], [50.12, 42.97], [49.87, 42.95], [49.63, 42.93], [49.39, 42.9], [49.14, 42.87], [48.9, 42.84], [48.66, 42.8], [48.41, 42.76], [48.17, 42.71], [47.93, 42.66], [47.69, 42.61], [47.46, 42.55], [47.22, 42.49], [46.98, 42.42], [46.75, 42.35], [46.51, 42.28], [46.28, 42.2], [46.05, 42.12], [45.82, 42.04], [45.59, 41.95], [45.5, 41.91], [45.5, 62.9], [92.6, 62.9], [92.6, 127.0], [102.2, 127.0]], "T": [[84.2, 63.29], [55.1, 63.29], [55.1, 69.3], [55.11, 69.55], [55.12, 69.79], [55.15, 70.03], [55.2, 70.28], [55.25, 70.51], [55.32, 70.75], [55.39, 70.98], [55.48, 71.21], [55.58, 71.44], [55.69, 71.66], [55.81, 71.87], [55.94, 72.08], [56.08, 72.28], [56.23, 72.47], [56.4, 72.66], [56.56, 72.84], [56.74, 73.0], [56.93, 73.17], [57.12, 73.32], [57.32, 73.46], [57.53, 73.59], [57.74, 73.71], [57.96, 73.82], [58.19, 73.92], [58.42, 74.01], [58.65, 74.08], [58.89, 74.15], [59.12, 74.2], [59.37, 74.25], [59.61, 74.28], [59.85, 74.29], [60.1, 74.3], [79.2, 74.3], [79.45, 74.29], [79.69, 74.28], [79.93, 74.25], [80.18, 74.2], [80.41, 74.15], [80.65, 74.08], [80.88, 74.01], [81.11, 73.92], [81.34, 73.82], [81.56, 73.71], [81.77, 73.59], [81.98, 73.46], [82.18, 73.32], [82.37, 73.17], [82.56, 73.0], [82.74, 72.84], [82.9, 72.66], [83.07, 72.47], [83.22, 72.28], [83.36, 72.08], [83.49, 71.87], [83.61, 71.66], [83.72, 71.44], [83.82, 71.21], [83.91, 70.98], [83.98, 70.75], [84.05, 70.51], [84.1, 70.28], [84.15, 70.03], [84.18, 69.79], [84.19, 69.55], [84.2, 69.3]], "S": [[85.2, 66.9], [85.2, 67.7], [54.1, 67.7], [54.1, 66.9]]}, "s": {"A": [[57.1, 14.25], [57.1, 0.0], [0.0, 0.0], [0.0, 127.0], [92.2, 127.0], [92.2, 63.3], [45.1, 63.3], [45.1, 41.75], [45.09, 41.74], [45.13, 41.76], [45.36, 41.86], [45.59, 41.95], [45.82, 42.04], [46.05, 42.12], [46.28, 42.2], [46.51, 42.28], [46.75, 42.35], [46.98, 42.42], [47.22, 42.49], [47.46, 42.55], [47.69, 42.61], [47.93, 42.66], [48.17, 42.71], [48.41, 42.76], [48.66, 42.8], [48.9, 42.84], [49.14, 42.87], [49.39, 42.9], [49.63, 42.93], [49.87, 42.95], [50.12, 42.97], [50.36, 42.98], [50.61, 42.99], [50.85, 43.0], [51.1, 43.0], [51.35, 43.0], [51.59, 42.99], [51.84, 42.98], [52.08, 42.97], [52.33, 42.95], [52.57, 42.93], [52.81, 42.9], [53.06, 42.87], [53.3, 42.84], [53.54, 42.8], [53.79, 42.76], [54.03, 42.71], [54.27, 42.66], [54.51, 42.61], [54.74, 42.55], [54.98, 42.49], [55.22, 42.42], [55.45, 42.35], [55.69, 42.28], [55.92, 42.2], [56.15, 42.12], [56.38, 42.04], [56.61, 41.95], [56.84, 41.86], [57.07, 41.76], [57.29, 41.66], [57.51, 41.56], [57.73, 41.45], [57.95, 41.34], [58.17, 41.23], [58.39, 41.11], [58.6, 40.99], [58.81, 40.87], [59.02, 40.74], [59.23, 40.61], [59.43, 40.47], [59.64, 40.33], [59.84, 40.19], [60.04, 40.05], [60.23, 39.9], [60.42, 39.75], [60.62, 39.6], [60.8, 39.44], [60.99, 39.28], [61.17, 39.11], [61.35, 38.95], [61.53, 38.78], [61.71, 38.61], [61.88, 38.43], [62.05, 38.25], [62.21, 38.07], [62.38, 37.89], [62.54, 37.7], [62.7, 37.52], [62.85, 37.32], [63.0, 37.13], [63.15, 36.94], [63.29, 36.74], [63.43, 36.54], [63.57, 36.33], [63.71, 36.13], [63.84, 35.92], [63.97, 35.71], [64.09, 35.5], [64.21, 35.29], [64.33, 35.07], [64.44, 34.85], [64.55, 34.63], [64.66, 34.41], [64.76, 34.19], [64.86, 33.97], [64.96, 33.74], [65.05, 33.51], [65.14, 33.28], [65.22, 33.05], [65.3, 32.82], [65.38, 32.59], [65.45, 32.35], [65.52, 32.12], [65.59, 31.88], [65.65, 31.64], [65.71, 31.41], [65.76, 31.17], [65.81, 30.93], [65.86, 30.69], [65.9, 30.44], [65.94, 30.2], [65.97, 29.96], [66.0, 29.71], [66.03, 29.47], [66.05, 29.23], [66.07, 28.98], [66.08, 28.74], [66.09, 28.49], [66.1, 28.25], [66.1, 28.0], [66.1, 27.75], [66.09, 27.51], [66.08, 27.26], [66.07, 27.02], [66.05, 26.77], [66.03, 26.53], [66.0, 26.29], [65.97, 26.04], [65.94, 25.8], [65.9, 25.56], [65.86, 25.31], [65.81, 25.07], [65.76, 24.83], [65.71, 24.59], [65.65, 24.36], [65.59, 24.12], [65.52, 23.88], [65.45, 23.65], [65.38, 23.41], [65.3, 23.18], [65.22, 22.95], [65.14, 22.72], [65.05, 22.49], [64.96, 22.26], [64.86, 22.03], [64.76, 21.81], [64.66, 21.59], [64.55, 21.37], [64.44, 21.15], [64.33, 20.93], [64.21, 20.71], [64.09, 20.5], [63.97, 20.29], [63.84, 20.08], [63.71, 19.87], [63.57, 19.67], [63.43, 19.46], [63.29, 19.26], [63.15, 19.06], [63.0, 18.87], [62.85, 18.68], [62.7, 18.48], [62.54, 18.3], [62.38, 18.11], [62.21, 17.93], [62.05, 17.75], [61.88, 17.57], [61.71, 17.39], [61.53, 17.22], [61.35, 17.05], [61.17, 16.89], [60.99, 16.72], [60.8, 16.56], [60.62, 16.4], [60.42, 16.25], [60.23, 16.1], [60.04, 15.95], [59.84, 15.81], [59.64, 15.67], [59.43, 15.53], [59.23, 15.39], [59.02, 15.26], [58.81, 15.13], [58.6, 15.01], [58.39, 14.89], [58.17, 14.77], [57.95, 14.66], [57.73, 14.55], [57.51, 14.44], [57.29, 14.34], [57.09, 14.25]], "B": [[102.2, 127.0], [102.2, 0.0], [57.5, 0.0], [57.5, 13.99], [57.68, 14.08], [57.91, 14.19], [58.14, 14.3], [58.36, 14.42], [58.58, 14.54], [58.8, 14.66], [59.02, 14.79], [59.23, 14.92], [59.45, 15.06], [59.66, 15.2], [59.86, 15.34], [60.07, 15.48], [60.27, 15.63], [60.47, 15.78], [60.67, 15.94], [60.87, 16.1], [61.06, 16.26], [61.25, 16.42], [61.44, 16.59], [61.63, 16.76], [61.81, 16.93], [61.99, 17.11], [62.17, 17.29], [62.34, 17.47], [62.51, 17.66], [62.68, 17.85], [62.84, 18.04], [63.0, 18.23], [63.16, 18.43], [63.32, 18.63], [63.47, 18.83], [63.62, 19.03], [63.76, 19.24], [63.9, 19.44], [64.04, 19.65], [64.18, 19.87], [64.31, 20.08], [64.44, 20.3], [64.56, 20.52], [64.68, 20.74], [64.8, 20.96], [64.91, 21.19], [65.02, 21.42], [65.13, 21.64], [65.23, 21.87], [65.33, 22.11], [65.42, 22.34], [65.51, 22.58], [65.6, 22.81], [65.68, 23.05], [65.76, 23.29], [65.84, 23.53], [65.91, 23.77], [65.98, 24.01], [66.04, 24.26], [66.1, 24.5], [66.15, 24.75], [66.2, 25.0], [66.25, 25.24], [66.29, 25.49], [66.33, 25.74], [66.37, 25.99], [66.4, 26.24], [66.43, 26.49], [66.45, 26.74], [66.47, 26.99], [66.48, 27.24], [66.49, 27.5], [66.5, 27.75], [66.5, 28.0], [66.5, 28.25], [66.49, 28.5], [66.48, 28.76], [66.47, 29.01], [66.45, 29.26], [66.43, 29.51], [66.4, 29.76], [66.37, 30.01], [66.33, 30.26], [66.29, 30.51], [66.25, 30.76], [66.2, 31.0], [66.15, 31.25], [66.1, 31.5], [66.04, 31.74], [65.98, 31.99], [65.91, 32.23], [65.84, 32.47], [65.76, 32.71], [65.68, 32.95], [65.6, 33.19], [65.51, 33.42], [65.42, 33.66], [65.33, 33.89], [65.23, 34.13], [65.13, 34.36], [65.02, 34.58], [64.91, 34.81], [64.8, 35.04], [64.68, 35.26], [64.56, 35.48], [64.44, 35.7], [64.31, 35.92], [64.18, 36.13], [64.04, 36.35], [63.9, 36.56], [63.76, 36.76], [63.62, 36.97], [63.47, 37.17], [63.32, 37.37], [63.16, 37.57], [63.0, 37.77], [62.84, 37.96], [62.68, 38.15], [62.51, 38.34], [62.34, 38.53], [62.17, 38.71], [61.99, 38.89], [61.81, 39.07], [61.63, 39.24], [61.44, 39.41], [61.25, 39.58], [61.06, 39.74], [60.87, 39.9], [60.67, 40.06], [60.47, 40.22], [60.27, 40.37], [60.07, 40.52], [59.86, 40.66], [59.66, 40.8], [59.45, 40.94], [59.23, 41.08], [59.02, 41.21], [58.8, 41.34], [58.58, 41.46], [58.36, 41.58], [58.14, 41.7], [57.91, 41.81], [57.68, 41.92], [57.46, 42.03], [57.23, 42.13], [56.99, 42.23], [56.76, 42.32], [56.52, 42.41], [56.29, 42.5], [56.05, 42.58], [55.81, 42.66], [55.57, 42.74], [55.33, 42.81], [55.09, 42.88], [54.84, 42.94], [54.6, 43.0], [54.35, 43.05], [54.1, 43.1], [53.86, 43.15], [53.61, 43.19], [53.36, 43.23], [53.11, 43.27], [52.86, 43.3], [52.61, 43.33], [52.36, 43.35], [52.11, 43.37], [51.86, 43.38], [51.6, 43.39], [51.35, 43.4], [51.1, 43.4], [50.85, 43.4], [50.6, 43.39], [50.34, 43.38], [50.09, 43.37], [49.84, 43.35], [49.59, 43.33], [49.34, 43.3], [49.09, 43.27], [48.84, 43.23], [48.59, 43.19], [48.34, 43.15], [48.1, 43.1], [47.85, 43.05], [47.6, 43.0], [47.36, 42.94], [47.11, 42.88], [46.87, 42.81], [46.63, 42.74], [46.39, 42.66], [46.15, 42.58], [45.91, 42.5], [45.68, 42.41], [45.5, 42.35], [45.5, 62.9], [92.6, 62.9], [92.6, 127.0]], "T": [[84.2, 63.29], [55.1, 63.29], [55.1, 69.3], [55.11, 69.55], [55.12, 69.79], [55.15, 70.03], [55.2, 70.28], [55.25, 70.51], [55.32, 70.75], [55.39, 70.98], [55.48, 71.21], [55.58, 71.44], [55.69, 71.66], [55.81, 71.87], [55.94, 72.08], [56.08, 72.28], [56.23, 72.47], [56.4, 72.66], [56.56, 72.84], [56.74, 73.0], [56.93, 73.17], [57.12, 73.32], [57.32, 73.46], [57.53, 73.59], [57.74, 73.71], [57.96, 73.82], [58.19, 73.92], [58.42, 74.01], [58.65, 74.08], [58.89, 74.15], [59.12, 74.2], [59.37, 74.25], [59.61, 74.28], [59.85, 74.29], [60.1, 74.3], [79.2, 74.3], [79.45, 74.29], [79.69, 74.28], [79.93, 74.25], [80.18, 74.2], [80.41, 74.15], [80.65, 74.08], [80.88, 74.01], [81.11, 73.92], [81.34, 73.82], [81.56, 73.71], [81.77, 73.59], [81.98, 73.46], [82.18, 73.32], [82.37, 73.17], [82.56, 73.0], [82.74, 72.84], [82.9, 72.66], [83.07, 72.47], [83.22, 72.28], [83.36, 72.08], [83.49, 71.87], [83.61, 71.66], [83.72, 71.44], [83.82, 71.21], [83.91, 70.98], [83.98, 70.75], [84.05, 70.51], [84.1, 70.28], [84.15, 70.03], [84.18, 69.79], [84.19, 69.55], [84.2, 69.3]], "S": [[85.2, 66.9], [85.2, 67.7], [54.1, 67.7], [54.1, 66.9]]}, "d": {"W": 102.2, "Dp": 21.8, "Hh": 127, "ys": 63.3}};
const TEXM={R:{C:102.2,minx:-21.84375,tw:145.90625,th:359.9875,yoff:263.14375},X:{C:102.2,minx:-78.5,tw:294.7,th:170.6,yoff:148.8},V:{C:102.2,minx:-49.8,tw:274,th:170.6,yoff:148.8},F:{C:102.2,minx:-21.8,tw:145.8,th:328.6,yoff:233.8},P:{C:127,minx:-21.8,tw:170.6,th:274,yoff:72.9}};
const TL=new THREE.TextureLoader(),texCache={};
function texFor(k){if(!texCache[k]){const t=TL.load('tex/'+k+'.jpg');t.anisotropy=8;texCache[k]=new THREE.MeshBasicMaterial({map:t,side:THREE.FrontSide})}return texCache[k]}
const stkTex=TL.load('tex/pegatina.png');
const mStk=new THREE.MeshStandardMaterial({map:stkTex,transparent:true,roughness:0.5,metalness:0.2,side:THREE.DoubleSide});
function sticker(g,cx,cz,o){return;const m=new THREE.Mesh(new THREE.CircleGeometry(12,48),mStk);m.rotation.x=Math.PI/2;m.position.set(cx-o[0],-0.45,cz-o[1]);g.add(m);stickers.push(m)}
function build(n,ph){
  const g=new THREE.Group();g.position.set(n.hinge[0]-ph[0],0,n.hinge[1]-ph[1]);
  const geo=shapeGeo(n.pts,n.holes,n.hinge);
  g.add(new THREE.Mesh(geo,MAP?texFor(MAP.key):mOut));g.add(new THREE.Mesh(geo,mIn));
  if(n.deco)n.deco(g,n.hinge);
  n.g=g;nodes.push(n);n.kids.forEach(k=>g.add(build(k,n.hinge)));return g;
}
function windowDeco(cx,cz,win){return (g,o)=>{
  const ringO=oct(cx,cz,win?92:70,win?66:50,win?13:10),ringI=oct(cx,cz,win?86:66,win?60:46,win?12:9.3);
  const r=new THREE.Mesh(shapeGeo(ringO,[ringI],o),mGold);r.position.y=-0.2;g.add(r);
  if(win){const a=new THREE.Mesh(shapeGeo(rect(cx-51,cz-38,cx+51,cz+38),[],o),mAce);a.position.y=0.25;g.add(a)}
}}
function model(opt,win){
  const flaps=(z0,z1,r)=>[N(flapL(0,z0,z1,-1),[0,0],'z',-84,r),N(flapL(L,z0,z1,1),[L,0],'z',84,r)];
  const fix=(arr,hz)=>arr.map(n=>(n.hinge=[n.hinge[0],hz],n));
  const T=[0.04,0.36],F=[0.06,0.34],LF=[0.38,0.6],LID=[0.64,1];
  if(opt==='A'){
    const Dl=D+1,cz=-H-Dl/2,hole=win?[oct(L/2,cz,86,60,12)]:[];
    const tuck=N([[3,-H-Dl],[3,-H-Dl-10],[8,-H-Dl-15],[L-8,-H-Dl-15],[L-3,-H-Dl-10],[L-3,-H-Dl]],[0,-H-Dl],'x',88,LF);
    const lid=N(rect(0,-H-Dl,L,-H),[0,-H],'x',90,LID,[tuck],{holes:hole,deco:windowDeco(L/2,cz,win)});
    const back=N(rect(0,-H,L,0),[0,0],'x',90,T,[lid,...fix(flaps(-H,0,F),0)]);
    const notch=[];for(let i=0;i<=16;i++){const a=Math.PI*i/16;notch.push([L/2+11*Math.cos(a),D+H-11*Math.sin(a)])}
    const fpts=[[0,D],[L,D],[L,D+H],...notch,[0,D+H]];
    const front=N(fpts,[0,D],'x',-90,T,fix(flaps(D,D+H,F),D).map(k=>(k.pts=k.pts,k)));
    const dustL=N([[-H,2],[-H-12,10],[-H-12,D-10],[-H,D-2]],[-H,0],'z',-86,LF);
    const dustR=N([[L+H,2],[L+H+12,10],[L+H+12,D-10],[L+H,D-2]],[L+H,0],'z',86,LF);
    const latL=N(rect(-H,0,0,D),[0,0],'z',-90,T,[dustL]),latR=N(rect(L,0,L+H,D),[L,0],'z',90,T,[dustR]);
    return N(rect(0,0,L,D),[0,0],null,0,[0,1],[back,front,latL,latR]);
  }
  if(opt==='B'){
    const Fh=12,Dl=D+1.5,xo=-1,Ll=L+2,cz=-H-Dl/2,hole=win?[oct(L/2,cz,86,60,12)]:[];
    const z0=-H-Dl;
    const notch=[];for(let i=0;i<=16;i++){const a=Math.PI*i/16;notch.push([L/2+10*Math.cos(a),z0-Fh+10*Math.sin(a)])}
    const tabL=N([[xo,z0-1],[xo-10,z0-3],[xo-10,z0-Fh+1],[xo,z0-Fh+0.5]],[xo,z0],'z',-88,LF);
    const tabR=N([[xo+Ll,z0-1],[xo+Ll+10,z0-3],[xo+Ll+10,z0-Fh+1],[xo+Ll,z0-Fh+0.5]],[xo+Ll,z0],'z',88,LF);
    const fald=N([[xo,z0],[xo+Ll,z0],[xo+Ll,z0-Fh],...notch,[xo,z0-Fh]],[0,z0],'x',90,LF,[tabL,tabR]);
    const sL=N([[xo,z0],[xo-Fh,z0],[xo-Fh,-H-3],[xo,-H-1]],[xo,z0],'z',-90,LF);
    const sR=N([[xo+Ll,z0],[xo+Ll+Fh,z0],[xo+Ll+Fh,-H-3],[xo+Ll,-H-1]],[xo+Ll,z0],'z',90,LF);
    const lid=N(rect(xo,z0,xo+Ll,-H),[0,-H],'x',90,LID,[fald,sL,sR],{holes:hole,deco:windowDeco(L/2,cz,win)});
    const back=N(rect(0,-H,L,0),[0,0],'x',90,T,[lid,...fix(flaps(-H,0,F),0)]);
    const front=N(rect(0,D,L,D+H),[0,D],'x',-90,T,fix(flaps(D,D+H,F),D));
    const latL=N(rect(-H,0,0,D),[0,0],'z',-90,T),latR=N(rect(L,0,L+H,D),[L,0],'z',90,T);
    return N(rect(0,0,L,D),[0,0],null,0,[0,1],[back,front,latL,latR]);
  }
  if(opt==='X'){
    const W=102.2,Dp=21.8,Hh=127,g=GX[win?'v':'s'],ys=GX.d.ys;
    const mA=p=>p.map(([X,v])=>[-Dp-X,v-Hh]),mB=p=>p.map(([X,v])=>[2*W+Dp-X,v-Hh]);
    const tg=N(mB(g.T),[0,ys-Hh],'x',-4,[0.8,1]);
    const dA=N(mA(g.A),[-Dp,0],'z',-90,[0.62,0.8],[],{a0:70,holes:[mA(g.S)],deco:(gg,o)=>{if(win){const a=new THREE.Mesh(shapeGeo(circ(-Dp-W/2,28-Hh,19),[],o),mAce);a.position.y=0.25;gg.add(a)}}});
    const dB=N(mB(g.B),[W+Dp,0],'z',89.4,[0.8,1],[tg],{a0:-70});
    const sL=N(rect(-Dp,-Hh,0,0),[0,0],'z',-90,T,[dA]),sR=N(rect(W,-Hh,W+Dp,0),[W,0],'z',90,T,[dB]);
    const tfl=(xa,s)=>N([[xa,-Hh-Dp+1],[xa+s*12,-Hh-Dp+4],[xa+s*12,-Hh-4],[xa,-Hh-1]],[xa,-Hh],'z',s*84,LF);
    const top=N(rect(0,-Hh-Dp,W,-Hh),[0,-Hh],'x',90,[0.36,0.62],[tfl(0,-1),tfl(W,1)]);
    const back=N(rect(0,-Hh,W,0),[0,0],'x',90,T,[top,sL,sR]);
    const bfl=(xa,s)=>N([[xa,1],[xa+s*12,4],[xa+s*12,Dp-4],[xa,Dp-1]],[xa,0],'z',s*84,F);
    return N(rect(0,0,W,Dp),[0,0],null,0,[0,1],[back,bfl(0,-1),bfl(W,1)]);
  }
  if(opt==='V'){
    const W=102.2,Dp=21.8,Hh=127,DL=88.2,DR=28,xg=-Dp-DL,xs=W+Dp+DR,zm=-Hh/2;
    const arc=(cx,cz,r,a0,a1)=>{const o=[];for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;o.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return o};
    const tgP=[[xg,zm-15],[xg,zm+15],[xg-7,zm+15],...arc(xg-7,zm+10,5,Math.PI/2,Math.PI),...arc(xg-7,zm-10,5,Math.PI,1.5*Math.PI),[xg-7,zm-15]];
    const tg=N(tgP,[xg,0],'z',-30,[0.8,1]);
    const ww=54,wh=38,wcx=-Dp-35,wcz=28-Hh;
    const big=N([[-Dp,-Hh],[-Dp,0],[xg+6,0],[xg,-6],[xg,-Hh+6],[xg+6,-Hh]],[-Dp,0],'z',-88.8,[0.8,1],[tg],{a0:70,holes:win?[oct(wcx,wcz,ww,wh,9)]:[],deco:(g,o)=>{if(win){const a=new THREE.Mesh(shapeGeo(rect(wcx-ww/2-6,wcz-wh/2-6,wcx+ww/2+6,wcz+wh/2+6),[],o),mAce);a.position.y=0.25;g.add(a)}}});
    const slit=[[xs-16.4,zm-16],[xs-15.6,zm-16],[xs-15.6,zm+16],[xs-16.4,zm+16]];
    const small=N([[W+Dp,-Hh],[xs-6,-Hh],[xs,-Hh+6],[xs,-6],[xs-6,0],[W+Dp,0]],[W+Dp,0],'z',90,[0.64,0.84],[],{a0:-70,holes:[slit]});
    const sL=N(rect(-Dp,-Hh,0,0),[0,0],'z',-90,T,[big]),sR=N(rect(W,-Hh,W+Dp,0),[W,0],'z',90,T,[small]);
    const tfl=(xa,s)=>N([[xa,-Hh-Dp+1],[xa+s*12,-Hh-Dp+4],[xa+s*12,-Hh-4],[xa,-Hh-1]],[xa,-Hh],'z',s*84,LF);
    const top=N(rect(0,-Hh-Dp,W,-Hh),[0,-Hh],'x',90,[0.36,0.62],[tfl(0,-1),tfl(W,1)]);
    const back=N(rect(0,-Hh,W,0),[0,0],'x',90,T,[top,sL,sR]);
    const bfl=(xa,s)=>N([[xa,1],[xa+s*12,4],[xa+s*12,Dp-4],[xa,Dp-1]],[xa,0],'z',s*84,F);
    return N(rect(0,0,W,Dp),[0,0],null,0,[0,1],[back,bfl(0,-1),bfl(W,1)]);
  }
  if(opt==='R'){
    const W=102.2,Dp=21.84,Hh=127,Lf=114.3,Hf=75,R=W/2,h=0.45*Dp,zl=-Hh-Dp,z0=zl-Lf+R;
    const solP=[[0,zl],[W,zl]];for(let i=0;i<=48;i++){const a=i/48*Math.PI;solP.push([W/2+R*Math.cos(a),z0-R*Math.sin(a)])}
    const wz=zl-31;
    const sol=N(solP,[0,zl],'x',90.6,LID,[],{holes:win?[circ(W/2,wz,15)]:[],deco:(g,o)=>{if(win){const a=new THREE.Mesh(shapeGeo(rect(W/2-22,wz-22,W/2+22,wz+22),[],o),mAce);a.position.y=0.25;g.add(a)}}});
    const lid=N(rect(0,zl,W,-Hh),[0,-Hh],'x',90,LID,[sol]);
    const dL=N([[-Dp,-Hh],[-Dp+1.5,-Hh-h],[-3.5,-Hh-h],[-1,-Hh]],[0,-Hh],'x',88,LF),dR=N([[W+Dp,-Hh],[W+Dp-1.5,-Hh-h],[W+3.5,-Hh-h],[W+1,-Hh]],[0,-Hh],'x',88,LF);
    const sL=N(rect(-Dp,-Hh,0,0),[0,0],'z',-90,T,[dL]),sR=N(rect(W,-Hh,W+Dp,0),[W,0],'z',90,T,[dR]);
    const back=N(rect(0,-Hh,W,0),[0,0],'x',90,T,[lid,sL,sR]);
    const fr=N(rect(0,Dp,W,Dp+Hf),[0,Dp],'x',-90,T,[N(flapL(0,Dp,Dp+Hf,-1),[0,Dp],'z',-84,F),N(flapL(W,Dp,Dp+Hf,1),[W,Dp],'z',84,F)]);
    const bL=N([[0,1],[-0.6*Dp,3],[-0.6*Dp,Dp-3],[0,Dp-1]],[0,0],'z',-84,F),bR=N([[W,1],[W+0.6*Dp,3],[W+0.6*Dp,Dp-3],[W,Dp-1]],[W,0],'z',84,F);
    return N(rect(0,0,W,Dp),[0,0],null,0,[0,1],[back,fr,bL,bR]);
  }
  if(opt==='F'){
    const c=50*25.4/64,W=102.2,Dp=21.8,Hh=127,hf=79,s=70,Dl=Dp+1;
    const arc=(cx,cz,r,a0,a1)=>{const o=[];for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;o.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return o};
    const zl=-Hh-Dl, zs=zl-s;
    const solP=[[-0.5,zl],[W+0.5,zl],...arc(W+0.5-10,zs+10,10,0,-Math.PI/2),...arc(-0.5+10,zs+10,10,-Math.PI/2,-Math.PI)];
    const tgP=[...Array(33)].map((_,i)=>{const t=i/32*Math.PI;return[W/2+16*Math.cos(t),zs-14*Math.sin(t)]});
    const tongue=N(tgP,[0,zs],'x',75,LID);
    const swc=zl-30.5,sww=30,swh=30;const sol=N(solP,[0,zl],'x',90,LID,[tongue],{holes:win?[circ(W/2,swc,15)]:[],deco:(g,o)=>{if(win){const a=new THREE.Mesh(shapeGeo(rect(W/2-sww/2-8,swc-swh/2-8,W/2+sww/2+8,swc+swh/2+8),[],o),mAce);a.position.y=0.25;g.add(a)}sticker(g,W/2,zs,o)}});
    const lid=N(rect(-0.5,zl,W+0.5,-Hh),[0,-Hh],'x',90,LID,[sol]);
    const dL=N([[-1,-Hh],[-4,-Hh-9],[-Dp+3,-Hh-9],[-Dp,-Hh]],[0,-Hh],'x',88,LF),dR=N([[W+1,-Hh],[W+4,-Hh-9],[W+Dp-3,-Hh-9],[W+Dp,-Hh]],[0,-Hh],'x',88,LF);
    const sL=N(rect(-Dp,-Hh,0,0),[0,0],'z',-90,T,[dL]),sR=N(rect(W,-Hh,W+Dp,0),[W,0],'z',90,T,[dR]);
    const back=N(rect(0,-Hh,W,0),[0,0],'x',90,T,[lid,sL,sR]);
    const ww=60,wh=33,wc=Dp+hf*0.42;
    const hole=[];
    const slit=[[W/2-17,Dp+hf-18.4],[W/2+17,Dp+hf-18.4],[W/2+17,Dp+hf-17.6],[W/2-17,Dp+hf-17.6]];
    const fr=N(rect(0,Dp,W,Dp+hf),[0,Dp],'x',-90,T,[N(flapL(0,Dp,Dp+hf,-1),[0,Dp],'z',-84,F),N(flapL(W,Dp,Dp+hf,1),[W,Dp],'z',84,F)],
      {holes:[...hole,slit],deco:(g,o)=>{if(false){const r=new THREE.Mesh(shapeGeo(oct(W/2,wc,ww+5,wh+5,11.5),[oct(W/2,wc,ww,wh,10)],o),mGold);r.position.y=-0.2;g.add(r);const a=new THREE.Mesh(shapeGeo(rect(W/2-ww/2-8,wc-wh/2-8,W/2+ww/2+8,wc+wh/2+8),[],o),mAce);a.position.y=0.25;g.add(a)}}});
    const bL=N([[0,1],[-12,4],[-12,Dp-4],[0,Dp-1]],[0,0],'z',-84,F),bR=N([[W,1],[W+12,4],[W+12,Dp-4],[W,Dp-1]],[W,0],'z',84,F);
    return N(rect(0,0,W,Dp),[0,0],null,0,[0,1],[back,fr,bL,bR]);
  }
  if(opt==='P'){
    const h=21.8,Db=51.1,Df=65.1,ch=8,zb=-h-Db,zf=D+h+0.7,zt=zf+Df;
    const slit=[[L/2-16,zb+15.6],[L/2+16,zb+15.6],[L/2+16,zb+16.4],[L/2-16,zb+16.4]];
    const bdoor=N(rect(0,zb,L,-h),[0,-h],'x',90,[0.64,0.84],[],{holes:[slit],a0:-35});
    const back=N(rect(0,-h,L,0),[0,0],'x',90,T,[bdoor,...fix(flaps(-h,0,F),0)]);
    const arc=(cx,cz,r,a0,a1)=>{const o=[];for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;o.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return o};
    const tg=N([[L/2+15,zt],[L/2+15,zt+7],...arc(L/2+10,zt+7,5,0,Math.PI/2),...arc(L/2-10,zt+7,5,Math.PI/2,Math.PI),[L/2-15,zt]],[0,zt],'x',-28,[0.84,1]);
    const wc=zt-11.5,ww=46,wh=16,wx=L-29.5;
    const fdoor=N([[0,zf],[L,zf],[L,zt-ch],[L-ch,zt],[ch,zt],[0,zt-ch]],[0,zf],'x',-90,[0.8,1],[tg],{a0:35,holes:win?[oct(wx,wc,ww,wh,5)]:[],deco:(g,o)=>{if(win){const a=new THREE.Mesh(shapeGeo(rect(wx-ww/2-6,wc-wh/2-6,wx+ww/2+6,wc+wh/2+6),[],o),mAce);a.position.y=0.25;g.add(a)}sticker(g,L/2,zt,o)}});
    const front=N(rect(0,D,L,zf),[0,D],'x',-90,T,[fdoor,...fix(flaps(D,zf,F),D)]);
    const latL=N(rect(-h,0,0,D),[0,0],'z',-90,T),latR=N(rect(L,0,L+h,D),[L,0],'z',90,T);
    return N(rect(0,0,L,D),[0,0],null,0,[0,1],[back,front,latL,latR]);
  }
  const hf=9,hl=H-hf,z0=-H-D,cz=-H-D/2,hole=win?[oct(L/2,cz,86,60,12)]:[];
  const tongue=N([[L/2-16,z0-hl],[L/2+16,z0-hl],[L/2+16,z0-hl-5],[L/2+11,z0-hl-8],[L/2-11,z0-hl-8],[L/2-16,z0-hl-5]],[0,z0-hl],'x',22,LF);
  const ftL=N(flapL(0,z0-hl,z0,-1,10,1,3),[0,z0],'z',-88,LF),ftR=N(flapL(L,z0-hl,z0,1,10,1,3),[L,z0],'z',88,LF);
  const lfront=N(rect(0,z0-hl,L,z0),[0,z0],'x',90,LF,[tongue,ftL,ftR]);
  const trL=N([[0,z0],[-hl,z0],[0,-H]],[0,z0],'z',-90,LF),trR=N([[L,z0],[L+hl,z0],[L,-H]],[L,z0],'z',90,LF);
  const lid=N(rect(0,z0,L,-H),[0,-H],'x',90,LID,[lfront,trL,trR],{holes:hole,deco:windowDeco(L/2,cz,win)});
  const back=N(rect(0,-H,L,0),[0,0],'x',90,T,[lid,...fix(flaps(-H,0,F),0)]);
  const front=N(rect(0,D,L,D+hf),[0,D],'x',-90,T,[N(flapL(0,D,D+hf,-1,8,1,2),[0,D],'z',-84,F),N(flapL(L,D,D+hf,1,8,1,2),[L,D],'z',84,F)]);
  const latL=N([[0,0],[-H,0],[-hf,D],[0,D]],[0,0],'z',-90,T),latR=N([[L,0],[L+H,0],[L+hf,D],[L,D]],[L,0],'z',90,T);
  return N(rect(0,0,L,D),[0,0],null,0,[0,1],[back,front,latL,latR]);
}
// fix: flap hinges must be relative to their own parent panel coordinates (z of parent hinge)
function makeCigars(){
  const g=new THREE.Group(),r=50*25.4/64/2;
  if(opt==='F'||opt==='R'||opt==='V'||opt==='X'){const mC=new THREE.MeshStandardMaterial({color:0x7a4a2a,roughness:0.85}),mB=new THREE.MeshStandardMaterial({color:0x1F3833,roughness:0.6});for(let i=0;i<5;i++){const x=1.5+r+i*2*r,z=21.8/2;const cy=new THREE.Mesh(new THREE.CylinderGeometry(r,r,122,28),mC);cy.position.set(x,61.5,z);g.add(cy);const b=new THREE.Mesh(new THREE.CylinderGeometry(r+0.3,r+0.3,30,28),mB);b.position.set(x,95,z);g.add(b);const mG2=new THREE.MeshStandardMaterial({color:0xC9A463,metalness:0.6,roughness:0.4});[80,110].forEach(yy=>{const e=new THREE.Mesh(new THREE.CylinderGeometry(r+0.35,r+0.35,1.2,28),mG2);e.position.set(x,yy,z);g.add(e)})}return g}
  const mC=new THREE.MeshStandardMaterial({color:0x7a4a2a,roughness:0.85});
  const mB=new THREE.MeshStandardMaterial({color:0x1F3833,roughness:0.6}),mG=new THREE.MeshStandardMaterial({color:0xC9A463,metalness:0.6,roughness:0.4});
  for(let i=0;i<5;i++){
    const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,122,28),mC);c.rotation.z=Math.PI/2;c.position.set(L/2,r+0.4,1.6+r+i*2*r);g.add(c);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(r+0.3,r+0.3,30,28),mB);b.rotation.z=Math.PI/2;b.position.set(L/2+33,r+0.4,1.6+r+i*2*r);g.add(b);
    const b2=new THREE.Mesh(new THREE.CylinderGeometry(r+0.35,r+0.35,1.2,28),mG);b2.rotation.z=Math.PI/2;b2.position.set(L/2+18,r+0.4,1.6+r+i*2*r);g.add(b2);
    const b3=b2.clone();b3.position.x=L/2+48;g.add(b3);
  }
  return g;
}
const Q=new URLSearchParams(qs);let opt=Q.get('o')||'F',win=Q.get('w')!=='0',f=+(Q.get('f')||1);
const st=host.querySelector('#'+'state'),sl=host.querySelector('#'+'f');
function rebuild(){
  if(root)S.remove(root);nodes=[];stickers=[];
  MAP=TEXM[opt]?Object.assign({key:opt+'_'+(win?'v':'s')},TEXM[opt]):null;
  const m=model(opt,win);root=build(m,[0,0]);S.add(root);
  cigars=makeCigars();root.add(cigars);
  if(opt==='F'||opt==='R'||opt==='V'||opt==='X'){oc.target.set(51,55,10);cam.position.set(260,190,330)}else{oc.target.set(L/2,10,10);cam.position.set(330,210,300)}oc.update();if(Q.get('c')){const c=Q.get('c').split(',').map(Number),K=+(Q.get('k')||1.25);cam.position.set(c[3]+(c[0]-c[3])*K,c[4]+(c[1]-c[4])*K,c[5]+(c[2]-c[5])*K);oc.target.set(c[3],c[4],c[5]);oc.update()}
  const n=NOTES[opt];host.querySelector('#'+'note').innerHTML='<h2>'+n[0]+'</h2><ol>'+n[1].map(x=>'<li>'+x+'</li>').join('')+'</ol><small>'+(TEXM[opt]?'Diseño Alfambra Verde con normativa española (RD 579/2017).':'Exterior verde, interior crema. Ventana con acetato por dentro.')+'</small>';
  apply();
}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
function apply(){
  nodes.forEach(n=>{if(!n.axis)return;const t=ease((f-n.r[0])/(n.r[1]-n.r[0]));const tt=n.a0?ease((f-0.04)/0.32):0;n.g.rotation.set(0,0,0);n.g.rotation[n.axis]=((n.a0||0)*tt*(1-t)+n.ang*t)*Math.PI/180});
  cigars.visible=f>0.3;stickers.forEach(k=>k.visible=f>0.985);
  st.textContent=f<0.02?'Troquel plano':f<0.37?'Levantando la bandeja':f<0.63?'Caja abierta':f<0.98?(opt==='P'||opt==='V'||opt==='X'?'Cerrando las puertas':'Cerrando la tapa'):'Caja cerrada';
}
let anim=null;
let camAnim=null,home=null;
function camTo(P,T,dur){const p0=cam.position.clone(),t0=oc.target.clone(),s0=performance.now();camAnim=t=>{const k=ease(Math.min(1,(performance.now()-s0)/dur));cam.position.lerpVectors(p0,P,k);oc.target.lerpVectors(t0,T,k);if(k>=1)camAnim=null}}
function fitFlat(){const b=new THREE.Box3().setFromObject(root),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()),d=Math.max(z.x,z.z)*1.9;camTo(new THREE.Vector3(c.x,c.y+d*0.95,c.z+d*0.35),c,900)}
function goTo(target,dur,cb){
  const f0=f,t0=performance.now();anim=t=>{const k=Math.min(1,(performance.now()-t0)/dur);f=f0+(target-f0)*k;sl.value=Math.round(f*1000);apply();if(k>=1){anim=null;cb&&cb()}};
}
sl.addEventListener('input',()=>{anim=null;f=sl.value/1000;apply()});
host.querySelectorAll('#opts button').forEach(b=>b.addEventListener('click',()=>{opt=b.dataset.o;host.querySelectorAll('#opts button').forEach(x=>x.setAttribute('aria-pressed',x===b));rebuild()}));
host.querySelectorAll('#wins button').forEach(b=>b.addEventListener('click',()=>{win=b.dataset.w==='1';host.querySelectorAll('#wins button').forEach(x=>x.setAttribute('aria-pressed',x===b));rebuild()}));
host.querySelectorAll('#go button[data-f]').forEach(b=>b.addEventListener('click',()=>goTo(+b.dataset.f,900)));
host.querySelector('#'+'play').addEventListener('click',()=>{f=0;apply();goTo(1,6000)});
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(stage);size();

function cmd(d){d=d||{};
 if('w' in d&&(d.w?1:0)!==(win?1:0)){const cp=cam.position.clone(),tg=oc.target.clone();win=!!d.w;rebuild();cam.position.copy(cp);oc.target.copy(tg);oc.update()}
 if('f' in d){const tf=+d.f;if(!home)home=[cam.position.clone(),oc.target.clone()];
   if(tf===0){oc.autoRotate=false;goTo(0,d.dur||1400,fitFlat)}else{if(f<0.05)camTo(home[0],home[1],900);goTo(tf,d.dur||1400)}}
 if('spin' in d)oc.autoRotate=!!d.spin;}

(function(){const q=new URLSearchParams(qs),bar=host.querySelector('#'+'bar');if(q.get('nw')==='1')bar.querySelector('[data-a=win]').remove();else bar.querySelector('[data-a=win]').setAttribute('aria-pressed',q.get('w')==='1');
const B=a=>bar.querySelector('[data-a="'+a+'"]'),P=b=>b&&b.getAttribute('aria-pressed')==='true',set=(b,v)=>b&&b.setAttribute('aria-pressed',v);
B('open').onclick=()=>{const v=!P(B('open'));set(B('open'),v);set(B('flat'),false);B('open').textContent=v?'Cerrar':'Abrir';cmd({f:v?0.5:1})};
B('flat').onclick=()=>{const v=!P(B('flat'));set(B('flat'),v);set(B('open'),false);B('open').textContent='Abrir';cmd({f:v?0:1,dur:2600})};
if(B('win'))B('win').onclick=()=>{const v=!P(B('win'));set(B('win'),v);cmd({w:v?1:0})};
B('spin').onclick=()=>{const v=!P(B('spin'));set(B('spin'),v);cmd({spin:v})};
R.domElement.addEventListener('pointerdown',()=>set(B('spin'),false));})();

rebuild();
let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(stage);(function loop(t){requestAnimationFrame(loop);if(!vis)return;if(anim)anim(t);if(camAnim)camAnim(t);oc.update();R.render(S,cam)})(performance.now());

};
