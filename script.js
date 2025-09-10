const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({canvas: document.getElementById('gameCanvas')});
renderer.setSize(window.innerWidth, window.innerHeight);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

// Ground
const groundGeo = new THREE.BoxGeometry(10, 0.1, 50);
const groundMat = new THREE.MeshPhongMaterial({color:0x228B22});
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.position.z = -25;
scene.add(ground);

// Load Pushpa model
const loader = new THREE.GLTFLoader();
let pushpa;
loader.load('assets/pushpa_run.glb', (gltf) => {
    pushpa = gltf.scene;
    pushpa.scale.set(0.5,0.5,0.5);
    pushpa.position.set(0,0,0);
    scene.add(pushpa);
});

// Camera position
camera.position.z = 10;
camera.position.y = 5;
camera.lookAt(0,0,0);

// Player movement variables
let lane = 0; // -1 left, 0 center, 1 right

document.addEventListener("keydown", (e) => {
    if(e.key === "ArrowLeft") lane = Math.max(-1, lane-1);
    if(e.key === "ArrowRight") lane = Math.min(1, lane+1);
    if(e.key === " ") console.log("Jump!");
});

// Animate loop
function animate() {
    requestAnimationFrame(animate);
    if(pushpa) pushpa.position.x = lane * 2; // move lane
    renderer.render(scene, camera);
}
animate();
