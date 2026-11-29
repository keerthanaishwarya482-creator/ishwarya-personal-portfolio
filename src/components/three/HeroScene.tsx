import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

function DigitalCore() {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  const knotMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8b5cf6',
        emissive: new THREE.Color('#4c1d95'),
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.8,
      }),
    []
  );

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.1;
      // Pointer parallax: the whole assembly leans toward the cursor.
      group.current.position.x = THREE.MathUtils.lerp(
        group.current.position.x,
        state.pointer.x * 0.55,
        0.045
      );
      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        state.pointer.y * 0.4,
        0.045
      );
    }
    if (knot.current) {
      knot.current.rotation.x += delta * 0.35;
      knot.current.rotation.y += delta * 0.5;
    }
    if (shell.current) {
      // Counter-rotation gives the wireframe shell a hologram feel.
      shell.current.rotation.y -= delta * 0.22;
      shell.current.rotation.z += delta * 0.08;
    }
    if (inner.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.06;
      inner.current.scale.setScalar(pulse);
      inner.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1}>
        {/* Outer wireframe shell */}
        <mesh ref={shell}>
          <icosahedronGeometry args={[2.35, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.28} />
        </mesh>
        {/* Glowing knot core */}
        <mesh ref={knot} material={knotMaterial}>
          <torusKnotGeometry args={[1.15, 0.34, 220, 32]} />
        </mesh>
        {/* Pulsing energy center */}
        <mesh ref={inner}>
          <icosahedronGeometry args={[0.55, 3]} />
          <meshBasicMaterial color="#e9d5ff" transparent opacity={0.9} />
        </mesh>
        <pointLight color="#a78bfa" intensity={14} distance={7} />
      </Float>
    </group>
  );
}

function CircuitBoard() {
  const board = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!board.current) return;
    board.current.rotation.z += delta * 0.035;
    board.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  const traces = [
    { position: [-1.55, 0, 0.8] as [number, number, number], scale: [0.9, 0.025, 0.025] as [number, number, number] },
    { position: [1.35, 0, -0.8] as [number, number, number], scale: [1.2, 0.025, 0.025] as [number, number, number] },
    { position: [-0.85, 0, -1.05] as [number, number, number], scale: [0.025, 0.025, 0.8] as [number, number, number] },
    { position: [0.95, 0, 1.05] as [number, number, number], scale: [0.025, 0.025, 0.8] as [number, number, number] },
  ];

  return (
    <group ref={board} rotation={[0.18, 0.2, 0.15]}>
      <mesh position={[0, -0.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[4.8, 3.3, 0.045]} />
        <meshStandardMaterial color="#0b1630" emissive="#0e7490" emissiveIntensity={0.2} metalness={0.85} roughness={0.3} transparent opacity={0.72} />
      </mesh>
      {traces.map((trace, index) => (
        <mesh key={index} position={[trace.position[0], -0.68, trace.position[2]]} scale={trace.scale}>
          <boxGeometry args={[1, 0.05, 1]} />
          <meshBasicMaterial color={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'} transparent opacity={0.8} />
        </mesh>
      ))}
      <mesh position={[0, -0.57, 0]}>
        <boxGeometry args={[1.15, 0.16, 0.95]} />
        <meshStandardMaterial color="#111827" emissive="#2563eb" emissiveIntensity={0.55} metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, -0.46, 0]}>
        <boxGeometry args={[0.64, 0.06, 0.52]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.85} />
      </mesh>
      {[[-1.7, 0.3], [-1.7, -0.1], [1.7, 0.3], [1.7, -0.1]].map(([x, z], index) => (
        <mesh key={`chip-${index}`} position={[x, -0.54, z]}>
          <boxGeometry args={[0.3, 0.1, 0.3]} />
          <meshStandardMaterial color="#1e3a8a" emissive="#22d3ee" emissiveIntensity={0.5} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Satellites() {
  const system = useRef<THREE.Group>(null);
  const s1 = useRef<THREE.Mesh>(null);
  const s2 = useRef<THREE.Mesh>(null);
  const s3 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (system.current) system.current.rotation.y += delta * 0.05;
    const t = state.clock.elapsedTime;
    if (s1.current) s1.current.position.set(Math.cos(t * 0.7) * 3.3, Math.sin(t * 0.7) * 0.5, Math.sin(t * 0.7) * 3.3);
    if (s2.current) s2.current.position.set(Math.cos(t * 0.5 + 2.1) * 3.9, Math.sin(t * 0.5 + 2.1) * -0.8, Math.sin(t * 0.5 + 2.1) * 3.9);
    if (s3.current) s3.current.position.set(Math.cos(t * 0.9 + 4.2) * 2.9, Math.sin(t * 0.9 + 4.2) * 0.9, Math.sin(t * 0.9 + 4.2) * 2.9);
  });

  return (
    <group ref={system}>
      <mesh ref={s1}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={1.2} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={s2}>
        <boxGeometry args={[0.22, 0.22, 0.22]} />
        <meshStandardMaterial color="#2563eb" emissive="#1e3a8a" emissiveIntensity={1} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={s3}>
        <tetrahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#a78bfa" emissive="#6d28d9" emissiveIntensity={1.1} metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

function OrbitingShapes({ pointer }: { pointer: React.MutableRefObject<THREE.Vector2> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      pointer.current.x * -0.4,
      0.03
    );
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      pointer.current.y * -0.3,
      0.03
    );
  });

  return (
    <group ref={group}>
      <Float speed={2.2} floatIntensity={1.6}>
        <mesh position={[-3.6, 1.6, -1.4]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0e7490"
            emissiveIntensity={0.7}
            roughness={0.2}
            metalness={0.8}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={1.8} floatIntensity={2}>
        <mesh position={[3.5, -1.4, -0.9]}>
          <torusGeometry args={[0.36, 0.11, 20, 60]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.8}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      </Float>
      <Float speed={2.6} floatIntensity={1.4}>
        <mesh position={[3, 1.9, -2]}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial
            color="#2563eb"
            emissive="#1e3a8a"
            emissiveIntensity={0.6}
            roughness={0.25}
            metalness={0.75}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={1.8}>
        <mesh position={[-3, -1.8, -1.6]}>
          <dodecahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#6d28d9"
            emissiveIntensity={0.65}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContent() {
  const pointer = useRef(new THREE.Vector2(0, 0));
  const { size } = useThree();
  const isSmall = size.width < 768;

  // Track pointer manually so the camera never hijacks page scroll.
  useFrame(({ pointer: p }) => {
    pointer.current.set(p.x, p.y);
  });

  return (
    <>
      <ScrollCamera />
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 5, 6]} intensity={45} color="#8b5cf6" />
      <pointLight position={[-6, -3, 4]} intensity={30} color="#22d3ee" />
      <pointLight position={[0, 6, -6]} intensity={22} color="#2563eb" />
      <Stars radius={45} depth={40} count={isSmall ? 1400 : 2800} factor={3.6} fade speed={0.6} />
      <Sparkles count={isSmall ? 60 : 120} scale={[11, 7, 6]} size={2.4} speed={0.35} color="#a78bfa" />
      <CircuitBoard />
      <DigitalCore />
      <Satellites />
      <OrbitingShapes pointer={pointer} />
    </>
  );
}

/** Scroll-controlled camera: pulls back and drifts up as the visitor scrolls away. */
function ScrollCamera() {
  const { camera } = useThree();

  useFrame(() => {
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const targetZ = 6.2 + scroll * 2.4;
    const targetY = scroll * 1.6;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <SceneContent />
    </Canvas>
  );
}
