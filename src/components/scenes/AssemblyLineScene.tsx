"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AssemblyLineSceneProps {
  scrollProgress: number;
}

const STATIONS = [-1.8, -0.9, 0, 0.9, 1.8];

function AssemblyLineModel({ scrollProgress }: { scrollProgress: number }) {
  const partsRef = useRef<THREE.Group>(null);
  const balanceFactor = Math.max(0, Math.min(1, (scrollProgress - 0.25) / 0.5));

  // Red bottleneck (#ef4444) transitions to balanced green (#22c55e)
  const bottleneckColor = new THREE.Color("#ef4444").lerp(
    new THREE.Color("#22c55e"),
    balanceFactor
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Takt-time rhythm speeds up smoothly as bottlenecks balance
    const speed = 0.42 + balanceFactor * 0.32;

    if (partsRef.current) {
      partsRef.current.children.forEach((part, idx) => {
        const offset = (idx / 5 + t * speed * 0.25) % 1;
        part.position.x = -2.1 + offset * 4.2;
      });
    }
  });

  return (
    <group rotation={[0.32, -0.35, 0]} position={[0, -0.15, 0]}>
      {/* Conveyor Base */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[4.6, 0.22, 0.9]} />
        <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.4} />
      </mesh>

      {/* Conveyor Belt Surface */}
      <mesh position={[0, -0.17, 0]}>
        <boxGeometry args={[4.5, 0.05, 0.72]} />
        <meshStandardMaterial color="#0b0f14" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* 5 Workstations */}
      {STATIONS.map((x, idx) => {
        const isBottleneck = idx === 1 || idx === 3;
        const indicatorColor = isBottleneck ? bottleneckColor : "#22c55e";

        return (
          <group key={x} position={[x, 0.35, -0.58]}>
            {/* Station Pillar */}
            <mesh>
              <boxGeometry args={[0.46, 0.9, 0.38]} />
              <meshStandardMaterial
                color="#1e293b"
                metalness={0.5}
                roughness={0.4}
              />
            </mesh>
            {/* Status Beacon */}
            <mesh position={[0, 0.56, 0]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial
                color={indicatorColor}
                emissive={indicatorColor}
                emissiveIntensity={1.1}
              />
            </mesh>
          </group>
        );
      })}

      {/* Parts flowing at Takt-time rhythm */}
      <group ref={partsRef}>
        {[0, 1, 2, 3, 4].map((idx) => (
          <mesh key={idx} position={[-2 + idx * 0.9, -0.04, 0]}>
            <boxGeometry args={[0.28, 0.2, 0.32]} />
            <meshStandardMaterial
              color="#ff6a13"
              metalness={0.35}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function AssemblyLineScene({
  scrollProgress,
}: AssemblyLineSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.35, 4.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#eaf0f6" />
      <pointLight position={[-3, 2, 2]} intensity={1.5} color="#2dd4ff" />
      <pointLight position={[3, 1.5, 2]} intensity={1.5} color="#ff6a13" />
      <AssemblyLineModel scrollProgress={scrollProgress} />
    </Canvas>
  );
}
