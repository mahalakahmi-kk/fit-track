class ThreeViewer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = new THREE.Scene();
        this.scene.background = null; // Transparent for cyberpunk look

        this.camera = new THREE.PerspectiveCamera(45, this.container.clientWidth / this.container.clientHeight, 0.1, 100);
        this.camera.position.set(0, 1.2, 3.5);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);

        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.enablePan = false;
        this.controls.minDistance = 2;
        this.controls.maxDistance = 6;
        this.controls.target.set(0, 1, 0);

        const ambientLight = new THREE.AmbientLight(0x3b82f6, 1.5);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0x3b82f6, 2);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        const redLight = new THREE.PointLight(0xff0000, 1);
        redLight.position.set(-5, 2, -2);
        this.scene.add(redLight);

        this.nodes = {};
        this.highlightedMeshes = [];
        this.loadModel();

        window.addEventListener('resize', this.onWindowResize.bind(this));
        this.animate();
    }

    loadModel() {
        const loader = new THREE.GLTFLoader();
        loader.load('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/man/model.gltf', (gltf) => {
            const model = gltf.scene;
            model.scale.set(1.5, 1.5, 1.5);
            model.position.set(0, 0, 0);
            this.scene.add(model);

            model.traverse((child) => {
                if (child.isMesh) {
                    this.nodes[child.name.toLowerCase()] = child;
                    child.material = this.createHolographicMaterial(false);
                }
            });

            this.createHologramParticles(model);
        });
    }

    createHolographicMaterial(isHighlighted) {
        return new THREE.MeshStandardMaterial({
            color: isHighlighted ? 0xff3333 : 0x3b82f6,
            emissive: isHighlighted ? 0xff0000 : 0x1e3a8a,
            emissiveIntensity: isHighlighted ? 5 : 0.5,
            metalness: 1,
            roughness: 0,
            transparent: true,
            opacity: isHighlighted ? 0.9 : 0.15,
            wireframe: !isHighlighted
        });
    }

    createHologramParticles(model) {
        const positions = [];
        model.traverse((child) => {
            if (child.isMesh && child.geometry) {
                const attr = child.geometry.attributes.position;
                const matrix = child.matrixWorld;
                const tempVec = new THREE.Vector3();

                for (let i = 0; i < attr.count; i += 8) { // Performance optimized downsampling
                    tempVec.set(attr.getX(i), attr.getY(i), attr.getZ(i));
                    tempVec.applyMatrix4(matrix);
                    positions.push(tempVec.x, tempVec.y, tempVec.z);
                }
            }
        });

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            color: 0x3b82f6,
            size: 0.015,
            transparent: true,
            opacity: 0.4,
            sizeAttenuation: true
        });

        const points = new THREE.Points(geometry, material);
        this.scene.add(points);
    }

    highlightMuscles(muscleGroup) {
        const muscles = muscleGroup.toLowerCase().split(/[,\s&/]+/).map(m => m.trim());

        // Reset previous
        Object.values(this.nodes).forEach(mesh => {
            mesh.material = this.createHolographicMaterial(false);
        });

        // Highlight new
        muscles.forEach(m => {
            Object.keys(this.nodes).forEach(key => {
                if (key.includes(m) || m.includes(key)) {
                    this.nodes[key].material = this.createHolographicMaterial(true);
                }
            });
        });
    }

    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        if (this.controls) this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}
