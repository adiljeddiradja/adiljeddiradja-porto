"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingShape({
  geometry,
  color,
  position,
  speed,
  scale = 1,
}: {
  geometry: React.ReactNode;
  color: string;
  position: [number, number, number];
  speed: number;
  scale?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.1}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[0, 0, 10]} intensity={0.8} />

      <FloatingShape
        geometry={<boxGeometry args={[2.2, 2.2, 2.2]} />}
        color="#34D399"
        position={[-2.5, 0.5, 0]}
        speed={1.2}
        scale={1}
      />
      <FloatingShape
        geometry={<sphereGeometry args={[1.4, 64, 64]} />}
        color="#2563EB"
        position={[2.5, -0.5, -1]}
        speed={0.9}
        scale={1}
      />
      <FloatingShape
        geometry={<torusGeometry args={[1.2, 0.4, 32, 64]} />}
        color="#F43F5E"
        position={[0, 1.8, -2]}
        speed={1.1}
        scale={1}
      />
      <FloatingShape
        geometry={<octahedronGeometry args={[1.3]} />}
        color="#F8F7F4"
        position={[0, -2, 1]}
        speed={1.3}
        scale={0.8}
      />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
