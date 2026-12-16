import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Spatial3DCanvasProps {
  theme?: 'dark' | 'light';
}

export function Spatial3DCanvas({ theme = 'dark' }: Spatial3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check reduced motion
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Check WebGL support & software GL
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) return;

    const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const rendererStr = (gl as WebGLRenderingContext)
        .getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
        .toLowerCase();
      if (
        rendererStr.includes('swiftshader') ||
        rendererStr.includes('llvmpipe') ||
        rendererStr.includes('software')
      ) {
        return; // Avoid burning software CPU
      }
    }

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const isDark = theme === 'dark';

    // Soft fog
    const fogColor = isDark ? 0x070b14 : 0xfaf5ec;
    scene.fog = new THREE.FogExp2(fogColor, 0.015);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 150);
    camera.position.set(0, 0, 32);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // Materials based on theme
    const primaryColor = isDark ? 0x3b82f6 : 0xd97706;
    const accentColor = isDark ? 0xf59e0b : 0xb45309;
    const secondaryColor = isDark ? 0x10b981 : 0x8b5cf6;

    // Group for floating 3D shapes
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    // Create 14 floating wireframe and low-poly 3D nodes
    const geometries = [
      new THREE.IcosahedronGeometry(1.6, 0),
      new THREE.OctahedronGeometry(1.4, 0),
      new THREE.DodecahedronGeometry(1.5, 0),
      new THREE.TetrahedronGeometry(1.6, 0),
      new THREE.BoxGeometry(1.8, 1.8, 1.8),
      new THREE.TorusGeometry(1.4, 0.35, 8, 20),
    ];

    const meshes: {
      mesh: THREE.Object3D;
      rotSpeed: { x: number; y: number; z: number };
      floatSpeed: number;
      floatOffset: number;
      initialY: number;
    }[] = [];

    const numObjects = 12;
    for (let i = 0; i < numObjects; i++) {
      const geo = geometries[i % geometries.length];
      const color = i % 3 === 0 ? primaryColor : i % 3 === 1 ? accentColor : secondaryColor;

      // Inner wireframe
      const wireMat = new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.22 : 0.15,
      });
      const wireMesh = new THREE.Mesh(geo, wireMat);

      // Soft solid core
      const coreMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: isDark ? 0.05 : 0.03,
      });
      const coreMesh = new THREE.Mesh(geo, coreMat);
      coreMesh.scale.setScalar(0.96);

      const obj = new THREE.Group();
      obj.add(wireMesh);
      obj.add(coreMesh);

      // Distribute across depth & viewport
      const x = (Math.random() - 0.5) * 44;
      const y = (Math.random() - 0.5) * 36;
      const z = (Math.random() - 0.5) * 26 - 4;
      obj.position.set(x, y, z);

      shapesGroup.add(obj);

      meshes.push({
        mesh: obj,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.008,
          y: (Math.random() - 0.5) * 0.012,
          z: (Math.random() - 0.5) * 0.006,
        },
        floatSpeed: 0.8 + Math.random() * 0.8,
        floatOffset: Math.random() * Math.PI * 2,
        initialY: y,
      });
    }

    // 3D Star / Particle Constellation in depth
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 70;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x93c5fd : 0xd97706,
      size: 0.45,
      transparent: true,
      opacity: isDark ? 0.35 : 0.22,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Isometric 3D Grid Plane (tilted horizon)
    const gridHelper = new THREE.GridHelper(80, 40, primaryColor, accentColor);
    gridHelper.position.set(0, -14, -5);
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = isDark ? 0.12 : 0.08;
    scene.add(gridHelper);

    // Mouse Parallax
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    function handleMouseMove(e: MouseEvent) {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window Resize
    function handleResize() {
      if (!renderer) return;
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener('resize', handleResize);

    // Animation Loop with delta timing and pause on tab blur
    let animationFrameId: number;
    let clock = new THREE.Clock();

    function animate() {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse parallax interpolation
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      camera.position.x = mouseX * 4;
      camera.position.y = -mouseY * 3;
      camera.lookAt(0, 0, 0);

      // Rotate and float 3D polyhedrons
      for (let i = 0; i < meshes.length; i++) {
        const item = meshes[i];
        item.mesh.rotation.x += item.rotSpeed.x;
        item.mesh.rotation.y += item.rotSpeed.y;
        item.mesh.rotation.z += item.rotSpeed.z;
        item.mesh.position.y =
          item.initialY + Math.sin(elapsedTime * item.floatSpeed + item.floatOffset) * 0.8;
      }

      // Slowly rotate particle field
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = Math.sin(elapsedTime * 0.01) * 0.05;

      // Gently drift grid
      gridHelper.rotation.y = elapsedTime * 0.015;

      if (renderer) {
        renderer.render(scene, camera);
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      geometries.forEach((g) => g.dispose());
      particleGeo.dispose();
      particleMat.dispose();

      meshes.forEach((m) => {
        m.mesh.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((mat) => mat.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
      });

      if (renderer) {
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-85 transition-opacity duration-700"
    />
  );
}
