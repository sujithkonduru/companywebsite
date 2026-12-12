import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Building2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { WING_DESTINATIONS } from '../../data/navigation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

type RoomFocus = 'tour' | 'edtech' | 'rnd' | 'it';

interface RoomMeta {
  id: Exclude<RoomFocus, 'tour'>;
  label: string;
  title: string;
  tagline: string;
  side: 'left' | 'right';
  ctaLabel: string;
  url: string;
  image: string;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  accent: string;
  badgeClass: string;
}

const ROOMS_META: RoomMeta[] = [
  {
    id: 'edtech',
    label: 'Wing 01 · EdTech',
    title: 'EDTECH',
    tagline: 'Robotics, College Workshops & Bootcamps — Learn to Innovate.',
    side: 'left',
    ctaLabel: 'Explore EdTech',
    url: WING_DESTINATIONS.edtech.url,
    image: '/images/edtech/robotics-bootcamp.webp',
    cameraPos: [-5.6, 2.0, 2.6],
    lookAt: [-6.4, 1.9, -2.5],
    accent: 'bg-[#E8450A] hover:bg-[#cf3c08] text-white shadow-[0_10px_28px_rgba(232,69,10,0.4)]',
    badgeClass: 'border-[#E8450A]/50 bg-[#E8450A]/20 text-[#FDF0E6]',
  },
  {
    id: 'rnd',
    label: 'Wing 02 · R&D',
    title: 'R&D',
    tagline: "Finding Real-World Problems & Building Solutions — Discover What's Possible.",
    side: 'right',
    ctaLabel: 'Explore R&D',
    url: WING_DESTINATIONS.rnd.url,
    image: '/images/rnd/rnd-solutions.webp',
    cameraPos: [0, 2.1, -0.4],
    lookAt: [0, 1.9, -5.8],
    accent: 'bg-[#C8963E] hover:bg-[#b58432] text-slate-950 font-bold shadow-[0_10px_28px_rgba(200,150,62,0.35)]',
    badgeClass: 'border-[#C8963E]/50 bg-[#C8963E]/20 text-[#FDF0E6]',
  },
  {
    id: 'it',
    label: 'Wing 03 · IT Services',
    title: 'IT SERVICES',
    tagline: 'Websites, Mobile Apps, SaaS & R&D Support — Build Digital Possibilities.',
    side: 'left',
    ctaLabel: 'Explore IT Services',
    url: WING_DESTINATIONS.it.url,
    image: '/images/services/saas-engineering.webp',
    cameraPos: [5.6, 2.0, 2.6],
    lookAt: [6.4, 1.9, -2.5],
    accent: 'bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold shadow-[0_10px_28px_rgba(56,189,248,0.35)]',
    badgeClass: 'border-sky-400/50 bg-sky-500/20 text-sky-200',
  },
];

/**
 * 3D Building Walk-In & Full-Screen Wing Hero Showcase:
 * 1. Starts outside the architectural glass & concrete Stackenzo headquarters.
 * 2. Entrance doors slide open as the camera flies inside the illuminated atrium.
 * 3. Rooms 01 (EdTech), 02 (R&D), and 03 (IT Solutions) open sequentially,
 *    transitioning into full-screen 100vh wing photography with side typing-effect content.
 */
export function Campus3DHero() {
  const mountRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 2.2, 0));
  const roomDoorsRef = useRef<
    Record<'edtech' | 'rnd' | 'it', { left: THREE.Mesh; right: THREE.Mesh; light: THREE.PointLight } | null>
  >({
    edtech: null,
    rnd: null,
    it: null,
  });

  const [activeFullscreenWing, setActiveFullscreenWing] = useState<Exclude<RoomFocus, 'tour'> | null>(null);
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x070b16);
      scene.fog = new THREE.FogExp2(0x070b16, 0.016);

      const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 140);
      camera.position.set(0, 4.0, 19.0);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      container.appendChild(renderer.domElement);

      // Lighting
      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.0));
      const sun = new THREE.DirectionalLight(0xfff3e0, 2.4);
      sun.position.set(12, 22, 18);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      scene.add(sun);

      const atriumLight = new THREE.PointLight(0xfdf0e6, 4.2, 22);
      atriumLight.position.set(0, 4.5, 2.5);
      scene.add(atriumLight);

      // Architectural Materials
      const concreteMat = new THREE.MeshStandardMaterial({ color: 0x1a2235, roughness: 0.72, metalness: 0.2 });
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x0c1324, roughness: 0.25, metalness: 0.45 });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.28,
        roughness: 0.06,
        metalness: 0.15,
      });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8963e, roughness: 0.22, metalness: 0.9 });
      const doorMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.88,
        roughness: 0.18,
        metalness: 0.65,
      });

      // Floor & Exterior Plaza
      const floor = new THREE.Mesh(new THREE.BoxGeometry(36, 0.4, 32), floorMat);
      floor.position.set(0, -0.2, 2);
      floor.receiveShadow = true;
      scene.add(floor);

      // Illuminated Runway Pathway Strips into Building
      const stripMat = new THREE.MeshBasicMaterial({ color: 0xe8450a });
      [-1.8, 1.8].forEach((xPos) => {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 14), stripMat);
        strip.position.set(xPos, 0.01, 7.5);
        scene.add(strip);
      });

      // Main Building Exterior Shell & Canopy
      const roof = new THREE.Mesh(new THREE.BoxGeometry(24, 0.5, 19), concreteMat);
      roof.position.set(0, 5.4, -1);
      roof.castShadow = true;
      scene.add(roof);

      const canopy = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 3.2), goldMat);
      canopy.position.set(0, 4.15, 9.5);
      scene.add(canopy);

      // Structural Exterior Columns
      [-4.6, 4.6, -10.8, 10.8].forEach((xPos) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.4, 0.55), concreteMat);
        col.position.set(xPos, 2.7, 8.2);
        col.castShadow = true;
        scene.add(col);
      });

      // Curtain Glass Facade Wings
      const facadeLeft = new THREE.Mesh(new THREE.BoxGeometry(6.8, 5.0, 0.22), glassMat);
      facadeLeft.position.set(-7.6, 2.6, 8);
      scene.add(facadeLeft);

      const facadeRight = new THREE.Mesh(new THREE.BoxGeometry(6.8, 5.0, 0.22), glassMat);
      facadeRight.position.set(7.6, 2.6, 8);
      scene.add(facadeRight);

      const facadeHeader = new THREE.Mesh(new THREE.BoxGeometry(8.4, 1.25, 0.48), goldMat);
      facadeHeader.position.set(0, 4.65, 8);
      scene.add(facadeHeader);

      // Front Building Glass Entrance Doors
      const frontDoorLeft = new THREE.Mesh(new THREE.BoxGeometry(3.9, 3.9, 0.16), glassMat);
      frontDoorLeft.position.set(-1.95, 1.95, 8);
      scene.add(frontDoorLeft);

      const frontDoorRight = new THREE.Mesh(new THREE.BoxGeometry(3.9, 3.9, 0.16), glassMat);
      frontDoorRight.position.set(1.95, 1.95, 8);
      scene.add(frontDoorRight);

      // Ambient Atrium Floating Light Particles
      const particleCount = 160;
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 22;
        pPos[i * 3 + 1] = Math.random() * 4.8 + 0.3;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const particles = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ color: 0xfdf0e6, size: 0.06, transparent: true, opacity: 0.55 })
      );
      scene.add(particles);

      const texLoader = new THREE.TextureLoader();

      const buildRoom = (
        key: 'edtech' | 'rnd' | 'it',
        pos: [number, number, number],
        rotY: number,
        mainImage: string,
        sideImage: string,
        portalColor: number
      ) => {
        const room = new THREE.Group();
        room.position.set(...pos);
        room.rotation.y = rotY;

        const texMain = texLoader.load(mainImage);
        texMain.colorSpace = THREE.SRGBColorSpace;
        const mainWallMat = new THREE.MeshStandardMaterial({
          map: texMain,
          roughness: 0.32,
          emissive: new THREE.Color(0x222222),
          emissiveMap: texMain,
          emissiveIntensity: 0.55,
        });
        const backWall = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.7), mainWallMat);
        backWall.position.set(0, 2.0, -2.1);
        room.add(backWall);

        const texSide = texLoader.load(sideImage);
        texSide.colorSpace = THREE.SRGBColorSpace;
        const sideWallMat = new THREE.MeshStandardMaterial({
          map: texSide,
          roughness: 0.38,
          emissive: new THREE.Color(0x1a1a1a),
          emissiveMap: texSide,
          emissiveIntensity: 0.45,
        });
        const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.7), sideWallMat);
        leftWall.rotation.y = Math.PI / 2;
        leftWall.position.set(-2.75, 2.0, 0);
        room.add(leftWall);

        // Glowing Portal Trim
        const portalMat = new THREE.MeshBasicMaterial({ color: portalColor });
        const portalTop = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 0.2), portalMat);
        portalTop.position.set(0, 3.85, 2.15);
        room.add(portalTop);

        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.3, 4.4), concreteMat);
        frameTop.position.set(0, 4.05, 0);
        room.add(frameTop);

        const dLeft = new THREE.Mesh(new THREE.BoxGeometry(2.7, 3.65, 0.14), doorMat);
        dLeft.position.set(-1.35, 1.85, 2.1);
        room.add(dLeft);

        const dRight = new THREE.Mesh(new THREE.BoxGeometry(2.7, 3.65, 0.14), doorMat);
        dRight.position.set(1.35, 1.85, 2.1);
        room.add(dRight);

        const roomLight = new THREE.PointLight(portalColor, 0, 12);
        roomLight.position.set(0, 3.2, 0.5);
        room.add(roomLight);

        scene.add(room);
        roomDoorsRef.current[key] = { left: dLeft, right: dRight, light: roomLight };
      };

      buildRoom(
        'edtech',
        [-6.4, 0, -2.5],
        Math.PI * 0.16,
        '/images/edtech/robotics-bootcamp.webp',
        '/images/edtech/coding-workshop.webp',
        0xe8450a
      );
      buildRoom(
        'rnd',
        [0, 0, -5.8],
        0,
        '/images/rnd/rnd-solutions.webp',
        '/images/rnd/ai-research.webp',
        0xc8963e
      );
      buildRoom(
        'it',
        [6.4, 0, -2.5],
        -Math.PI * 0.16,
        '/images/services/saas-engineering.webp',
        '/images/services/software-engineering.webp',
        0x38bdf8
      );

      // 12.6-Second Snappy Walk-In + Full-Screen Wing Reveal Timeline
      const camTarget = targetRef.current;
      const tl = gsap.timeline({ repeat: -1 });
      timelineRef.current = tl;

      const ed = roomDoorsRef.current.edtech!;
      const rd = roomDoorsRef.current.rnd!;
      const it = roomDoorsRef.current.it!;

      // Scene 1 (0–3.0s): Outside Building -> Front Doors Open -> Fly Into Atrium
      tl.call(() => setActiveFullscreenWing(null), undefined, 0)
        .to(camera.position, { x: 0, y: 2.6, z: 12.5, duration: 1.3, ease: 'power2.inOut' }, 0)
        .to(frontDoorLeft.position, { x: -4.9, duration: 0.9, ease: 'power2.inOut' }, 0.7)
        .to(frontDoorRight.position, { x: 4.9, duration: 0.9, ease: 'power2.inOut' }, 0.7)
        .to(camera.position, { x: 0, y: 2.2, z: 4.6, duration: 1.2, ease: 'power2.inOut' }, 1.6)
        .to(camTarget, { x: 0, y: 1.9, z: -3.0, duration: 1.2, ease: 'power2.inOut' }, 1.6)

        // Scene 2 (3.0–6.2s): Room 01 (EdTech) Opens -> Full-Screen EdTech Hero
        .to(ed.left.position, { x: -4.0, duration: 0.65, ease: 'power2.out' }, 3.0)
        .to(ed.right.position, { x: 4.0, duration: 0.65, ease: 'power2.out' }, 3.0)
        .to(ed.light, { intensity: 7, duration: 0.5 }, 3.05)
        .to(camera.position, { x: -5.4, y: 2.0, z: 2.2, duration: 0.9, ease: 'power2.inOut' }, 3.05)
        .to(camTarget, { x: -6.4, y: 1.9, z: -2.5, duration: 0.9, ease: 'power2.inOut' }, 3.05)
        .call(() => setActiveFullscreenWing('edtech'), undefined, 3.7)

        // Scene 3 (6.2–9.4s): Room 02 (R&D) Opens -> Full-Screen R&D Hero
        .call(() => setActiveFullscreenWing(null), undefined, 6.2)
        .to(rd.left.position, { x: -4.0, duration: 0.65, ease: 'power2.out' }, 6.25)
        .to(rd.right.position, { x: 4.0, duration: 0.65, ease: 'power2.out' }, 6.25)
        .to(rd.light, { intensity: 7, duration: 0.5 }, 6.3)
        .to(camera.position, { x: 0, y: 2.1, z: -0.6, duration: 0.9, ease: 'power2.inOut' }, 6.3)
        .to(camTarget, { x: 0, y: 1.9, z: -5.8, duration: 0.9, ease: 'power2.inOut' }, 6.3)
        .call(() => setActiveFullscreenWing('rnd'), undefined, 6.9)

        // Scene 4 (9.4–12.6s): Room 03 (IT Services) Opens -> Full-Screen IT Hero
        .call(() => setActiveFullscreenWing(null), undefined, 9.4)
        .to(it.left.position, { x: -4.0, duration: 0.65, ease: 'power2.out' }, 9.45)
        .to(it.right.position, { x: 4.0, duration: 0.65, ease: 'power2.out' }, 9.45)
        .to(it.light, { intensity: 7, duration: 0.5 }, 9.5)
        .to(camera.position, { x: 5.4, y: 2.0, z: 2.2, duration: 0.9, ease: 'power2.inOut' }, 9.5)
        .to(camTarget, { x: 6.4, y: 1.9, z: -2.5, duration: 0.9, ease: 'power2.inOut' }, 9.5)
        .call(() => setActiveFullscreenWing('it'), undefined, 10.1)
        .to({}, { duration: 2.5 }, 10.1);

      const mouse = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouse.y = -(e.clientY / window.innerHeight - 0.5) * 0.35;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onWindowResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onWindowResize);

      const renderLoop = () => {
        particles.rotation.y += 0.0005;
        camera.lookAt(camTarget.x + mouse.x, camTarget.y + mouse.y, camTarget.z);
        renderer?.render(scene, camera);
        animId = requestAnimationFrame(renderLoop);
      };
      renderLoop();

      return () => {
        tl.kill();
        cancelAnimationFrame(animId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onWindowResize);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      // Fallback image remains visible
    }
  }, [reducedMotion, isMobile]);

  const focusRoom = (focus: RoomFocus) => {
    const tl = timelineRef.current;
    const cam = cameraRef.current;

    if (focus === 'tour') {
      setActiveFullscreenWing(null);
      tl?.restart();
      return;
    }

    tl?.pause();
    setActiveFullscreenWing(focus);

    const meta = ROOMS_META.find((r) => r.id === focus);
    const doors = roomDoorsRef.current[focus];
    if (cam && meta) {
      if (doors) {
        gsap.to(doors.left.position, { x: -4.0, duration: 0.7, ease: 'power2.out' });
        gsap.to(doors.right.position, { x: 4.0, duration: 0.7, ease: 'power2.out' });
        gsap.to(doors.light, { intensity: 7, duration: 0.6 });
      }
      gsap.to(cam.position, {
        x: meta.cameraPos[0],
        y: meta.cameraPos[1],
        z: meta.cameraPos[2],
        duration: 1.0,
        ease: 'power3.out',
      });
      gsap.to(targetRef.current, {
        x: meta.lookAt[0],
        y: meta.lookAt[1],
        z: meta.lookAt[2],
        duration: 1.0,
        ease: 'power3.out',
      });
    }
  };

  const visibleWing = activeFullscreenWing ? ROOMS_META.find((r) => r.id === activeFullscreenWing) : null;

  return (
    <section className="relative h-screen min-h-[100vh] flex flex-col justify-between overflow-hidden bg-[#070B16] text-white pt-24 pb-6">
      {/* 3D Building Walk-In Canvas */}
      <div ref={mountRef} className="absolute inset-0">
        {(reducedMotion || isMobile) && (
          <SafeImage
            src="/images/hero/hero-main.webp"
            alt="Stackenzo Innovation Campus"
            loading="eager"
            containerClassName="h-full w-full"
          />
        )}
      </div>

      {/* Full-Screen 100vh Wing Hero Image Layer when a Room Opens */}
      <AnimatePresence mode="wait">
        {visibleWing && (
          <motion.div
            key={visibleWing.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-[2]"
          >
            <SafeImage
              src={visibleWing.image}
              alt={visibleWing.title}
              loading="eager"
              containerClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 ${
                visibleWing.side === 'right'
                  ? 'bg-gradient-to-l from-[#070B16]/70 via-[#070B16]/35 to-transparent'
                  : 'bg-gradient-to-r from-[#070B16]/70 via-[#070B16]/35 to-transparent'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle 3D Backdrop Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] bg-gradient-to-b from-[#070B16]/65 via-transparent to-[#070B16]/85 pointer-events-none"
      />

      {/* Foreground Hero Content: Either 3D Building Intro OR Full-Screen Side Typing-Effect Wing */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 my-auto">
        {!visibleWing ? (
          <div className="max-w-4xl mx-auto text-center">
            {/* <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C8963E]/45 bg-[#070B16]/75 backdrop-blur-md px-4 py-1.5 text-xs font-mono uppercase tracking-[0.24em] text-[#FDF0E6] mb-5">
              <span className="h-2 w-2 rounded-full bg-[#E8450A] animate-pulse" />
              <span>STACKENZO PRIVATE LIMITED</span>
            </div> */}

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
              Three Wings. One Vision. Endless Possibilities.
            </h1>

            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {[
                { word: 'Learn', style: 'border-[#E8450A]/60 bg-[#E8450A]/25 text-white shadow-[0_0_24px_rgba(232,69,10,0.45)]' },
                { word: 'Build', style: 'border-[#C8963E]/65 bg-[#C8963E]/25 text-[#FDF0E6] shadow-[0_0_24px_rgba(200,150,62,0.4)]' },
                { word: 'Inspire', style: 'border-sky-400/60 bg-sky-500/20 text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.35)]' },
              ].map((item) => (
                <span
                  key={item.word}
                  className={`rounded-full border backdrop-blur-md px-5 py-1.5 font-display text-sm sm:text-lg font-extrabold uppercase tracking-[0.22em] ${item.style}`}
                >
                  {item.word}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
              Step inside our campus as each wing opens—connecting EdTech, Research &amp; Development, and IT Solutions.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#wings"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8450A] hover:bg-[#cf3c08] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(232,69,10,0.4)] transition-all"
              >
                <span>Explore Our Wings</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C8963E]/60 bg-[#070B16]/60 backdrop-blur-md hover:bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FDF0E6] transition-all"
              >
                <span>Let&apos;s Collaborate</span>
              </Link>
            </div>
          </div>
        ) : (
          <div
            className={`flex w-full ${
              visibleWing.side === 'right' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div className="max-w-xl rounded-3xl bg-white/12 backdrop-blur-2xl backdrop-saturate-150 border border-white/25 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]">
              <span
                className={`inline-block rounded-full border px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.2em] mb-4 ${visibleWing.badgeClass}`}
              >
                {visibleWing.label}
              </span>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.04]">
                {visibleWing.title}
              </h2>

              <p className="mt-4 text-base sm:text-xl text-slate-100 leading-relaxed font-medium">
                {visibleWing.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {visibleWing.url.startsWith('http') ? (
                  <a
                    href={visibleWing.url}
                    className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${visibleWing.accent}`}
                  >
                    <span>{visibleWing.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    to={visibleWing.url}
                    className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${visibleWing.accent}`}
                  >
                    <span>{visibleWing.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => focusRoom('tour')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-3 text-xs font-mono text-white transition-colors cursor-pointer"
                >
                  <Building2 className="h-3.5 w-3.5" />
                  <span>3D Building</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Room Navigation Bar */}
      {/* <div className="relative z-10 mx-auto max-w-4xl w-full px-4">
        <div className="rounded-2xl bg-[#070B16]/80 backdrop-blur-xl border border-white/15 p-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => focusRoom('tour')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer ${
                activeFullscreenWing === null && activeFocus === 'tour'
                  ? 'bg-white text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>3D Walk-In</span>
            </button>
            {ROOMS_META.map((r) => {
              const isActive = activeFullscreenWing === r.id || activeFocus === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => focusRoom(r.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E8450A] text-white font-semibold'
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlayingSeq ? 'Pause building tour' : 'Play building tour'}
              className="flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-mono text-white cursor-pointer"
            >
              {isPlayingSeq ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlayingSeq ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => focusRoom('tour')}
              aria-label="Restart building walk-in tour"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div> */}
    </section>
  );
}
