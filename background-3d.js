// Three.js Particle Wave Animation
// Three.js Rose Gold Particle Wave Animation
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    // Add subtle fog for depth
    scene.fog = new THREE.FogExp2(0x000000, 0.001);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // --- Texture Generation (Soft Glow) ---
    function createGlowTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');

        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(255, 20, 147, 0.8)'); // Deep Pink
        gradient.addColorStop(0.5, 'rgba(255, 182, 193, 0.2)'); // Light Pink
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);

        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }

    // --- Particles ---
    const particleCount = 1500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const separation = 100;
    const amountX = 50;
    const amountY = 30;

    let i = 0;
    for (let ix = 0; ix < amountX; ix++) {
        for (let iy = 0; iy < amountY; iy++) {
            positions[i] = ix * separation - ((amountX * separation) / 2); // x
            positions[i + 1] = 0; // y (will be animated)
            positions[i + 2] = iy * separation - ((amountY * separation) / 2); // z

            scales[i / 3] = 1;
            i += 3;
        }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    const material = new THREE.PointsMaterial({
        size: 15,
        map: createGlowTexture(),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xffc0cb // Pink base
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(500, 500, 500);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xff1493, 0.8); // Pink light
    pointLight2.position.set(-500, -500, 500);
    scene.add(pointLight2);

    // --- 3D Shapes ---
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    // 1. Dark Torus (Black Glossy)
    const torusGeometry = new THREE.TorusGeometry(80, 25, 16, 100);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x111111,
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-300, 100, -200);
    shapesGroup.add(torus);

    // 2. Purple Twist (Torus Knot)
    const knotGeometry = new THREE.TorusKnotGeometry(60, 15, 100, 16);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x4b0082, // Indigo/Deep Purple
        metalness: 0.5,
        roughness: 0.2,
        emissive: 0x220044,
        emissiveIntensity: 0.2
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    knot.position.set(350, -150, -300);
    shapesGroup.add(knot);

    // 3. Rose Gold Sphere
    const sphereGeometry = new THREE.SphereGeometry(50, 32, 32);
    const sphereMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xe0bfb8, // Rose Gold
        metalness: 1.0,
        roughness: 0.2,
        clearcoat: 0.8
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(100, 200, -400);
    shapesGroup.add(sphere);


    // --- Interaction ---
    let mouseX = 0;
    let mouseY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX - windowHalfX;
        mouseY = event.clientY - windowHalfY;
    });

    // --- Animation ---
    let count = 0;

    function animate() {
        requestAnimationFrame(animate);

        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.position.y += (-mouseY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        const positions = particles.geometry.attributes.position.array;
        const scales = particles.geometry.attributes.scale.array;

        let i = 0;
        let j = 0;

        for (let ix = 0; ix < amountX; ix++) {
            for (let iy = 0; iy < amountY; iy++) {
                // Wave calculation
                positions[i + 1] = (Math.sin((ix + count) * 0.3) * 50) +
                    (Math.sin((iy + count) * 0.5) * 50);

                // Scale pulse
                scales[j] = (Math.sin((ix + count) * 0.3) + 1) * 10 +
                    (Math.sin((iy + count) * 0.5) + 1) * 10;

                i += 3;
                j++;
            }
        }

        particles.geometry.attributes.position.needsUpdate = true;
        particles.geometry.attributes.scale.needsUpdate = true;

        // Animate Shapes
        torus.rotation.x += 0.005;
        torus.rotation.y += 0.005;
        torus.position.y += Math.sin(count * 0.5) * 0.5;

        knot.rotation.x -= 0.005;
        knot.rotation.y -= 0.005;
        knot.position.y += Math.cos(count * 0.5) * 0.5;

        sphere.rotation.x += 0.002;
        sphere.rotation.y += 0.002;
        sphere.position.y += Math.sin(count * 0.3) * 0.5;


        count += 0.05; // Speed of wave

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});
