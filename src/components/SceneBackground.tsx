// ============= Ambient 3D background shared across pages =============
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const BLUE = "#22b8f0";
const PURPLE = "#a855f7";
const PINK = "#e879f9";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#9bd7ff" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function Blob({ position, scale, color, emissive, speed }: {
  position: [number, number, number];
  scale: number;
  color: string;
  emissive: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25 * speed;
      ref.current.rotation.x += delta * 0.1 * speed;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 20]} />
        <MeshDistortMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.4}
          speed={1.4}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function WireKnot({ position, scale, color, speed }: {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) {
      ref.current.rotation.x += delta * 0.2 * speed;
      ref.current.rotation.z += delta * 0.15 * speed;
    }
  });
  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

function Ring({ position, radius, color, tilt, speed }: {
  position: [number, number, number];
  radius: number;
  color: string;
  tilt: number;
  speed: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.8}>
      <group ref={ref} position={position} rotation={[tilt, 0, 0]}>
        <mesh>
          <torusGeometry args={[radius, 0.012, 10, 96]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} roughness={0.3} transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  );
}

const SceneBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 6, 4]} intensity={1.6} color="#7dd3fc" />
        <pointLight position={[-6, -4, -2]} intensity={18} color={PURPLE} />
        <Suspense fallback={null}>
          <Blob position={[-6.5, 2.2, -3]} scale={1.1} color={BLUE} emissive={PURPLE} speed={1} />
          <Blob position={[7, -2.4, -4]} scale={1.4} color={PURPLE} emissive={PINK} speed={-0.8} />
          <Blob position={[5.5, 3.2, -6]} scale={0.8} color={PINK} emissive={BLUE} speed={1.2} />
          <WireKnot position={[-7.5, -3, -5]} scale={0.9} color={BLUE} speed={1} />
          <WireKnot position={[7.5, 1.5, -7]} scale={0.7} color={PURPLE} speed={-1} />
          <Ring position={[-4, 3.5, -5]} radius={1.6} color="#38bdf8" tilt={1.1} speed={0.3} />
          <Ring position={[4.5, -3.8, -3]} radius={1.3} color={PINK} tilt={-0.7} speed={-0.4} />
          <ParticleField />
          <Environment>
            <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 10, 1]} />
            <Lightformer intensity={1.2} color={PURPLE} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[16, 2, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
      {/* Soft vignette so content stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/80" />
    </div>
  );
};

export default SceneBackground;
