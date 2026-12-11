"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FactoryNetworkSceneProps {
  scrollProgress: number;
}

function NetworkModel({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // 13 plant nodes arranged in an isometric network
  const plantPositions = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 13; i++) {
      if (i < 10) {
        const angle = (i / 10) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(angle) * 1.95,
            Math.sin(i * 1.7) * 0.25,
            Math.sin(angle) * 1.55
          )
        );
      } else {
        const angle = ((i - 10) / 3) * Math.PI * 2 + 0.4;
        pts.push(
          new THREE.Vector3(
            Math.cos(angle) * 0.72,
            0.35,
            Math.sin(angle) * 0.62
          )
        );
      }
    }
    return pts;
  }, []);

  // Connecting arcs between outer plants and hub plants
  const arcGeometries = useMemo(() => {
    return plantPositions.slice(0, 10).map((start, idx) => {
      const end = plantPositions[10 + (idx % 3)];
      const mid = start.clone().lerp(end, 0.5);
      mid.y += 0.65;
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return new THREE.TubeGeometry(curve, 20, 0.014, 6, false);
    });
  }, [plantPositions]);

  // 319 machine points moving between source and target plants
  const { machineSeeds, initialPositions } = useMemo(() => {
    const count = 319;
    const seeds = Array.from({ length: count }, (_, i) => ({
      from: i % 10,
      to: 10 + (i % 3),
      phase: (i * 0.037) % 1,
      jitterX: (((i * 17) % 10) - 5) * 0.025,
      jitterZ: (((i * 29) % 10) - 5) * 0.025,
    }));
    const positions = new Float32Array(count * 3);
    seeds.forEach((s, i) => {
      const p = plantPositions[s.from];
      positions[i * 3] = p.x + s.jitterX;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z + s.jitterZ;
    });
    return { machineSeeds: seeds, initialPositions: positions };
  }, [plantPositions]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12;
    }

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const factor = Math.max(0.1, Math.min(1, scrollProgress));

      machineSeeds.forEach((s, i) => {
        const start = plantPositions[s.from];
        const end = plantPositions[s.to];
        const progress = (s.phase + t * 0.16 * (0.5 + factor)) % 1;
        const x = THREE.MathUtils.lerp(start.x, end.x, progress) + s.jitterX;
        const z = THREE.MathUtils.lerp(start.z, end.z, progress) + s.jitterZ;
        const arcLift = Math.sin(progress * Math.PI) * 0.55;
        const y = THREE.MathUtils.lerp(start.y, end.y, progress) + arcLift;

        arr[i * 3] = x;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = z;
      });
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0.3, 0]} position={[0, -0.1, 0]}>
      {/* Base isometric grid disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
        <ringGeometry args={[0.8, 2.35, 32]} />
        <meshBasicMaterial
          color="#2a3a4f"
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 13 Plant Nodes */}
      {plantPositions.map((pos, idx) => {
        const isHub = idx >= 10;
        return (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[isHub ? 0.16 : 0.11, 0]} />
            <meshStandardMaterial
              color={isHub ? "#ff6a13" : "#2dd4ff"}
              emissive={isHub ? "#ff6a13" : "#2dd4ff"}
              emissiveIntensity={0.75}
            />
          </mesh>
        );
      })}

      {/* Network Arcs */}
      {arcGeometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshBasicMaterial color="#2dd4ff" transparent opacity={0.35} />
        </mesh>
      ))}

      {/* 319 Machine Points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ff6a13"
          size={0.055}
          sizeAttenuation
          transparent
          opacity={0.9}
        />
      </points>
    </group>
  );
}

export default function FactoryNetworkScene({
  scrollProgress,
}: FactoryNetworkSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 2.2, 4.9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} color="#eaf0f6" />
      <pointLight position={[-2, 2, 2]} intensity={1.6} color="#2dd4ff" />
      <pointLight position={[2, 1, -2]} intensity={1.6} color="#ff6a13" />
      <NetworkModel scrollProgress={scrollProgress} />
    </Canvas>
  );
}
