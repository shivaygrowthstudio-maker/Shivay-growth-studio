import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Maximize2,
  Minimize2,
  Palette,
  RotateCcw,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BUSINESS_DEMOS, BusinessDemo, DemoCategory } from '../data/demos';

interface Studio3DWorldProps {
  onOpenDemo: (demo: BusinessDemo) => void;
  onSelectCategory?: (category: DemoCategory) => void;
  isFullScreenMode?: boolean;
  onToggleFullScreen?: () => void;
  className?: string;
}

type CameraPreset = 'isometric' | 'core' | 'hubs' | 'top';
type StudioTheme = 'royal' | 'cyber' | 'emerald' | 'daylight';

interface HubMetadata {
  id: DemoCategory;
  name: string;
  nameHi: string;
  desc: string;
  color: string;
  demoId: number;
  sampleName: string;
  position: [number, number, number];
}

const HUBS_CONFIG: HubMetadata[] = [
  {
    id: 'food',
    name: 'Food & Dining Hub',
    nameHi: 'फ़ूड, टिफ़िन व हेरिटेज डाइनिंग',
    desc: 'Kashipur Vegetable Hub, Prakash Mart, Shivay Heritage 1964 & FoodCosta',
    color: '#f97316',
    demoId: 1,
    sampleName: 'Weekend Kitchen',
    position: [7, 0, 0],
  },
  {
    id: 'fashion',
    name: 'Fashion & Boutique Studio',
    nameHi: 'फ़ैशन, साड़ी व डिज़ाइनर बुटीक',
    desc: 'Rajendra Saree Emporium, Aanchal Boutique & NEW LOOK',
    color: '#ec4899',
    demoId: 6,
    sampleName: 'Rajendra Saree',
    position: [2.16, 0, 6.66],
  },
  {
    id: 'education',
    name: 'Education & Coaching Hub',
    nameHi: 'कोचिंग, UPSC व करियर एकेडमी',
    desc: 'Diksha Classes, Disha Education, Bhuvika, Nalanda IAS & Civils Club',
    color: '#eab308',
    demoId: 9,
    sampleName: 'Diksha Classes',
    position: [-5.66, 0, 4.11],
  },
  {
    id: 'automation',
    name: 'WhatsApp Automation & CRM',
    nameHi: 'WhatsApp ऑटोमेशन, CRM व बॉट',
    desc: 'VyaparWA CRM, PartyPilot Bakery Orders & Bot Ecosystem',
    color: '#22c55e',
    demoId: 17,
    sampleName: 'VyaparWA CRM',
    position: [-5.66, 0, -4.11],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Dental Pavilion',
    nameHi: 'डेंटल क्लिनिक, अपॉइंटमेंट व हेल्थकेयर',
    desc: 'SmileCare Dental Clinic, Doctor Profiles & Online Slot Booking',
    color: '#06b6d4',
    demoId: 18,
    sampleName: 'SmileCare Dental',
    position: [2.16, 0, -6.66],
  },
];

const THEME_PALETTES: Record<
  StudioTheme,
  {
    name: string;
    bg: number;
    platform: number;
    accent: number;
    gold: number;
    fog: number;
  }
> = {
  royal: {
    name: 'Royal Maroon & Gold',
    bg: 0x140707,
    platform: 0x240e10,
    accent: 0xc9a45c,
    gold: 0xf1d89b,
    fog: 0x140707,
  },
  cyber: {
    name: 'Cyberpunk Obsidian',
    bg: 0x070b14,
    platform: 0x0f172a,
    accent: 0x38bdf8,
    gold: 0xa855f7,
    fog: 0x070b14,
  },
  emerald: {
    name: 'Emerald Wealth',
    bg: 0x061a12,
    platform: 0x0e2e21,
    accent: 0x10b981,
    gold: 0xfbbf24,
    fog: 0x061a12,
  },
  daylight: {
    name: 'Clean Studio Daylight',
    bg: 0xf5efe6,
    platform: 0xe2d7c5,
    accent: 0x8a6016,
    gold: 0x473933,
    fog: 0xf5efe6,
  },
};

export function Studio3DWorld({
  onOpenDemo,
  onSelectCategory,
  isFullScreenMode = false,
  onToggleFullScreen,
  className = '',
}: Studio3DWorldProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  // UI state
  const [activePreset, setActivePreset] = useState<CameraPreset>('isometric');
  const [explodedVal, setExplodedVal] = useState<number>(0);
  const [activeTheme, setActiveTheme] = useState<StudioTheme>('royal');
  const [controlsCollapsed, setControlsCollapsed] = useState<boolean>(false);
  const [selectedHub, setSelectedHub] = useState<HubMetadata | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  // Refs for animation loop & interactions
  const explodedRef = useRef<number>(0);
  const currentTargetPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, 0));
  const currentCamPos = useRef<THREE.Vector3>(new THREE.Vector3(18, 15, 18));
  const desiredTargetPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, 0));
  const desiredCamPos = useRef<THREE.Vector3>(new THREE.Vector3(18, 15, 18));
  const isTransitioningCamera = useRef<boolean>(false);

  // Web Audio Context synthesizer for zero 404s
  const audioCtxRef = useRef<AudioContext | null>(null);

  function playProceduralSound(type: 'click' | 'chime' | 'warp') {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext ||
          (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'chime') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.setValueAtTime(880, now + 0.08); // A5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.25);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch {
      // AudioContext unavailable or restricted
    }
  }

  // Update explodedRef smoothly
  useEffect(() => {
    explodedRef.current = explodedVal;
  }, [explodedVal]);

  function switchCameraPreset(preset: CameraPreset) {
    setActivePreset(preset);
    playProceduralSound('chime');
    isTransitioningCamera.current = true;

    if (preset === 'isometric') {
      desiredCamPos.current.set(18, 14, 18);
      desiredTargetPos.current.set(0, 1.5, 0);
    } else if (preset === 'core') {
      desiredCamPos.current.set(0, 4.5, 11);
      desiredTargetPos.current.set(0, 2.5, 0);
    } else if (preset === 'hubs') {
      desiredCamPos.current.set(13, 6, 12);
      desiredTargetPos.current.set(4, 1.8, 2);
    } else if (preset === 'top') {
      desiredCamPos.current.set(0, 26, 0.01);
      desiredTargetPos.current.set(0, 0, 0);
    }
  }

  function handleSelectHub(hub: HubMetadata) {
    setSelectedHub(hub);
    playProceduralSound('chime');
    isTransitioningCamera.current = true;
    const [hx, , hz] = hub.position;
    desiredCamPos.current.set(hx * 1.5 + 4, 6.5, hz * 1.5 + 4);
    desiredTargetPos.current.set(hx, 2, hz);
  }

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL guard
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // Scene
    const scene = new THREE.Scene();
    const curTheme = THEME_PALETTES[activeTheme];
    scene.background = new THREE.Color(curTheme.bg);
    scene.fog = new THREE.FogExp2(curTheme.fog, 0.022);

    // Camera
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.copy(currentCamPos.current);

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.replaceChildren(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 45;
    controls.target.copy(currentTargetPos.current);

    controls.addEventListener('start', () => {
      isTransitioningCamera.current = false;
    });

    // PMREM Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xfff3e0, 0x0b1120, 0.9);
    hemiLight.position.set(0, 30, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.8);
    keyLight.position.set(14, 22, 14);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      const d = 16;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.4);
    rimLight.position.set(-14, 12, -14);
    scene.add(rimLight);

    // Master 3D World Hierarchy Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Layer Groups for Exploded View
    const layer0Floor = new THREE.Group();
    const layer1Circuits = new THREE.Group();
    const layer2Hubs = new THREE.Group();
    const layer3Beacons = new THREE.Group();
    const layer4Satellites = new THREE.Group();
    worldGroup.add(layer0Floor, layer1Circuits, layer2Hubs, layer3Beacons, layer4Satellites);

    // 1. Procedural Floor Base (Tiered Hexagonal Island)
    const platformRadius = 11;
    const platformGeo = new THREE.CylinderGeometry(platformRadius, platformRadius + 0.6, 0.8, 32);
    const platformMat = new THREE.MeshStandardMaterial({
      color: curTheme.platform,
      metalness: 0.65,
      roughness: 0.35,
    });
    const platformMesh = new THREE.Mesh(platformGeo, platformMat);
    platformMesh.position.y = -0.4;
    platformMesh.receiveShadow = !isSoftwareGl;
    layer0Floor.add(platformMesh);

    // Beveled rim ring
    const rimGeo = new THREE.TorusGeometry(platformRadius + 0.1, 0.18, 16, 64);
    const goldMat = new THREE.MeshStandardMaterial({
      color: curTheme.accent,
      metalness: 0.95,
      roughness: 0.15,
    });
    const rimMesh = new THREE.Mesh(rimGeo, goldMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 0.02;
    layer0Floor.add(rimMesh);

    // Contact shadow plane
    const shadowGeo = new THREE.PlaneGeometry(30, 30);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const radGrad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 120);
    radGrad.addColorStop(0, 'rgba(0,0,0,0.6)');
    radGrad.addColorStop(0.6, 'rgba(0,0,0,0.25)');
    radGrad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = radGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -0.82;
    layer0Floor.add(shadowMesh);

    // 2. Layer 1: Glowing Digital Grid Lines
    const gridHelper = new THREE.PolarGridHelper(10, 8, 8, 64, curTheme.accent, curTheme.gold);
    gridHelper.position.y = 0.04;
    layer1Circuits.add(gridHelper);

    // 3. Central Hero: Shivay Growth Obelisk
    const obeliskGroup = new THREE.Group();
    obeliskGroup.position.set(0, 0, 0);

    // Pedestal
    const pedGeo = new THREE.CylinderGeometry(1.4, 1.7, 0.9, 8);
    const pedMat = new THREE.MeshStandardMaterial({
      color: curTheme.platform,
      metalness: 0.8,
      roughness: 0.2,
    });
    const pedMesh = new THREE.Mesh(pedGeo, pedMat);
    pedMesh.position.y = 0.45;
    pedMesh.castShadow = !isSoftwareGl;
    obeliskGroup.add(pedMesh);

    // Central Monolith Prism
    const prismGeo = new THREE.OctahedronGeometry(1.6, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: curTheme.accent,
      emissive: curTheme.accent,
      emissiveIntensity: 0.25,
      metalness: 0.95,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    prismMesh.position.y = 2.4;
    prismMesh.castShadow = !isSoftwareGl;
    obeliskGroup.add(prismMesh);

    // Orbiting Golden Halo Ring
    const haloGeo = new THREE.TorusGeometry(2.3, 0.06, 16, 64);
    const haloMesh = new THREE.Mesh(haloGeo, goldMat);
    haloMesh.rotation.x = Math.PI / 3;
    haloMesh.position.y = 2.4;
    obeliskGroup.add(haloMesh);

    layer2Hubs.add(obeliskGroup);

    // 4. Interactive Radial Business Hubs
    const hubInteractiveMeshes: { mesh: THREE.Mesh; data: HubMetadata }[] = [];

    HUBS_CONFIG.forEach((hub) => {
      const hubGroup = new THREE.Group();
      hubGroup.position.set(...hub.position);

      // Hub Platform Island
      const hBaseGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.5, 16);
      const hBaseMat = new THREE.MeshStandardMaterial({
        color: curTheme.platform,
        metalness: 0.7,
        roughness: 0.25,
      });
      const hBaseMesh = new THREE.Mesh(hBaseGeo, hBaseMat);
      hBaseMesh.position.y = 0.25;
      hBaseMesh.castShadow = !isSoftwareGl;
      hBaseMesh.receiveShadow = !isSoftwareGl;
      hubGroup.add(hBaseMesh);

      // Color Beacon Ring
      const hubColor = new THREE.Color(hub.color);
      const ringGeo = new THREE.TorusGeometry(1.62, 0.08, 12, 32);
      const ringMat = new THREE.MeshStandardMaterial({
        color: hubColor,
        emissive: hubColor,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.y = 0.52;
      hubGroup.add(ringMesh);

      // Domain-Specific Procedural Architecture
      if (hub.id === 'food') {
        // Restaurant / Dhaba Pavilion
        const canopyGeo = new THREE.ConeGeometry(1.1, 0.6, 6);
        const canopyMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.4 });
        const canopy = new THREE.Mesh(canopyGeo, canopyMat);
        canopy.position.y = 1.35;
        canopy.castShadow = !isSoftwareGl;
        hubGroup.add(canopy);

        // Dining Pillars
        for (let i = 0; i < 4; i++) {
          const pilGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.7, 8);
          const pil = new THREE.Mesh(pilGeo, goldMat);
          const a = (i * Math.PI) / 2;
          pil.position.set(Math.cos(a) * 0.7, 0.85, Math.sin(a) * 0.7);
          hubGroup.add(pil);
        }
      } else if (hub.id === 'fashion') {
        // Boutique Runway & Arch
        const archGeo = new THREE.TorusGeometry(0.75, 0.08, 12, 24, Math.PI);
        const archMat = new THREE.MeshStandardMaterial({ color: 0xdb2777, metalness: 0.8, roughness: 0.2 });
        const arch = new THREE.Mesh(archGeo, archMat);
        arch.position.y = 0.8;
        arch.rotation.z = 0;
        hubGroup.add(arch);

        const mannequinGeo = new THREE.CapsuleGeometry(0.18, 0.6, 8, 16);
        const manMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.1 });
        const mannequin = new THREE.Mesh(mannequinGeo, manMat);
        mannequin.position.y = 0.85;
        hubGroup.add(mannequin);
      } else if (hub.id === 'education') {
        // Academy Tower
        const tier1 = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.4, 1.2),
          new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.7, roughness: 0.3 })
        );
        tier1.position.y = 0.7;
        hubGroup.add(tier1);

        const tier2 = new THREE.Mesh(
          new THREE.BoxGeometry(0.8, 0.4, 0.8),
          new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.2 })
        );
        tier2.position.y = 1.1;
        hubGroup.add(tier2);

        const capCrest = new THREE.Mesh(
          new THREE.ConeGeometry(0.5, 0.35, 4),
          new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.5, roughness: 0.3 })
        );
        capCrest.position.y = 1.45;
        capCrest.rotation.y = Math.PI / 4;
        hubGroup.add(capCrest);
      } else if (hub.id === 'automation') {
        // WhatsApp Robot Engine & CRM Server
        const botGeo = new THREE.SphereGeometry(0.45, 16, 16);
        const botMat = new THREE.MeshStandardMaterial({
          color: 0x128c7e,
          emissive: 0x22c55e,
          emissiveIntensity: 0.4,
          metalness: 0.9,
          roughness: 0.2,
        });
        const botMesh = new THREE.Mesh(botGeo, botMat);
        botMesh.position.y = 1.05;
        hubGroup.add(botMesh);

        const satRing = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.04, 8, 32), goldMat);
        satRing.position.y = 1.05;
        satRing.rotation.x = Math.PI / 3;
        hubGroup.add(satRing);
      } else {
        // Healthcare & Dental Pavilion
        const crossH = new THREE.Mesh(
          new THREE.BoxGeometry(0.8, 0.25, 0.25),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.3 })
        );
        crossH.position.y = 1.05;
        hubGroup.add(crossH);

        const crossV = new THREE.Mesh(
          new THREE.BoxGeometry(0.25, 0.8, 0.25),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.3 })
        );
        crossV.position.y = 1.05;
        hubGroup.add(crossV);
      }

      // Invisible Raycasting Click Target Box
      const hitBoxGeo = new THREE.CylinderGeometry(1.8, 1.8, 2.4, 12);
      const hitBoxMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 });
      const hitBox = new THREE.Mesh(hitBoxGeo, hitBoxMat);
      hitBox.position.y = 1.2;
      hubGroup.add(hitBox);

      hitBox.userData = { hub };
      hubInteractiveMeshes.push({ mesh: hitBox, data: hub });

      layer2Hubs.add(hubGroup);
    });

    // 5. Orbiting Stars / Particle Constellation
    const particleCount = 450;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 6 + Math.random() * 12;
      const angle = Math.random() * Math.PI * 2;
      const py = (Math.random() - 0.5) * 8 + 2;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: curTheme.accent,
      size: 0.12,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    layer4Satellites.add(particleSystem);

    // Raycaster for Pointer Hover & Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    function onPointerMove(e: MouseEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerDown(e: MouseEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const targets = hubInteractiveMeshes.map((m) => m.mesh);
      const hits = raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const selected = hits[0].object.userData?.hub as HubMetadata | undefined;
        if (selected) {
          handleSelectHub(selected);
        }
      }
    }

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Resize Handler (handles window resize AND fullscreen/container changes)
    function handleResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', handleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    // Render / Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    function tick() {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Camera Smooth Damping when transitioning presets
      if (isTransitioningCamera.current) {
        currentCamPos.current.lerp(desiredCamPos.current, 0.08);
        currentTargetPos.current.lerp(desiredTargetPos.current, 0.08);
        camera.position.copy(currentCamPos.current);
        controls.target.copy(currentTargetPos.current);

        if (
          currentCamPos.current.distanceTo(desiredCamPos.current) < 0.05 &&
          currentTargetPos.current.distanceTo(desiredTargetPos.current) < 0.05
        ) {
          isTransitioningCamera.current = false;
        }
      } else {
        currentCamPos.current.copy(camera.position);
        currentTargetPos.current.copy(controls.target);
      }

      controls.update();

      // Rotations
      prismMesh.rotation.y = elapsed * 0.4;
      prismMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.15;
      haloMesh.rotation.z = elapsed * 0.35;
      particleSystem.rotation.y = elapsed * 0.04;

      // Exploded View dynamic Y adjustments with smooth exponential damping
      const exp = explodedRef.current;
      layer1Circuits.position.y = THREE.MathUtils.damp(layer1Circuits.position.y, exp * 0.8, 8, delta);
      layer2Hubs.position.y = THREE.MathUtils.damp(layer2Hubs.position.y, exp * 2.2, 8, delta);
      layer3Beacons.position.y = THREE.MathUtils.damp(layer3Beacons.position.y, exp * 4.2, 8, delta);
      layer4Satellites.position.y = THREE.MathUtils.damp(layer4Satellites.position.y, exp * 6.0, 8, delta);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);

    // Teardown
    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.dispose();
      platformGeo.dispose();
      platformMat.dispose();
      rimGeo.dispose();
      goldMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      pedGeo.dispose();
      pedMat.dispose();
      prismGeo.dispose();
      prismMat.dispose();
      haloGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [activeTheme]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl border border-[#e6d8bd] bg-[#140707] shadow-2xl transition-all duration-300 dark:border-white/10 ${
        isFullScreenMode ? 'fixed inset-0 z-50 h-dvh w-full rounded-none' : 'h-[460px] sm:h-[600px] lg:h-[680px]'
      } ${className}`}
    >
      {/* 3D WebGL Canvas isolated mount */}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top Left Header Badge */}
      <div className="pointer-events-auto absolute top-4 left-4 z-20 flex max-w-[calc(100%-6.5rem)] flex-col gap-1 sm:max-w-none">
        <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/55 px-3 py-1.5 backdrop-blur-md sm:px-3.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#f1d89b]" />
          <span className="truncate font-display text-xs font-bold tracking-wide text-white">
            Shivay 3D Studio · Kashipur
          </span>
          <span className="hidden shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 sm:inline">
            WebGL 3D WebApp
          </span>
        </div>
        <p className="text-[11px] text-white/70 pl-1 font-medium hidden sm:block">
          Drag to rotate · Scroll to zoom · Click any hub to inspect
        </p>
      </div>

      {/* Top Right Quick Actions */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            if (next) playProceduralSound('chime');
          }}
          title={soundEnabled ? 'Mute 3D Audio FX' : 'Enable 3D Audio FX'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all hover:bg-white/20"
        >
          {soundEnabled ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-white/70" />}
        </button>

        {onToggleFullScreen && (
          <button
            type="button"
            onClick={onToggleFullScreen}
            title={isFullScreenMode ? 'Exit Fullscreen' : 'Fullscreen 3D View'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all hover:bg-white/20"
          >
            {isFullScreenMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Floating Selected Hub Card (Inspector Overlay) */}
      {selectedHub && (
        <div className="absolute top-16 left-4 right-4 sm:right-auto sm:w-96 z-30 rounded-2xl border border-white/20 bg-black/75 p-4 text-white shadow-2xl backdrop-blur-xl animate-fade-in">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: selectedHub.color }}
              />
              <h3 className="font-display text-sm font-bold text-white">{selectedHub.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedHub(null)}
              className="text-white/60 hover:text-white p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs font-semibold text-amber-200">{selectedHub.nameHi}</p>
          <p className="mt-1 text-xs text-white/80 leading-relaxed">{selectedHub.desc}</p>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const targetDemo =
                  BUSINESS_DEMOS.find((d) => d.id === selectedHub.demoId) ??
                  BUSINESS_DEMOS.find((d) => d.category === selectedHub.id);
                if (targetDemo) {
                  onOpenDemo(targetDemo);
                }
              }}
              className="flex-1 rounded-xl bg-gradient-to-r from-[#c9a45c] to-[#e6b84a] px-3 py-2 text-xs font-bold text-[#1a0b0a] shadow transition-transform hover:scale-[1.02]"
            >
              Open Live {selectedHub.sampleName} Demo →
            </button>

            {onSelectCategory && (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory(selectedHub.id);
                  const el = document.getElementById('demos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                All Demos
              </button>
            )}
          </div>
        </div>
      )}

      {/* Ergonomic Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-3xl transition-transform duration-300 ${
          controlsCollapsed ? 'translate-y-[calc(100%-36px)]' : 'translate-y-0'
        }`}
      >
        {/* Collapse / Expand Toggle Tab */}
        <div className="flex justify-center mb-1">
          <button
            type="button"
            onClick={() => setControlsCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-4 py-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md transition-all hover:bg-white/20"
          >
            {controlsCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5 text-amber-300" />
                <span>Show 3D Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5 text-amber-300" />
                <span>Hide Controls (Zen View)</span>
              </>
            )}
          </button>
        </div>

        {/* Unified Bottom Control Glassmorphic Dock */}
        <div className="rounded-2xl border border-white/20 bg-black/80 p-3 sm:p-4 text-white shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Camera View Angle Presets */}
            <div className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
              <span className="text-[11px] font-bold text-white/60 mr-1 hidden sm:inline">View:</span>
              <button
                type="button"
                onClick={() => switchCameraPreset('isometric')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                  activePreset === 'isometric'
                    ? 'bg-[#c9a45c] text-[#1a0b0a] font-bold'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                Isometric
              </button>
              <button
                type="button"
                onClick={() => switchCameraPreset('core')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                  activePreset === 'core'
                    ? 'bg-[#c9a45c] text-[#1a0b0a] font-bold'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                Studio Core
              </button>
              <button
                type="button"
                onClick={() => switchCameraPreset('hubs')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                  activePreset === 'hubs'
                    ? 'bg-[#c9a45c] text-[#1a0b0a] font-bold'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                Local Hubs
              </button>
              <button
                type="button"
                onClick={() => switchCameraPreset('top')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
                  activePreset === 'top'
                    ? 'bg-[#c9a45c] text-[#1a0b0a] font-bold'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                Radar Top
              </button>
            </div>

            {/* Exploded Architectural View Slider */}
            <div className="flex items-center gap-2 min-w-[160px]">
              <Sliders className="h-3.5 w-3.5 text-amber-300 shrink-0" />
              <label htmlFor="explodeSlider" className="text-[11px] font-bold text-white/80 whitespace-nowrap">
                Exploded: {Math.round(explodedVal * 100)}%
              </label>
              <input
                id="explodeSlider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explodedVal}
                onChange={(e) => setExplodedVal(parseFloat(e.target.value))}
                className="w-24 sm:w-28 accent-[#c9a45c] cursor-pointer"
              />
            </div>

            {/* Theme Finish Swatches */}
            <div className="flex items-center gap-1.5 justify-end">
              <span className="text-[11px] font-bold text-white/60 mr-1 hidden sm:inline">Theme:</span>
              {(['royal', 'cyber', 'emerald', 'daylight'] as StudioTheme[]).map((thm) => (
                <button
                  key={thm}
                  type="button"
                  onClick={() => {
                    setActiveTheme(thm);
                    playProceduralSound('click');
                  }}
                  title={THEME_PALETTES[thm].name}
                  className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
                    activeTheme === thm ? 'border-white scale-110' : 'border-transparent opacity-70'
                  }`}
                  style={{
                    backgroundColor:
                      thm === 'royal'
                        ? '#35100f'
                        : thm === 'cyber'
                        ? '#38bdf8'
                        : thm === 'emerald'
                        ? '#10b981'
                        : '#f5efe6',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
