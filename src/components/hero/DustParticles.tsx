"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function DustParticles({ count = 420 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = Math.random() * 14 + 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      rnd[i] = Math.random() * Math.PI * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.userData.randoms = rnd;
    return g;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.15;
    const attr = ref.current.geometry.attributes.position;
    const arr = attr.array as Float32Array;
    const rnd = ref.current.geometry.userData.randoms as Float32Array;
    for (let i = 0; i < count; i++) {
      const phase = rnd[i];
      arr[i * 3 + 1] += Math.sin(t + phase) * 0.002;
      arr[i * 3] += Math.cos(t * 0.6 + phase) * 0.0012;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        color="#f5e6c8"
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
