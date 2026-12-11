"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ConnectorMateSceneProps {
  mated: boolean;
}

function MatingConnector({ mated }: { mated: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const plugRef = useRef<THREE.Group>(null);
  const socketRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.28;
      groupRef.current.rotation.x = 0.22;
    }

    const targetOffset = mated ? 0.36 : 0.95;
    if (plugRef.current) {
      plugRef.current.position.x = THREE.MathUtils.lerp(
        plugRef.current.position.x,
        -targetOffset,
        0.08
      );
    }
    if (socketRef.current) {
      socketRef.current.position.x = THREE.MathUtils.lerp(
        socketRef.current.position.x,
        targetOffset,
        0.08
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Male Plug */}
      <group ref={plugRef} position={[-0.95, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.9, 0.72, 0.72]} />
          <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.35} />
        </mesh>
        {[-0.18, 0, 0.18].map((y) => (
          <mesh key={y} position={[0.55, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.35, 8]} />
            <meshStandardMaterial
              color="#ff6a13"
              emissive="#ff6a13"
              emissiveIntensity={0.45}
            />
          </mesh>
        ))}
      </group>

      {/* Female Receptacle */}
      <group ref={socketRef} position={[0.95, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.95, 0.84, 0.84]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[-0.48, 0, 0]}>
          <boxGeometry args={[0.08, 0.68, 0.68]} />
          <meshStandardMaterial
            color={mated ? "#22c55e" : "#2dd4ff"}
            emissive={mated ? "#22c55e" : "#2dd4ff"}
            emissiveIntensity={mated ? 1.1 : 0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function ConnectorMateScene({ mated }: ConnectorMateSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.4, 4.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} color="#eaf0f6" />
      <pointLight position={[-2, 1, 2]} intensity={1.6} color="#ff6a13" />
      <pointLight position={[2, -1, 2]} intensity={1.6} color="#2dd4ff" />
      <MatingConnector mated={mated} />
    </Canvas>
  );
}
