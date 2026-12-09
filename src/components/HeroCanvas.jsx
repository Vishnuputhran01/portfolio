import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export default function HeroCanvas({ theme }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let animationId;
    let renderer;
    let scene;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
      camera.position.z = 8.5;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const isDark = theme === 'dark';
      const primaryColor = isDark ? 0x22d3ee : 0x0891b2;
      const secondaryColor = isDark ? 0x8b5cf6 : 0x6d28d9;

      // Group that responds to mouse parallax
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Particle field
      const particleCount = window.innerWidth < 768 ? 75 : 140;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const c1 = new THREE.Color(primaryColor);
      const c2 = new THREE.Color(secondaryColor);

      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

        const mixed = c1.clone().lerp(c2, Math.random());
        colors[i * 3] = mixed.r;
        colors[i * 3 + 1] = mixed.g;
        colors[i * 3 + 2] = mixed.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: isDark ? 0.065 : 0.075,
        vertexColors: true,
        transparent: true,
        opacity: isDark ? 0.85 : 0.65,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);

      // Network links between nearby particles
      const linePositions = [];
      const maxDist = 2.45;
      for (let i = 0; i < particleCount; i += 1) {
        for (let j = i + 1; j < particleCount; j += 1) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
            linePositions.push(
              positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
              positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
            );
          }
        }
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: isDark ? 0.14 : 0.12,
      });
      const networkLines = new THREE.LineSegments(lineGeo, lineMat);
      rootGroup.add(networkLines);

      // Floating geometric security core on the right side
      const coreGroup = new THREE.Group();
      coreGroup.position.set(window.innerWidth < 768 ? 0 : 2.8, 0.2, -0.5);
      rootGroup.add(coreGroup);

      const outerGeo = new THREE.IcosahedronGeometry(1.75, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: primaryColor,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.22 : 0.18,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      coreGroup.add(outerMesh);

      const innerGeo = new THREE.OctahedronGeometry(0.95, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.35 : 0.26,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreGroup.add(innerMesh);

      // Mouse interaction targets
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (event) => {
        const nx = (event.clientX / window.innerWidth) * 2 - 1;
        const ny = -(event.clientY / window.innerHeight) * 2 + 1;
        targetX = nx * 0.45;
        targetY = ny * 0.3;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        coreGroup.position.x = w < 768 ? 0 : 2.8;
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('resize', handleResize);

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        const clock = new THREE.Clock();
        const renderLoop = () => {
          const elapsed = clock.getElapsedTime();
          rootGroup.rotation.y += (targetX * 0.45 - rootGroup.rotation.y) * 0.04;
          rootGroup.rotation.x += (targetY * 0.3 - rootGroup.rotation.x) * 0.04;

          particles.rotation.y = elapsed * 0.025;
          networkLines.rotation.y = elapsed * 0.025;

          outerMesh.rotation.y = elapsed * 0.18;
          outerMesh.rotation.x = elapsed * 0.09;
          innerMesh.rotation.y = -elapsed * 0.28;
          innerMesh.rotation.z = elapsed * 0.14;

          renderer.render(scene, camera);
          animationId = requestAnimationFrame(renderLoop);
        };
        renderLoop();
      }

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (animationId) cancelAnimationFrame(animationId);
        particleGeo.dispose();
        particleMat.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, [theme, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    />
  );
}
