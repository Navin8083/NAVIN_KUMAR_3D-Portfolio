import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function OrbitalRings({ mouseOffset }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseOffset.x * 0.45,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouseOffset.y * 0.35,
        0.06
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32;
      ring1Ref.current.rotation.x = 0.65 + Math.sin(t * 0.6) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.24;
      ring2Ref.current.rotation.y = 0.55 + Math.cos(t * 0.5) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Electric Blue Gyroscope Ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.55, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#367BFF"
          emissive="#367BFF"
          emissiveIntensity={2.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Mid Neon Purple Orbital Ring */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.25, 0.014, 16, 96]} />
        <meshStandardMaterial
          color="#9B5CFF"
          emissive="#9B5CFF"
          emissiveIntensity={2.4}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Dashed Cyan Precision Ring */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.85, 0.012, 12, 48]} />
        <meshBasicMaterial
          color="#00D9FF"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Floating Geometric Tech Nodes */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={0.6}>
        <mesh position={[-2.3, 1.5, -0.4]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={2.5}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={0.7}>
        <mesh position={[2.4, -1.3, -0.2]}>
          <icosahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial
            color="#9B5CFF"
            emissive="#9B5CFF"
            emissiveIntensity={2.5}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.5}>
        <mesh position={[2.1, 1.65, -0.6]}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial
            color="#367BFF"
            emissive="#367BFF"
            emissiveIntensity={2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Ground Holographic Projection Grid */}
      <gridHelper
        args={[10, 18, '#367BFF', '#101A35']}
        position={[0, -2.55, -0.5]}
      />
    </group>
  );
}

export default function HeroHoloStage({ mouseOffset = { x: 0, y: 0 } }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.75]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 4]} intensity={1.4} color="#00D9FF" />
        <pointLight position={[-3, -2, 3]} intensity={1.4} color="#9B5CFF" />
        <OrbitalRings mouseOffset={mouseOffset} />
      </Canvas>
    </div>
  );
}
