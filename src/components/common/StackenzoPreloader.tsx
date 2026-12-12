import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TITLE_LETTERS = 'STACKENZO'.split('');

interface StackenzoPreloaderProps {
  onComplete: () => void;
}

// Exact polygon vertices extracted from official /images/logo-icon.png (510x524)
const PART_1_PTS: [number, number][] = [
  [0.1625, 1.4875],
  [-0.3688, 1.1812],
  [0.9188, 0.3625],
  [0.9562, -0.7625],
  [1.4125, -0.5],
  [1.4375, 0.6812],
];

const PART_2_PTS: [number, number][] = [
  [-0.4188, 0.95],
  [-0.9062, 0.6438],
  [0.2688, -0.1125],
  [0.3125, -1.125],
  [0.75, -0.8562],
  [0.75, 0.2188],
];

const PART_3_PTS: [number, number][] = [
  [-0.9688, 0.3875],
  [-1.4188, 0.1188],
  [-0.3938, -0.5438],
  [-0.4, -0.8438],
  [-0.975, -0.5],
  [-1.4438, -0.7688],
  [-0.3688, -1.4812],
  [0.0562, -1.2438],
  [0.0562, -0.2438],
];

function createShapeMesh(
  pts: [number, number][],
  material: THREE.Material,
  extrudeSettings: THREE.ExtrudeGeometryOptions
) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, extrudeSettings), material);
  mesh.position.z = -0.16;
  return mesh;
}

/**
 * 3D Preloader:
 * 1. Three exact geometric parts extracted from /images/logo-icon.png awaken from darkness.
 * 2. They separate in 3D space (representing EdTech, R&D, and IT Solutions).
 * 3. They reunite and attach precisely with an orange impact pulse.
 * 4. Reveals the official complete /images/logo-01.png before entering the site.
 */
export function StackenzoPreloader({ onComplete }: StackenzoPreloaderProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const [phaseLabel, setPhaseLabel] = useState('AWAKENING · STACKENZO');
  const [showFinalLogo, setShowFinalLogo] = useState(false);
  const [exiting, setExiting] = useState(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(onComplete, 450);
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      const t1 = window.setTimeout(() => setShowFinalLogo(true), 150);
      const t2 = window.setTimeout(finish, 900);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x05070e);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 8.2);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      container.appendChild(renderer.domElement);

      // Cinematic Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.5);
      keyLight.position.set(5, 7, 6);
      scene.add(keyLight);

      const orangeLight = new THREE.PointLight(0xe8450a, 5.2, 16);
      orangeLight.position.set(0, 0, 2.8);
      scene.add(orangeLight);

      const rimLight = new THREE.DirectionalLight(0xc8963e, 1.4);
      rimLight.position.set(-5, -3, -4);
      scene.add(rimLight);

      // Official Stackenzo Orange Metallic Material (#F0541E / #E8450A)
      const orangeMetal = new THREE.MeshStandardMaterial({
        color: 0xf0541e,
        metalness: 0.62,
        roughness: 0.22,
        emissive: new THREE.Color(0x4a1202),
        emissiveIntensity: 0.4,
      });

      const extrudeSettings: THREE.ExtrudeGeometryOptions = {
        depth: 0.32,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.03,
        bevelThickness: 0.03,
      };

      // Three exact components from /images/logo-icon.png
      const part3 = createShapeMesh(PART_3_PTS, orangeMetal, extrudeSettings); // Front-left (EdTech)
      const part2 = createShapeMesh(PART_2_PTS, orangeMetal, extrudeSettings); // Middle (R&D)
      const part1 = createShapeMesh(PART_1_PTS, orangeMetal, extrudeSettings); // Back-right (IT)

      const logoGroup = new THREE.Group();
      logoGroup.add(part3, part2, part1);
      logoGroup.scale.set(0.01, 0.01, 0.01);
      scene.add(logoGroup);

      // Orange Impact Pulse Ring
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xf0541e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      });
      const pulseRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.28, 64), pulseMat);
      scene.add(pulseRing);

      // GSAP Storyboard (~5.8s): Awaken -> Separate -> Attach -> Movie-Title STACKENZO Reveal
      const tl = gsap.timeline({
        onComplete: () => {
          window.setTimeout(finish, 2100);
        },
      });

      // 0–1.0s: Awaken assembled
      tl.to(logoGroup.scale, { x: 1, y: 1, z: 1, duration: 0.95, ease: 'power3.out' }, 0)

        // 1.1–2.4s: Separate 3 exact parts
        .call(() => setPhaseLabel('EDTECH · R&D · IT SOLUTIONS'), [], 1.1)
        .to(part3.position, { x: -1.45, y: -0.6, z: 0.45, duration: 1.0, ease: 'power2.inOut' }, 1.1)
        .to(part3.rotation, { y: 0.5, z: 0.14, duration: 1.0, ease: 'power2.inOut' }, 1.1)
        .to(part2.position, { x: 0, y: 0.25, z: 0.95, duration: 1.0, ease: 'power2.inOut' }, 1.1)
        .to(part2.rotation, { x: 0.22, y: -0.32, duration: 1.0, ease: 'power2.inOut' }, 1.1)
        .to(part1.position, { x: 1.45, y: 0.6, z: 0.45, duration: 1.0, ease: 'power2.inOut' }, 1.1)
        .to(part1.rotation, { y: -0.5, z: -0.14, duration: 1.0, ease: 'power2.inOut' }, 1.1)

        // 2.4–3.5s: Attach back together into exact logo-icon geometry
        .call(() => setPhaseLabel('REUNITING STACKENZO IDENTITY'), [], 2.4)
        .to(part3.position, { x: 0, y: 0, z: -0.16, duration: 1.0, ease: 'power3.inOut' }, 2.4)
        .to(part3.rotation, { x: 0, y: 0, z: 0, duration: 1.0, ease: 'power3.inOut' }, 2.4)
        .to(part2.position, { x: 0, y: 0, z: -0.16, duration: 1.0, ease: 'power3.inOut' }, 2.4)
        .to(part2.rotation, { x: 0, y: 0, z: 0, duration: 1.0, ease: 'power3.inOut' }, 2.4)
        .to(part1.position, { x: 0, y: 0, z: -0.16, duration: 1.0, ease: 'power3.inOut' }, 2.4)
        .to(part1.rotation, { x: 0, y: 0, z: 0, duration: 1.0, ease: 'power3.inOut' }, 2.4)

        // 3.4s: Impact pulse + lift attached 3D mark & trigger cinematic movie-title reveal
        .to(pulseMat, { opacity: 0.9, duration: 0.25 }, 3.35)
        .to(pulseRing.scale, { x: 2.8, y: 2.8, z: 2.8, duration: 0.85, ease: 'power2.out' }, 3.35)
        .to(pulseMat, { opacity: 0, duration: 0.45 }, 3.7)
        .to(logoGroup.position, { y: 1.05, duration: 0.75, ease: 'power3.out' }, 3.55)
        .to(logoGroup.scale, { x: 0.72, y: 0.72, z: 0.72, duration: 0.75, ease: 'power3.out' }, 3.55)
        .call(
          () => {
            setPhaseLabel('STACKENZO PRIVATE LIMITED');
            setShowFinalLogo(true);
          },
          [],
          3.65
        );

      const clock = new THREE.Clock();
      const renderLoop = () => {
        const t = clock.getElapsedTime();
        logoGroup.rotation.y = Math.sin(t * 0.6) * 0.1;
        renderer?.render(scene, camera);
        animId = requestAnimationFrame(renderLoop);
      };
      renderLoop();

      return () => {
        tl.kill();
        cancelAnimationFrame(animId);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      const t1 = window.setTimeout(() => setShowFinalLogo(true), 150);
      const t2 = window.setTimeout(finish, 900);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [finish, reducedMotion]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070E] transition-opacity duration-500 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div ref={mountRef} className="absolute inset-0" />

      {/* Cinematic Movie-Title STACKENZO Reveal below attached 3D emblem */}
      {showFinalLogo && (
        <div className="relative z-10 mt-36 sm:mt-44 flex flex-col items-center px-6 text-center pointer-events-none">
          <div className="flex items-center justify-center">
            {TITLE_LETTERS.map((letter, idx) => (
              <motion.span
                key={`${letter}-${idx}`}
                initial={{ opacity: 0, y: 18, scale: 1.35, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#FDF0E6] to-[#F0541E] drop-shadow-[0_0_32px_rgba(240,84,30,0.55)]"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
            className="mt-4 h-[2px] w-56 sm:w-80 bg-gradient-to-r from-transparent via-[#F0541E] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.32em' }}
            transition={{ duration: 0.75, delay: 0.65, ease: 'easeOut' }}
            className="mt-4 font-mono text-xs sm:text-sm uppercase text-[#C8963E]"
          >
            Learn &bull; Build &bull; Inspire
          </motion.p>
        </div>
      )}

      {/* Bottom Status & Skip Intro */}
      <div className="absolute bottom-10 z-10 flex flex-col items-center gap-3 px-4 text-center">
        <p className="font-mono text-xs tracking-[0.28em] text-[#FDF0E6]/90 uppercase">{phaseLabel}</p>
        <button
          type="button"
          onClick={finish}
          className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11px] font-mono text-slate-300 hover:bg-white/15 transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
