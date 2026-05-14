"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { PalaceModel } from "./PalaceModel";
import { DustParticles } from "./DustParticles";

function CinematicCamera({
  mouse,
  scrollY,
}: {
  mouse: { x: number; y: number };
  scrollY: number;
}) {
  const { camera } = useThree();
  const base = useRef({ y: 26, z: 22, x: 0 });

  useEffect(() => {
    camera.position.set(0, base.current.y, base.current.z);
    camera.lookAt(0, 3, 0);
    const tween = gsap.to(base.current, {
      y: 7.4,
      z: 13.2,
      duration: 9,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.lookAt(0, 2.2, 0);
      },
    });
    return () => {
      tween.kill();
    };
  }, [camera]);

  useFrame(() => {
    const scrollEase = Math.min(scrollY / 900, 1);
    const px = mouse.x * 0.45;
    const py = mouse.y * 0.22;
    camera.position.set(
      px,
      base.current.y + py - scrollEase * 0.55,
      base.current.z,
    );
    camera.lookAt(0, 2.2 - scrollEase * 0.15, 0);
  });

  return null;
}

function WarmFog() {
  const { scene } = useThree();
  useEffect(() => {
    scene.fog = new THREE.FogExp2("#d9c4a8", 0.045);
    scene.background = new THREE.Color("#f0d9bc");
    return () => {
      scene.fog = null;
      scene.background = null;
    };
  }, [scene]);
  return null;
}

function DriftingLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.25;
    ref.current.position.x = Math.sin(t) * 6;
    ref.current.position.z = 4 + Math.cos(t * 0.8) * 2;
  });
  return (
    <pointLight
      ref={ref}
      color="#ffd9a8"
      intensity={1.1}
      distance={40}
      decay={2}
    />
  );
}

function SceneContent({
  mouse,
  scrollY,
}: {
  mouse: { x: number; y: number };
  scrollY: number;
}) {
  return (
    <>
      <WarmFog />
      {/*
        SoftShadows patches shadow chunks for legacy depth textures; Three r184 uses
        sampler2DShadow + built-in Vogel/PCF in the same chunk → duplicate symbols / broken GLSL.
      */}
      <ambientLight intensity={0.35} color="#ffe8d0" />
      <directionalLight
        castShadow
        position={[10, 18, 8]}
        intensity={2.1}
        color="#fff2d6"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={80}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-radius={5}
        shadow-bias={-0.00025}
      />
      <hemisphereLight color="#fff5e6" groundColor="#7a5c45" intensity={0.55} />
      <DriftingLight />
      <CinematicCamera mouse={mouse} scrollY={scrollY} />
      <PalaceModel scrollParallax={mouse.x * 0.02} />
      <DustParticles count={380} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial
          color="#e6d3bc"
          roughness={1}
          metalness={0}
        />
      </mesh>
      <Suspense fallback={null}>
        <Environment preset="sunset" environmentIntensity={0.45} />
      </Suspense>
    </>
  );
}

export function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: 42, near: 0.1, far: 120 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.shadowMap.type = THREE.PCFShadowMap;
      }}
      className="h-full w-full"
    >
      <SceneContent mouse={mouse} scrollY={scrollY} />
    </Canvas>
  );
}
