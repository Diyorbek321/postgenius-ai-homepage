import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const AI_CORE_COLOR = "#22b8f0";
const ORBIT_COLOR = "#a855f7";

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) {
      ref.current.rotation.y += delta * 0.35;
      ref.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.35, 24]} />
      <MeshDistortMaterial
        color={AI_CORE_COLOR}
        emissive={ORBIT_COLOR}
        emissiveIntensity={0.35}
        roughness={0.15}
        metalness={0.85}
        distort={0.35}
        speed={1.6}
      />
    </mesh>
  );
}

function Shell() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) ref.current.rotation.y -= delta * 0.2;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2.1, 1]} />
      <meshBasicMaterial color={ORBIT_COLOR} wireframe transparent opacity={0.25} />
    </mesh>
  );
}

function OrbitRing({ radius, tilt, speed, color }: { radius: number; tilt: number; speed: number; color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (group.current) group.current.rotation.z += delta * speed;
  });

  return (
    <group ref={group} rotation={[tilt, 0, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.015, 12, 128]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} roughness={0.3} />
      </mesh>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      const r = 3 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#9bd7ff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

const HeroScene = () => {
  return (
    <div className="relative w-full aspect-square max-h-[560px]">
      <div className="absolute inset-0 bg-gradient-glow" />
      <Canvas
        className="relative !w-full !h-full"
        dpr={[1, 2]}
        camera={{ position: [0, 0.6, 6.2], fov: 45 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#7dd3fc" />
        <pointLight position={[-5, -3, -2]} intensity={20} color={ORBIT_COLOR} />
        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
            <Core />
            <Shell />
          </Float>
          <OrbitRing radius={2.6} tilt={1.2} speed={0.32} color="#38bdf8" />
          <OrbitRing radius={3.1} tilt={-0.8} speed={-0.24} color={ORBIT_COLOR} />
          <OrbitRing radius={2.2} tilt={0.35} speed={0.45} color="#e879f9" />
          <Particles />
          <Environment>
            <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 10, 1]} />
            <Lightformer intensity={1.2} color="#a855f7" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[16, 2, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
