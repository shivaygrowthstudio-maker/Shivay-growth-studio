import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Demo3DStageSceneProps {
  accentColor: string;
  activeIndex: number;
  theme?: 'dark' | 'light';
}

// Pre-allocated math helpers at module scope for zero per-frame GC
const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

export function Demo3DStageScene({
  accentColor,
  activeIndex,
  theme = 'dark',
}: Demo3DStageSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<string>(accentColor);
  const indexRef = useRef<number>(activeIndex);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    accentRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    indexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const bgHex = themeRef.current === 'dark' ? 0x070b14 : 0xf4ead9;
    scene.fog = new THREE.FogExp2(bgHex, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 3.2, 11.5);
    camera.lookAt(0, 0.4, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b1f14, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.8);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const accentPoint = new THREE.PointLight(accentRef.current, 3.5, 22, 1.5);
    accentPoint.position.set(0, 2.2, 2.5);
    scene.add(accentPoint);

    // Composite 6-part architectural 3D showcase podium + orbital rings
    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, -1.65, -1.2);
    scene.add(stageGroup);

    const baseDarkMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0x0f172a : 0x35100f,
      metalness: 0.72,
      roughness: 0.34,
    });

    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.16,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentRef.current),
      emissive: new THREE.Color(accentRef.current),
      emissiveIntensity: 0.45,
      metalness: 0.8,
      roughness: 0.2,
    });

    // 1. Lower stepped octagonal plinth
    const lowerPlinthGeo = new THREE.CylinderGeometry(4.4, 4.9, 0.28, 8);
    const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, baseDarkMat);
    lowerPlinth.position.y = 0.14;
    stageGroup.add(lowerPlinth);

    // 2. Upper brushed brass bezel ring
    const upperPlinthGeo = new THREE.CylinderGeometry(3.6, 3.85, 0.16, 32);
    const upperPlinth = new THREE.Mesh(upperPlinthGeo, brassTrimMat);
    upperPlinth.position.y = 0.34;
    stageGroup.add(upperPlinth);

    // 3. Inner luminous stage disc
    const discGeo = new THREE.CylinderGeometry(3.35, 3.35, 0.08, 48);
    const discMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0x111c36 : 0x240e10,
      metalness: 0.4,
      roughness: 0.5,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.position.y = 0.42;
    stageGroup.add(discMesh);

    // 4. Primary tilted orbital ring
    const outerRingGeo = new THREE.TorusGeometry(5.1, 0.045, 14, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, brassTrimMat);
    outerRing.position.y = 1.9;
    outerRing.rotation.x = Math.PI * 0.42;
    stageGroup.add(outerRing);

    // 5. Secondary counter-tilted accent ring
    const innerRingGeo = new THREE.TorusGeometry(4.1, 0.035, 12, 84);
    const innerRing = new THREE.Mesh(innerRingGeo, accentMat);
    innerRing.position.y = 2.05;
    innerRing.rotation.x = -Math.PI * 0.36;
    innerRing.rotation.y = 0.3;
    stageGroup.add(innerRing);

    // 6. Subtle floor perspective grid helper (non-Z-fighting offset)
    const gridHelper = new THREE.GridHelper(
      34,
      28,
      themeRef.current === 'dark' ? 0x3b82f6 : 0xc9a45c,
      themeRef.current === 'dark' ? 0x1e293b : 0xd6c3a3
    );
    gridHelper.position.y = -0.02;
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = themeRef.current === 'dark' ? 0.35 : 0.45;
    });
    stageGroup.add(gridHelper);

    // Instanced floating prism motes (zero GC)
    const moteCount = 42;
    const moteGeo = new THREE.OctahedronGeometry(0.085, 0);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(accentRef.current),
      emissiveIntensity: 0.5,
      metalness: 0.6,
      roughness: 0.25,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    motes.frustumCulled = false;

    const moteParams = Array.from({ length: moteCount }, (_, i) => ({
      angle: (i / moteCount) * Math.PI * 2,
      radius: 4.5 + ((i * 17) % 10) * 0.48,
      yBase: 0.4 + ((i * 23) % 10) * 0.36,
      speed: 0.14 + ((i * 7) % 5) * 0.04,
      scale: 0.65 + ((i * 13) % 6) * 0.14,
    }));

    for (let i = 0; i < moteCount; i++) {
      const p = moteParams[i];
      _dummy.position.set(Math.cos(p.angle) * p.radius, p.yBase, Math.sin(p.angle) * p.radius);
      _dummy.scale.setScalar(p.scale);
      _dummy.updateMatrix();
      motes.setMatrixAt(i, _dummy.matrix);
    }
    motes.computeBoundingSphere();
    stageGroup.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let currentRot = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const _fogTarget = new THREE.Color();
    const _plinthTarget = new THREE.Color();

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Smoothly adapt fog & plinth colors on theme switch
      const isDark = themeRef.current === 'dark';
      _fogTarget.setHex(isDark ? 0x070b14 : 0xf4ead9);
      _plinthTarget.setHex(isDark ? 0x0f172a : 0x35100f);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_fogTarget, Math.min(1, delta * 5));
      }
      baseDarkMat.color.lerp(_plinthTarget, Math.min(1, delta * 5));

      // Smoothly damp accent colors and stage rotation when demo changes
      _targetColor.set(accentRef.current);
      accentMat.color.lerp(_targetColor, Math.min(1, delta * 4));
      accentMat.emissive.lerp(_targetColor, Math.min(1, delta * 4));
      moteMat.emissive.lerp(_targetColor, Math.min(1, delta * 3));
      accentPoint.color.lerp(_targetColor, Math.min(1, delta * 4));

      const targetRot = indexRef.current * 0.45;
      currentRot = THREE.MathUtils.damp(currentRot, targetRot, 4.5, delta);
      lowerPlinth.rotation.y = currentRot * 0.5;
      outerRing.rotation.z = elapsed * 0.18 + currentRot;
      innerRing.rotation.z = -elapsed * 0.24 - currentRot * 0.7;

      for (let i = 0; i < moteCount; i++) {
        const p = moteParams[i];
        const a = p.angle + elapsed * p.speed + currentRot * 0.35;
        const y = p.yBase + Math.sin(elapsed * 1.4 + i) * 0.24;
        _dummy.position.set(Math.cos(a) * p.radius, y, Math.sin(a) * p.radius);
        _dummy.rotation.set(elapsed * 0.6 + i, elapsed * 0.8, 0);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        motes.setMatrixAt(i, _dummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    function handleResize() {
      if (!container || disposed) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      lowerPlinthGeo.dispose();
      upperPlinthGeo.dispose();
      discGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      moteGeo.dispose();
      baseDarkMat.dispose();
      brassTrimMat.dispose();
      accentMat.dispose();
      discMat.dispose();
      moteMat.dispose();
      gridMats.forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}
