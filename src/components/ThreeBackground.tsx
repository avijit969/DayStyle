import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    rendererRef.current = renderer;
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0xff69b4, 0.6, 50);
    pointLight1.position.set(-20, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x9966cc, 0.6, 50);
    pointLight2.position.set(20, 10, 10);
    scene.add(pointLight2);

    // Create floating beauty products
    const beautyObjects: THREE.Mesh[] = [];

    // Lipstick tubes
    const lipstickGeometry = new THREE.CylinderGeometry(0.3, 0.35, 2, 8);
    const lipstickMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xff1493,
      shininess: 100,
      specular: 0x111111
    });
    
    for (let i = 0; i < 8; i++) {
      const lipstick = new THREE.Mesh(lipstickGeometry, lipstickMaterial);
      lipstick.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
      lipstick.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      lipstick.castShadow = true;
      scene.add(lipstick);
      beautyObjects.push(lipstick);
    }

    // Perfume bottles
    const bottleGeometry = new THREE.SphereGeometry(0.8, 8, 6);
    const bottleMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xffd700,
      transparent: true,
      opacity: 0.8,
      shininess: 200
    });
    
    for (let i = 0; i < 6; i++) {
      const bottle = new THREE.Mesh(bottleGeometry, bottleMaterial);
      bottle.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 15
      );
      bottle.castShadow = true;
      scene.add(bottle);
      beautyObjects.push(bottle);
    }

    // Geometric crystals
    const crystalGeometry = new THREE.OctahedronGeometry(1);
    const crystalMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xda70d6,
      transparent: true,
      opacity: 0.7,
      shininess: 300
    });
    
    for (let i = 0; i < 10; i++) {
      const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
      crystal.position.set(
        (Math.random() - 0.5) * 45,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 25
      );
      crystal.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      crystal.castShadow = true;
      scene.add(crystal);
      beautyObjects.push(crystal);
    }

    // Particle system
    const particleCount = 200;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const color = new THREE.Color();
      color.setHSL(Math.random() * 0.3 + 0.8, 0.7, 0.6);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    camera.position.set(0, 0, 30);

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.01;

      // Rotate beauty objects
      beautyObjects.forEach((obj, index) => {
        obj.rotation.x += 0.005 + index * 0.0001;
        obj.rotation.y += 0.003 + index * 0.0001;
        obj.position.y += Math.sin(time + index) * 0.02;
        obj.position.x += Math.cos(time + index * 0.5) * 0.01;
      });

      // Animate particle system
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(time + i * 0.1) * 0.02;
        positions[i * 3] += Math.cos(time + i * 0.05) * 0.01;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Animate lights
      pointLight1.intensity = 0.4 + Math.sin(time * 2) * 0.2;
      pointLight2.intensity = 0.4 + Math.cos(time * 1.5) * 0.2;

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!renderer || !mountRef.current) return;
      
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      
      if (mountRef.current && renderer) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose of Three.js objects
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      
      renderer?.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}