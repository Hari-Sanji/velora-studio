"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useRef } from "react";
import type { Group, Mesh } from "three";

type Pointer = { x: number; y: number };

function Sculpture({ pointer }: { pointer: React.RefObject<Pointer> }) {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const sats = useRef<Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = pointer.current;
    if (group.current) {
      group.current.rotation.y += (p.x * 0.45 - group.current.rotation.y) * Math.min(1, delta * 2.5);
      group.current.rotation.x += (-p.y * 0.3 - group.current.rotation.x) * Math.min(1, delta * 2.5);
    }
    if (knot.current) {
      knot.current.rotation.x = t * 0.12;
      knot.current.rotation.y = t * 0.18;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.22;
    if (ringB.current) ringB.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.12;
    if (sats.current) sats.current.rotation.y = -t * 0.35;
  });

  return (
    <group ref={group} scale={0.72} position={[0.35, 0.1, 0]}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1, 0.34, 320, 48, 2, 3]} />
          <meshPhysicalMaterial
            color="#e4dcff"
            metalness={0.05}
            roughness={0.06}
            transmission={1}
            thickness={0.9}
            ior={1.5}
            iridescence={1}
            iridescenceIOR={1.3}
            iridescenceThicknessRange={[120, 680]}
            clearcoat={1}
            clearcoatRoughness={0.08}
            attenuationColor="#8b5cf6"
            attenuationDistance={2.6}
            envMapIntensity={1.6}
          />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.012, 16, 256]} />
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.18} envMapIntensity={2} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.4, -0.6, 0.4]}>
        <torusGeometry args={[2.5, 0.006, 16, 256]} />
        <meshStandardMaterial color="#c4b5fd" metalness={1} roughness={0.25} envMapIntensity={1.6} />
      </mesh>
      <group ref={sats} rotation={[0.35, 0, 0.2]}>
        {[0, 2.1, 4.2].map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 2.05, Math.sin(a) * 0.25, Math.sin(a) * 2.05]}>
            <sphereGeometry args={[0.04 + i * 0.015, 24, 24]} />
            <meshBasicMaterial color={i === 1 ? "#ffffff" : "#c4b5fd"} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene({ active }: { active: boolean }) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={5} color="#8b5cf6" />
      <Sculpture pointer={pointer} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 4, -6]} scale={[10, 1.2, 1]} />
        <Lightformer form="rect" intensity={4} color="#a78bfa" position={[-5, 0, -3]} rotation-y={Math.PI / 3} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#c4b5fd" position={[5, -1, -2]} rotation-y={-Math.PI / 3} scale={[5, 1.5, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 0, 6]} scale={3} />
      </Environment>
    </Canvas>
  );
}
