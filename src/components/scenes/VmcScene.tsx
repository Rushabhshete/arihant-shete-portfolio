"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VmcSceneProps {
  scrollProgress: number;
}

function VmcAssembly({ scrollProgress }: { scrollProgress: number }) {
  const spindleGroupRef = useRef<THREE.Group>(null);
  const toolRef = useRef<THREE.Mesh>(null);
  const probeRef = useRef<THREE.Group>(null);
  const chipsRef = useRef<THREE.Group>(null);

  const chips = useMemo(() => {
    const count =
      typeof window !== "undefined" && window.innerWidth < 768 ? 10 : 20;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      angle: (i / count) * Math.PI * 2,
      radius: 0.25 + ((i * 7) % 10) * 0.055,
      speed: 1.5 + (i % 4) * 0.45,
      yOffset: ((i * 3) % 7) * 0.08,
    }));
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Spindle moves along X-axis toolpath with scrollProgress (0 -> 0.65)
    if (spindleGroupRef.current) {
      const toolPhase = Math.min(1, scrollProgress / 0.65);
      const targetX = -0.9 + toolPhase * 1.45;
      const targetY = 0.72 - Math.sin(toolPhase * Math.PI) * 0.16;
      spindleGroupRef.current.position.x = THREE.MathUtils.lerp(
        spindleGroupRef.current.position.x,
        targetX,
        0.1
      );
      spindleGroupRef.current.position.y = THREE.MathUtils.lerp(
        spindleGroupRef.current.position.y,
        targetY,
        0.1
      );
    }

    // Cutting tool spins continuously
    if (toolRef.current) {
      toolRef.current.rotation.y = t * 14;
    }

    // CMM probe lowers to touch workpiece as scrollProgress > 0.55
    if (probeRef.current) {
      const probePhase = Math.max(0, Math.min(1, (scrollProgress - 0.5) / 0.4));
      const targetProbeY = 1.05 - probePhase * 0.72;
      probeRef.current.position.y = THREE.MathUtils.lerp(
        probeRef.current.position.y,
        targetProbeY,
        0.1
      );
    }

    // Subtle chip shimmer
    if (chipsRef.current) {
      chipsRef.current.children.forEach((child, idx) => {
        const spec = chips[idx];
        if (!spec) return;
        const cycle = (t * spec.speed + spec.yOffset) % 1;
        child.position.x =
          (spindleGroupRef.current?.position.x ?? 0) +
          Math.cos(spec.angle + t) * spec.radius * cycle;
        child.position.z = Math.sin(spec.angle + t) * spec.radius * cycle;
        child.position.y = -0.15 + Math.sin(cycle * Math.PI) * 0.32;
      });
    }
  });

  const cmmTouching = scrollProgress > 0.82;

  return (
    <group rotation={[0.28, -0.42, 0]} position={[0, -0.25, 0]}>
      {/* VMC Worktable */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[3.6, 0.28, 2.0]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* T-slot grooves */}
      {[-0.55, 0, 0.55].map((z) => (
        <mesh key={z} position={[0, -0.43, z]}>
          <boxGeometry args={[3.5, 0.02, 0.08]} />
          <meshStandardMaterial color="#0b0f14" />
        </mesh>
      ))}

      {/* Fixture & Machined Workpiece */}
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[2.2, 0.44, 1.15]} />
        <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Machined pocket highlight */}
      <mesh position={[-0.2, 0.01, 0]}>
        <boxGeometry args={[1.25, 0.04, 0.65]} />
        <meshStandardMaterial
          color="#ff6a13"
          emissive="#ff6a13"
          emissiveIntensity={0.2}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* VMC Spindle + Cutting Tool */}
      <group ref={spindleGroupRef} position={[-0.9, 0.72, 0]}>
        {/* Spindle Housing */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.32, 0.36, 0.75, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Collet Chuck */}
        <mesh position={[0, 0.0, 0]}>
          <cylinderGeometry args={[0.16, 0.12, 0.25, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Endmill Cutting Tool */}
        <mesh ref={toolRef} position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.52, 8]} />
          <meshStandardMaterial
            color="#ff6a13"
            emissive="#ff6a13"
            emissiveIntensity={0.35}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Metal Chips */}
      <group ref={chipsRef}>
        {chips.map((chip) => (
          <mesh key={chip.id} scale={0.04}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={chip.id % 3 === 0 ? "#ff6a13" : "#cbd5e1"}
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* CMM Inspection Probe */}
      <group ref={probeRef} position={[0.92, 1.05, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.7, 10]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.085, 12, 12]} />
          <meshStandardMaterial
            color="#2dd4ff"
            emissive="#2dd4ff"
            emissiveIntensity={cmmTouching ? 1.4 : 0.45}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function VmcScene({ scrollProgress }: VmcSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.1, 4.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#eaf0f6" />
      <pointLight position={[-2.5, 2, 2]} intensity={1.6} color="#ff6a13" />
      <pointLight position={[2.5, 1.5, 2]} intensity={1.6} color="#2dd4ff" />
      <VmcAssembly scrollProgress={scrollProgress} />
    </Canvas>
  );
}
