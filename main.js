
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.2, 5.5); 
camera.lookAt(0, 0.8, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);


const ambientLight = new THREE.AmbientLight(0x0a0a15, 1);
scene.add(ambientLight);

const lampLight = new THREE.SpotLight(0xfff0dd, 0.2, 15, Math.PI / 4, 0.5, 1); 
lampLight.position.set(0, 3.5, 0); 
lampLight.castShadow = true;
scene.add(lampLight);


const lampGroup = new THREE.Group();

const wireGeo = new THREE.CylinderGeometry(0.015, 0.015, 2.5, 8);
const wireMat = new THREE.MeshBasicMaterial({ color: 0x333333 }); 
const wire = new THREE.Mesh(wireGeo, wireMat);
wire.position.y = 1.25;
lampGroup.add(wire);

const bulbGeo = new THREE.SphereGeometry(0.18, 16, 16);
const bulbMat = new THREE.MeshBasicMaterial({ color: 0x555544 }); 
const bulb = new THREE.Mesh(bulbGeo, bulbMat);
bulb.position.y = 0;
lampGroup.add(bulb);

lampGroup.position.set(0, 2.2, 0); 
scene.add(lampGroup);

lampLight.position.copy(lampGroup.position);

const laptopGroup = new THREE.Group();

const baseGeo = new THREE.BoxGeometry(2.5, 0.08, 1.8);
const laptopMat = new THREE.MeshStandardMaterial({ color: 0x222228, roughness: 0.4 });
const laptopBase = new THREE.Mesh(baseGeo, laptopMat);
laptopBase.position.y = -0.04;
laptopBase.receiveShadow = true;
laptopGroup.add(laptopBase);

const lidGroup = new THREE.Group(); 
lidGroup.position.set(0, 0, -0.9); 

const lidGeo = new THREE.BoxGeometry(2.5, 1.7, 0.06);
const laptopLid = new THREE.Mesh(lidGeo, laptopMat);
laptopLid.position.y = 0.85; 
laptopLid.castShadow = true;
lidGroup.add(laptopLid);

const screenGeo = new THREE.PlaneGeometry(2.4, 1.6);
const screenMat = new THREE.MeshBasicMaterial({ color: 0x000000 }); 
const laptopScreen = new THREE.Mesh(screenGeo, screenMat);
laptopScreen.position.set(0, 0.85, 0.031); 
lidGroup.add(laptopScreen);

lidGroup.rotation.x = Math.PI / 2; 

laptopGroup.add(lidGroup);
laptopGroup.position.set(0, -0.5, 0); 
scene.add(laptopGroup);

let isClicked = false;

window.addEventListener('click', (e) => {
    if (isClicked || e.target.id === 'enter-btn') return; 
    isClicked = true;

    document.getElementById('intro-overlay').style.opacity = 0;

    const tl = gsap.timeline();

    tl.to(lampLight, { intensity: 4, duration: 0.1 });
    tl.to(bulbMat.color, { r: 1, g: 0.95, b: 0.8, duration: 0.1 }, "<");

    tl.to(lampGroup.position, { y: 6, duration: 2, ease: "power2.inOut" }, "+=0.3");
    tl.to(lampLight.position, { y: 6, duration: 2, ease: "power2.inOut" }, "<");

    tl.to(lidGroup.rotation, { x: -0.2, duration: 2, ease: "back.out(1.2)" }, "-=0.5");
    tl.to(screenMat.color, { r: 0.05, g: 0.05, b: 0.1, duration: 0.5 }, "-=1");

    tl.call(() => {
        const gui = document.getElementById('portfolio-interface');
        gui.style.display = 'block';
        setTimeout(() => gui.style.opacity = 1, 50);
    });
});

document.getElementById('enter-btn').addEventListener('click', () => {
    document.getElementById('portfolio-interface').style.opacity = 0;

    const zoomTl = gsap.timeline();
    
    zoomTl.to(camera.position, { x: 0, y: 0.25, z: 1.1, duration: 1.5, ease: "power4.in" });
    
    zoomTl.call(() => {
        window.location.href = "https://aliomar012-droid.github.io/portofolio/"; 
    });
});


function animate() {
    requestAnimationFrame(animate);
    
    if (!isClicked) {
        laptopGroup.rotation.y = Math.sin(Date.now() * 0.001) * 0.05;
    }
    
    renderer.render(scene, camera);
}
animate();

// ==========================================
// 6. تشغيل الرندرة وتحديث الأبعاد (الريسبونسف الذكي)
// ==========================================
function animate() {
    requestAnimationFrame(animate);
    
    // دوران خفيف جداً تلميحي للاب توب في البداية لجعل المشهد حيوي
    if (!isClicked) {
        laptopGroup.rotation.y = Math.sin(Date.now() * 0.001) * 0.05;
    }
    
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    if (width < 768) { 
        camera.position.set(0, 1.6, 7.5);
    } else {
        if (!isClicked) {
            camera.position.set(0, 1.2, 5.5);
        }
    }
});

window.dispatchEvent(new Event('resize'));