import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  accentHex?: number;
}

/**
 * Interactive Three.js WebGL 3D ambient showcase background
 * Powered by mrdoob/three.js with smooth pointer parallax & automatic GPU cleanup
 */
export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ accentHex = 0xffef00 }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect OS reduced-motion preference
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    // Subtle studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(accentHex, 2.2, 22);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.8, 22);
    rimLight.position.set(-5, -2.5, 4);
    scene.add(rimLight);

    // Group for floating 3D geometric tech elements
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Wireframe Icosahedron (Right stage orbital)
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: 0x820000,
      emissiveIntensity: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(2.5, 0.1, -1.2);
    rootGroup.add(icoMesh);

    // 2. Orbiting metallic torus ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.032, 16, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.34,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(2.4, 0.05, -1.5);
    ringMesh.rotation.x = Math.PI * 0.34;
    ringMesh.rotation.y = Math.PI * 0.18;
    rootGroup.add(ringMesh);

    // 3. Secondary subtle accent octahedron on left depth
    const octGeo = new THREE.OctahedronGeometry(0.95, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    octMesh.position.set(-3.8, -1.35, -1.8);
    rootGroup.add(octMesh);

    // 4. 3D Starfield / Luminous Tech Particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffef00,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      icoMesh.rotation.x = t * 0.18;
      icoMesh.rotation.y = t * 0.24;
      ringMesh.rotation.z = t * 0.16;
      octMesh.rotation.x = -t * 0.22;
      octMesh.rotation.y = t * 0.3;
      particles.rotation.y = t * 0.03;

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      icoGeo.dispose();
      icoMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [accentHex]);

  return <div ref={mountRef} className="hero-3d-canvas" aria-hidden="true" />;
};
