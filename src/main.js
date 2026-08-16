console.log("as");
// import { group } from "console";
import * as THREE from "three";
import * as dat from "lil-gui";
// import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
// import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
// import { parameter } from "three/tsl";
// const loader=new FBXLoader();
// import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import {saveAs} from 'file-saver';

const scene = new THREE.Scene();
const canvas = document.querySelector(".webGl");
const sizes = { width: window.innerWidth, height: window.innerHeight };
// console.log(THREE);
// canvas.
const paramter = {
  color: 0xff0000,
  spin: () => {
    gsap.to(
      mesh.rotation,
      { y: mesh.rotation.y + 10, duration: 1 },
      { x: mesh.rotation.x + 10, duration: 1 },
    );
  },
};
// const a=Math.atanh
const gui = new dat.GUI();
const cubeTextureLoader = new THREE.CubeTextureLoader();
const loader2 = new THREE.TextureLoader();
const envTexture = loader2.load("../jesus2.jpg");
envTexture.mapping = THREE.EquirectangularReflectionMapping;
// تحميل الخرائط
const colorTexture = loader2.load("../birthday (3).png");
const normalMap = loader2.load("../NormalMap.png.png");
const displacementMap = loader2.load("../DisplacementMap.png");
const aoMap = loader2.load("../AmbientOcclusionMap.png");
const specularMap = loader2.load("../SpecularMap.png");

// Geometry فيها subdivisons كافية عشان يظهر الـ displacement
const geometr = new THREE.PlaneGeometry(5, 5, 456, 256);
// import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
const group = new THREE.Group();
const group2 = new THREE.Group();
const loader4 = new SVGLoader();
loader4.load("../Copilot_20260711_183541.svg", (data) => {
  //  console.log(data);
  const paths = data.paths;
  
  paths.forEach((path) => {
    const shapes = path.toShapes(true);
    shapes.forEach((shape) => {
      const extrudeSettings = {
        depth: 10,
        bevelEnabled: true,
        // bevelThickness: 1,
        // bevelSize: 1,
        // bevelSegments: 2,
      };
      let geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      let material = new THREE.MeshStandardMaterial({ color: 0x00ff99 });
      const kerlos = new THREE.Mesh(geometry, material);
      // console.log(mesh);
      // kerlos.position.x=10;
      // kerlos.name="kerlos";
      // kerlos.scale.x=10000000;
      group.add(kerlos);
    });
    // console.log(scene.getObjectByName("kerlos"));
  });
  scene.add(group);
  // scene.add(group2)
  const exporter = new GLTFExporter();
  exporter.parse(group,glb=>{
    const blob=new Blob([glb],{type:'model/gltf-binary'});
    saveAs(blob,'model.glb');
  },{binary:true});
});

// المادة
const material3 = new THREE.MeshPhysicalMaterial({
  metalness: 1,
  roughness: 0,
  color: 0x1faf0f,
  map: colorTexture,
  normalMap: normalMap,
  displacementMap: displacementMap,
  displacementScale: 10.5,
  aoMap: aoMap,
  specularMap: specularMap,
});
const gltfloader = new GLTFLoader();
gltfloader.load("../AATCM_Blaster.glb", (gltf) => {
  group2.add(gltf.scene);
  gltf.position.x = 13;
  gltf.rotation.x = 3;
});
// const plane = new THREE.Mesh(geometr, material3);
// scene.add(plane);
// envTexture.mapping=THREE.EquirectangularReflectionMapping;

// group.add(mesh, mesh2, mesh3);
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 100);
const cursor = {
  x: 0,
  y: 0,
};
window.addEventListener("mousemove", (e) => {
  cursor.x = e.clientX / sizes.width - 0.5;
  cursor.y = e.clientY / sizes.height - 0.5;
});
scene.add(group2)
// camera.position.x = -2;
console.log(scene.children);
scene.environment = envTexture;
scene.background = envTexture;
const renderer = new THREE.WebGLRenderer({ canvas });
// const sphere=new THREE.Mesh(new THREE.CapsuleGeometry(1,1,32),new THREE.MeshStandardMaterial({
//   metalness:1,
//   roughness:0,
//   clor:0xff110f
// }));
// const sphere2=sphere.clone();
// sphere2.rotation.x=Math.PI*1.5;
// group2.position.y=6;
// group2.add(sphere,sphere2);
renderer.setSize(sizes.width, sizes.height);
renderer.render(scene, camera);
scene.add(camera);
// camera.position.z = 100;
window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
const axeshelper = new THREE.AxesHelper(2);
// const group = new THREE.Group();
// scene.add(axeshelper);
const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
);
// console.log(environmentMap);
const mat = new THREE.MeshBasicMaterial({ color: paramter.color });
const mesh2 = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
gui.add(mesh.position, "x");
gui.add(paramter, "spin");
gui.add(mesh.position, "y", -3, 3, 0.1);
gui.add(mesh.position, "z").min(-3).max(3).step(1);
gui.add(mesh, "visible");
gui.add(mesh.material, "wireframe");
console.log("camera");
// console.log(material.color);
// gui.addColor(paramter,"color").onChange(e=>{
// material.color.set(paramter.color);
// });
// const mesh3 = new THREE.Mesh(
//   new THREE.BoxGeometry(1, 1, 1),
//   new THREE.MeshBasicMaterial({ color: 0x0000ff }),
// );
// const mesh4 = new THREE.Mesh(
//   new THREE.BoxGeometry(1, 1, 1),
//   new THREE.MeshBasicMaterial({ color: 0x00ffff }),
// );
// const mesh5 = new THREE.Mesh(
  //   new THREE.BoxGeometry(1, 1, 1),
//   new THREE.MeshBasicMaterial({ color: 0xaf0fff }),
// );
// const mesh6 = new THREE.Mesh(
//   new THREE.BoxGeometry(1, 1, 1),
//   new THREE.MeshBasicMaterial({ color: 0xffff0f }),
// );
// scene.add(mesh2);
const material = new THREE.MeshStandardMaterial({
  metalness: 1,
  roughness: 0,
  color: 0xff00f0,
});
// scene.add(mesh2)
let time = Date.now();
// mesh2.position.x=10;
// const spher1=new THREE.Mesh(new THREE.CapsuleGeometry(1,10,12),material);
// const spher2=new THREE.Mesh(new THREE.CapsuleGeometry(1,10,10),material);
group2.add(mesh, mesh2);
scene.add(group2);
camera.position.z = 1000;
// spher2.rotation.x=Math.PI*1.5;
// loader.load('../HORSE_DEMO.fbx',(gltf)=>{
//   group2.add(gltf.scene);
// });
// mesh.position.x=1;
// mesh.position.y=10;
// mesh2.position.z=20;
// camera.position.x=-30;
mesh2.position.x = 1;
mesh2.position.y = 1;
mesh2.position.z = 10;
// mesh3.position.x=-1;
// mesh4.position.x=-1;
// mesh4.position.y=-1;
// mesh5.position.x=-1;
// mesh5.position.y=1;
// mesh6.position.x=1;
// mesh6.position.y=1;
// mesh.position.z=-6;
//  mesh.scale.x=.2;
//  mesh2.scale.x=.2;
//  mesh3.scale.x=.2;
//  mesh4.scale.x=.2;
//  mesh5.scale.x=.2;
//  mesh6.scale.x=.2;
// mesh.scale.y=2;
// mesh.scale.z=-.1;
// mesh.scale.z=-.1;
// mes.position.x=-10;
// const clock = new THREE.Clock();

// const controls = new OrbitControls(camera, canvas);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
// mesh.rotation.reorder("XYZ");
// mesh.rotation.y=Math.PI * .9;
// mesh.rotation.z=Math.PI*.4;
// mesh.rotation.z=1;

// mesh.position.set(1,-2,-2);
// console.log(mesh.position.distanceTo(camera.position));
// console.log(mesh.position.normalize());
// console.log(mesh.position.normalize().x - 0.5);
var deltatime = 0,
  i = 1;
const clock = new THREE.Clock();
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
const tick = () => {
  // const currentTime= Date.now();
  // const deltaTime=currentTime-time;
  // time=deltaTime;
  // group2.rotation.z+=.1;
  if (i) deltatime = clock.getElapsedTime();
  // else deltatime=0;
  // sphere2.rotation.z+=Math.sin(deltatime/40);
  // sphere.rotation.y+=Math.sin(deltatime/40);
  camera.position.x = Math.sin(cursor.x * Math.PI * 2) * 10;
  camera.position.z = Math.cos(cursor.x * Math.PI * 2) * 10;
  camera.position.y = -cursor.y * 10;
  controls.update();
  // console.log(cursor.x," cursor.y ",cursor.y);
  camera.lookAt(mesh.position);
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};
// window.addEventListener("click",()=>{
// i = !i;
// })
tick();
// import * as THREE from "three";
// import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
// import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
// import { saveAs } from "file-saver";

// const group = new THREE.Group();
// const loader4 = new SVGLoader();

// loader4.load("../Copilot_20260711_183541.svg", (data) => {
//   const paths = data.paths;

//   paths.forEach((path) => {
//     const shapes = path.toShapes(true);
//     shapes.forEach((shape) => {
//       const extrudeSettings = {
//         depth: 10,
//         bevelEnabled: true,
//         bevelThickness: 1,
//         bevelSize: 1,
//         bevelSegments: 2,
//       };
//       const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
//       const material = new THREE.MeshStandardMaterial({ color: 0x00ff99 });
//       const mesh = new THREE.Mesh(geometry, material);
//       group.add(mesh);
//     });
//   });

//   // Export to GLB
//   const exporter = new GLTFExporter();
//   exporter.parse(
//     group,
//     (glb) => {
//       const blob = new Blob([glb], { type: "model/gltf-binary" });
//       saveAs(blob, "model.glb");
//     },
//     { binary: true },
//   );
// });