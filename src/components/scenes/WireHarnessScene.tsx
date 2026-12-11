"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function HarnessModel() {
  const groupRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Mesh>(null);

  const cables = useMemo(() => {
    const specs = [
      {
        points: [
          new THREE.Vector3(-2.1, 0.45, 0.15),
          new THREE.Vector3(-1.0, 0.3, 0.25),
          new THREE.Vector3(0, 0.06, 0),
          new THREE.Vector3(1.1, 0.22, -0.2),
          new THREE.Vector3(2.1, 0.35, -0.1),
        ],
        color: "#ff6a13",
        radius: 0.045,
      },
      {
        points: [
          new THREE.Vector3(-2.1, 0.15, -0.15),
          new THREE.Vector3(-0.9, 0.1, -0.05),
          new THREE.Vector3(0, 0.0, 0.05),
          new THREE.Vector3(1.0, 0.05, 0.12),
          new THREE.Vector3(2.1, 0.12, 0.1),
        ],
        color: "#2dd4ff",
        radius: 0.04,
      },
      {
        points: [
          new THREE.Vector3(-2.1, -0.15, 0.2),
          new THREE.Vector3(-0.9, -0.08, 0.1),
          new THREE.Vector3(0, -0.04, -0.04),
          new THREE.Vector3(1.0, -0.1, 0.06),
          new THREE.Vector3(2.1, -0.15, 0.15),
        ],
        color: "#64748b",
        radius: 0.036,
      },
      {
        points: [
          new THREE.Vector3(-2.1, -0.45, -0.1),
          new THREE.Vector3(-1.0, -0.32, -0.2),
          new THREE.Vector3(0, -0.07, 0.03),
          new THREE.Vector3(1.05, -0.25, -0.15),
          new THREE.Vector3(2.1, -0.35, -0.12),
        ],
        color: "#ff6a13",
        radius: 0.042,
      },
    ];

    return specs.map((spec) => {
      const curve = new THREE.CatmullRomCurve3(spec.points);
      const geometry = new THREE.TubeGeometry(curve, 40, spec.radius, 8, false);
      return { geometry, color: spec.color };
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle auto-rotation + mouse parallax tilt
      const targetRotY = Math.sin(t * 0.35) * 0.25 + state.pointer.x * 0.35;
      const targetRotX = -state.pointer.y * 0.22 + 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    if (scanRef.current) {
      scanRef.current.position.x = Math.sin(t * 1.1) * 1.9;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Left Connector Housing */}
      <mesh position={[-2.35, 0, 0]}>
        <boxGeometry args={[0.65, 1.35, 0.72]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-2.0, 0, 0]}>
        <boxGeometry args={[0.12, 1.15, 0.56]} />
        <meshStandardMaterial color="#2dd4ff" emissive="#2dd4ff" emissiveIntensity={0.35} />
      </mesh>

      {/* Right Connector Housing */}
      <mesh position={[2.35, 0, 0]}>
        <boxGeometry args={[0.65, 1.1, 0.65]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[2.0, 0, 0]}>
        <boxGeometry args={[0.12, 0.9, 0.5]} />
        <meshStandardMaterial color="#ff6a13" emissive="#ff6a13" emissiveIntensity={0.4} />
      </mesh>

      {/* Center Harness Sleeve */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.75, 12]} />
        <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Cable Splines */}
      {cables.map((cable, idx) => (
        <mesh key={idx} geometry={cable.geometry}>
          <meshStandardMaterial
            color={cable.color}
            metalness={0.25}
            roughness={0.45}
          />
        </mesh>
      ))}

      {/* Glowing Barcode Traceability Scan Line */}
      <mesh ref={scanRef} position={[0, 0, 0]}>
        <planeGeometry args={[0.04, 2.2]} />
        <meshBasicMaterial
          color="#2dd4ff"
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function WireHarnessScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.3, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#eaf0f6" />
      <pointLight position={[-3, 1, 2]} intensity={1.8} color="#2dd4ff" />
      <pointLight position={[3, -1, 2]} intensity={1.8} color="#ff6a13" />
      <HarnessModel />
    </Canvas>
  );
}
