import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import * as THREE from 'three';

function ModernHouse() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(t * 0.25) * 0.18,
      0.05,
    );
  });

  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f4f1ec', roughness: 0.85, metalness: 0.05 }),
    [],
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#9fc7c2',
        roughness: 0.12,
        metalness: 0.4,
        transparent: true,
        opacity: 0.72,
      }),
    [],
  );
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2a2f33', roughness: 0.6, metalness: 0.2 }),
    [],
  );
  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#b0712e', roughness: 0.7, metalness: 0.05 }),
    [],
  );
  const roofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3a6f6a', roughness: 0.5, metalness: 0.15 }),
    [],
  );

  return (
    <group ref={group} rotation={[0, -0.4, 0]} position={[0, -0.3, 0]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#e9e6e0" roughness={1} />
      </mesh>

      {/* Main lower volume */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow material={wallMat}>
        <boxGeometry args={[3.2, 1, 2.4]} />
      </mesh>

      {/* Glass front of lower volume */}
      <mesh position={[0, 0.5, 1.21]} material={glassMat}>
        <boxGeometry args={[2.6, 0.7, 0.04]} />
      </mesh>

      {/* Upper cantilevered volume */}
      <mesh position={[0.5, 1.35, -0.1]} castShadow receiveShadow material={darkMat}>
        <boxGeometry args={[2.6, 0.7, 2]} />
      </mesh>

      {/* Upper glass facade */}
      <mesh position={[0.5, 1.35, 0.91]} material={glassMat}>
        <boxGeometry args={[2.2, 0.5, 0.04]} />
      </mesh>

      {/* Flat roof slab */}
      <mesh position={[0.25, 1.74, -0.05]} castShadow material={roofMat}>
        <boxGeometry args={[3.6, 0.08, 2.6]} />
      </mesh>

      {/* Carport / pergola */}
      <mesh position={[-1.9, 0.95, 0.4]} castShadow material={woodMat}>
        <boxGeometry args={[0.08, 1.9, 0.08]} />
      </mesh>
      <mesh position={[-1.9, 0.95, -0.6]} castShadow material={woodMat}>
        <boxGeometry args={[0.08, 1.9, 0.08]} />
      </mesh>
      <mesh position={[-1.9, 1.9, -0.1]} castShadow material={woodMat}>
        <boxGeometry args={[0.08, 0.08, 1.2]} />
      </mesh>

      {/* Steps */}
      <mesh position={[0, 0.05, 1.55]} castShadow material={wallMat}>
        <boxGeometry args={[1.8, 0.1, 0.3]} />
      </mesh>
      <mesh position={[0, 0.15, 1.75]} castShadow material={wallMat}>
        <boxGeometry args={[1.6, 0.1, 0.3]} />
      </mesh>

      {/* Accent tree */}
      <mesh position={[2.3, 0.55, 0.6]} castShadow material={woodMat}>
        <cylinderGeometry args={[0.05, 0.07, 1.1, 8]} />
      </mesh>
      <mesh position={[2.3, 1.25, 0.6]} castShadow>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#4a8a83" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.4} color="#cfe6e2" />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.35}>
          <ModernHouse />
        </Float>
        <ContactShadows
          position={[0, -0.3, 0]}
          opacity={0.35}
          scale={9}
          blur={2.6}
          far={4}
          color="#1f2326"
        />
        <Environment preset="sunset" />
      </Suspense>
    </>
  );
}

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-ink-50">
      {/* Soft background wash */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-ink-50 to-white" />
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-gold-100/50 blur-3xl" />
      </div>

      <div className="container-px relative grid min-h-screen items-center gap-10 pt-24 pb-16 lg:grid-cols-2 lg:pt-0">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <span className="eyebrow mb-5">
            <span className="h-px w-8 bg-brand-500" />
            Vancouver · British Columbia
          </span>
          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            Find a Place You'll
            <br className="hidden sm:block" /> Love to Call Home
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Personalized real estate guidance to help you buy, sell, and invest
            with confidence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={() => scrollTo('#properties')} className="btn-primary group">
              Explore Properties
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollTo('#contact')} className="btn-outline group">
              <Calendar className="h-4 w-4" />
              Book a Consultation
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="font-serif text-3xl font-semibold text-ink-950">320+</p>
              <p className="text-sm text-ink-500">Properties Sold</p>
            </div>
            <div className="h-10 w-px bg-ink-200" />
            <div>
              <p className="font-serif text-3xl font-semibold text-ink-950">12</p>
              <p className="text-sm text-ink-500">Years of Experience</p>
            </div>
            <div className="h-10 w-px bg-ink-200" />
            <div>
              <p className="font-serif text-3xl font-semibold text-ink-950">480+</p>
              <p className="text-sm text-ink-500">Happy Clients</p>
            </div>
          </div>
        </motion.div>

        {/* 3D canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 h-[320px] sm:h-[420px] lg:order-2 lg:h-[560px]"
        >
          <Canvas
            shadows
            dpr={[1, 1.8]}
            camera={{ position: [4.5, 2.6, 5.2], fov: 38 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Scene />
          </Canvas>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-400 lg:flex">
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-ink-300" />
      </div>
    </section>
  );
}
