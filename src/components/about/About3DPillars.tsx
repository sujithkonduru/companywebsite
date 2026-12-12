import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PILLARS = [
  {
    id: 'explore',
    num: '01',
    title: 'EXPLORE',
    wing: 'Research & Development',
    description:
      'Investigate real-world problems, experiment with emerging AI and embedded hardware, and validate practical prototypes.',
    colorHex: '#C8963E',
    accentBorder: 'border-[#C8963E]/60 bg-[#C8963E]/15',
  },
  {
    id: 'engineer',
    num: '02',
    title: 'ENGINEER',
    wing: 'IT Services',
    description:
      'Architect reliable websites, mobile apps, and scalable SaaS platforms while providing dedicated software support to R&D systems.',
    colorHex: '#38BDF8',
    accentBorder: 'border-sky-400/60 bg-sky-500/15',
  },
  {
    id: 'empower',
    num: '03',
    title: 'EMPOWER',
    wing: 'EdTech',
    description:
      'Deliver robotics labs, college workshops, and intensive technical bootcamps that bridge education with industry readiness.',
    colorHex: '#E8450A',
    accentBorder: 'border-[#E8450A]/60 bg-[#E8450A]/15',
  },
] as const;

export function About3DPillars() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    if (reducedMotion) return;
    const container = canvasRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
      camera.position.set(0, 0.6, 6.2);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.55));
      const key = new THREE.DirectionalLight(0xfff5ea, 2.4);
      key.position.set(4, 6, 5);
      scene.add(key);

      const coreLight = new THREE.PointLight(0xe8450a, 4.5, 12);
      coreLight.position.set(0, 0, 2);
      scene.add(coreLight);

      const root = new THREE.Group();
      scene.add(root);

      // Central Stackenzo Core
      const coreMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.75, 1),
        new THREE.MeshStandardMaterial({
          color: 0xf0541e,
          metalness: 0.72,
          roughness: 0.22,
          emissive: new THREE.Color(0x4a1202),
          emissiveIntensity: 0.5,
        })
      );
      root.add(coreMesh);

      // 3 Inclined Orbital Rings + Satellite Nodes
      const colors = [0xc8963e, 0x38bdf8, 0xe8450a];
      const tilts = [
        [0.45, 0.2],
        [-0.5, 0.4],
        [0.15, -0.55],
      ];
      const nodes: THREE.Mesh[] = [];
      const rings: THREE.Mesh[] = [];

      colors.forEach((hex, idx) => {
        const ringMat = new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.75,
          roughness: 0.25,
          transparent: true,
          opacity: 0.55,
        });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55 + idx * 0.28, 0.025, 16, 80), ringMat);
        ring.rotation.x = tilts[idx][0];
        ring.rotation.y = tilts[idx][1];
        root.add(ring);
        rings.push(ring);

        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 24, 24),
          new THREE.MeshStandardMaterial({
            color: hex,
            metalness: 0.65,
            roughness: 0.2,
            emissive: new THREE.Color(hex),
            emissiveIntensity: 0.35,
          })
        );
        root.add(node);
        nodes.push(node);
      });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 460;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        const t = clock.getElapsedTime();
        coreMesh.rotation.y = t * 0.45;
        coreMesh.rotation.x = Math.sin(t * 0.5) * 0.2;

        const targetIdx = activeIdxRef.current;
        root.rotation.y += ((targetIdx - 1) * 0.45 - root.rotation.y) * 0.04;

        nodes.forEach((node, idx) => {
          const radius = 1.55 + idx * 0.28;
          const speed = 0.75 + idx * 0.22;
          const angle = t * speed + idx * 2.1;
          const isFocused = idx === targetIdx;
          const scale = isFocused ? 1.35 : 0.88;
          node.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08);
          node.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle) * Math.sin(tilts[idx][0]) * radius,
            Math.sin(angle) * Math.cos(tilts[idx][0]) * radius
          );

          const mat = rings[idx].material as THREE.MeshStandardMaterial;
          mat.opacity += ((isFocused ? 0.95 : 0.35) - mat.opacity) * 0.08;
        });

        renderer?.render(scene, camera);
        animId = requestAnimationFrame(renderLoop);
      };
      renderLoop();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      // Graceful fallback
    }
  }, [reducedMotion]);

  return (
    <section className="py-24 sm:py-32 bg-[#070B19] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div ref={canvasRef} className="w-full h-[320px] sm:h-[400px]" />
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400 text-center">
            Interactive 3D Philosophy Orbit
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8450A]">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Explore. Engineer. Empower.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl">
            Select a pillar to focus its orbital layer in our 3D ecosystem model.
          </p>

          <div className="mt-6 space-y-3.5">
            {PILLARS.map((pillar, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? `${pillar.accentBorder} shadow-lg -translate-y-0.5`
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-black/30"
                        style={{ color: pillar.colorHex }}
                      >
                        {pillar.num}
                      </span>
                      <span className="font-display text-xl font-bold tracking-wide text-white">
                        {pillar.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                      {pillar.wing}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">{pillar.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
