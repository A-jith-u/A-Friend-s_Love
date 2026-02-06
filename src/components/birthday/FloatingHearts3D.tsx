import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Heart({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create heart shape
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    
    shape.moveTo(x + 0.5, y + 0.5);
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1, y);
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);
    
    return shape;
  }, []);

  const geometry = useMemo(() => {
    const extrudeSettings = {
      depth: 0.3,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 2,
      bevelSize: 0.1,
      bevelThickness: 0.1
    };
    return new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
  }, [heartShape]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * speed) * 0.3;
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={position}
        scale={scale}
        rotation={[Math.PI, 0, 0]}
      >
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#a78bfa"
          emissiveIntensity={0.3}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
    </Float>
  );
}

function StarShape({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={position}>
        {/* Star points - simplified */}
        {[...Array(5)].map((_, i) => (
          <mesh
            key={i}
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 0.4,
              Math.sin((i / 5) * Math.PI * 2) * 0.4,
              0
            ]}
            scale={0.15}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#fef08a"
              emissiveIntensity={0.4}
              metalness={0.2}
              roughness={0.3}
            />
          </mesh>
        ))}
        {/* Center */}
        <mesh position={[0, 0, 0]} scale={0.2}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fef9c3"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Moon({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position} scale={0.4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fef3c7"
          emissiveIntensity={0.3}
          metalness={0.1}
          roughness={0.5}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const hearts = useMemo(() => {
    return [...Array(12)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5 - 3
      ] as [number, number, number],
      scale: 0.15 + Math.random() * 0.2,
      speed: 0.3 + Math.random() * 0.5
    }));
  }, []);

  const stars = useMemo(() => {
    return [...Array(5)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4 - 4
      ] as [number, number, number]
    }));
  }, []);

  const moons = useMemo(() => {
    return [...Array(3)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 3 - 5
      ] as [number, number, number]
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#fef08a" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a78bfa" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#c4b5fd" />
      
      {hearts.map((heart, i) => (
        <Heart key={i} {...heart} />
      ))}
      
      {stars.map((star, i) => (
        <StarShape key={i} {...star} />
      ))}
      
      {moons.map((moon, i) => (
        <Moon key={i} {...moon} />
      ))}
      
      <Sparkles
        count={100}
        size={3}
        speed={0.4}
        opacity={0.8}
        scale={20}
        color="#fef08a"
      />
    </>
  );
}

export function FloatingHearts3D() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
