"use client";

import { useMemo, useRef } from "react";
import { Group } from "three";
import { useFrame } from "@react-three/fiber";

const sandstone = "#c9a882";
const sandstoneDark = "#a88968";
const marble = "#f2ebe2";
const gold = "#d4af5a";
const wood = "#5c4330";

function SteppedFacade({
  position,
}: {
  position: [number, number, number];
}) {
  const steps = 12;
  return (
    <group position={position}>
      {Array.from({ length: steps }).map((_, i) => (
        <mesh
          key={i}
          position={[0, i * 0.35, -0.15 - i * 0.04]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[6.2 - i * 0.12, 0.32, 0.45]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? sandstone : sandstoneDark}
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}

function Jharokha({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 0.4, 0.25]}>
        <boxGeometry args={[0.55, 0.85, 0.35]} />
        <meshStandardMaterial color={sandstoneDark} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.55, 0.42]}>
        <boxGeometry args={[0.62, 0.12, 0.5]} />
        <meshStandardMaterial
          color={gold}
          roughness={0.35}
          metalness={0.65}
          emissive="#4a3a12"
          emissiveIntensity={0.08}
        />
      </mesh>
      <mesh position={[0, 0.35, 0.46]}>
        <torusGeometry args={[0.18, 0.03, 12, 24, Math.PI]} />
        <meshStandardMaterial
          color={gold}
          roughness={0.4}
          metalness={0.7}
        />
      </mesh>
    </group>
  );
}

function ArchRow({ y }: { y: number }) {
  const arches = [-2.2, -1.1, 0, 1.1, 2.2];
  return (
    <group position={[0, y, 1.02]}>
      {arches.map((x, i) => (
        <mesh key={i} position={[x, 0, 0]} castShadow>
          <torusGeometry args={[0.38, 0.08, 12, 32, Math.PI]} />
          <meshStandardMaterial
            color={marble}
            roughness={0.45}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

export function PalaceModel({
  scrollParallax = 0,
}: {
  scrollParallax?: number;
}) {
  const root = useRef<Group>(null);

  const lattice = useMemo(() => {
    const holes: [number, number, number][] = [];
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 6; j++) {
        holes.push([-1.2 + i * 0.55, 2.2 + j * 0.35, 1.01]);
      }
    }
    return holes;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!root.current) return;
    root.current.rotation.y = Math.sin(t * 0.08) * 0.04 + scrollParallax * 0.12;
  });

  return (
    <group ref={root} position={[0, -0.6, 0]}>
      {/* Marble podium */}
      <mesh receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[14, 0.3, 10]} />
        <meshStandardMaterial color={marble} roughness={0.35} metalness={0.08} />
      </mesh>

      {/* Main mass — modern villa fused with palace base */}
      <mesh castShadow receiveShadow position={[0, 2.2, 0]}>
        <boxGeometry args={[7.5, 4.2, 5]} />
        <meshStandardMaterial color={sandstone} roughness={0.88} metalness={0.03} />
      </mesh>

      {/* Crown cornice */}
      <mesh castShadow position={[0, 4.45, 0]}>
        <boxGeometry args={[8.2, 0.35, 5.6]} />
        <meshStandardMaterial
          color={gold}
          roughness={0.45}
          metalness={0.55}
          emissive="#3a2a0a"
          emissiveIntensity={0.06}
        />
      </mesh>

      {/* Side wings */}
      <mesh castShadow receiveShadow position={[-4.6, 1.8, 0.3]}>
        <boxGeometry args={[2.8, 3.4, 4.2]} />
        <meshStandardMaterial color={sandstoneDark} roughness={0.9} />
      </mesh>
      <mesh castShadow receiveShadow position={[4.6, 1.8, 0.3]}>
        <boxGeometry args={[2.8, 3.4, 4.2]} />
        <meshStandardMaterial color={sandstoneDark} roughness={0.9} />
      </mesh>

      <SteppedFacade position={[0, 2.8, 2.55]} />

      {/* Jharokhas */}
      <Jharokha position={[-2.8, 2.4, 2.62]} />
      <Jharokha position={[0, 2.9, 2.62]} scale={1.15} />
      <Jharokha position={[2.8, 2.4, 2.62]} />

      <ArchRow y={0.9} />

      {/* Geometric lattice hint */}
      {lattice.map((p, idx) => (
        <mesh key={idx} position={p} castShadow>
          <boxGeometry args={[0.12, 0.22, 0.06]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? gold : sandstoneDark}
            roughness={0.55}
            metalness={idx % 3 === 0 ? 0.5 : 0.1}
          />
        </mesh>
      ))}

      {/* Courtyard pool hint */}
      <mesh receiveShadow position={[0, 0.32, -2.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 2.2]} />
        <meshStandardMaterial
          color="#8ec5d6"
          roughness={0.15}
          metalness={0.35}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Wood accents — entrance canopy */}
      <mesh castShadow position={[0, 1.1, 2.65]}>
        <boxGeometry args={[2.4, 0.12, 0.9]} />
        <meshStandardMaterial color={wood} roughness={0.75} metalness={0.05} />
      </mesh>

      {/* Small domes */}
      {[-3.2, 3.2].map((x) => (
        <mesh key={x} castShadow position={[x, 4.9, 0.2]}>
          <sphereGeometry args={[0.45, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color={marble}
            roughness={0.4}
            metalness={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}
