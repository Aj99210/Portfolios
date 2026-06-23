import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, Environment } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Trophy = () => {
  const trophy = useGLTF("./trophy.glb");
  const meshRef = useRef();

  // Gentle floating bob animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        -0.8 + Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Cool-toned hemisphere light matching portfolio palette */}
      <hemisphereLight
        intensity={1.2}
        groundColor="#1e2d4a"
        color="#E8E4F0"
      />
      {/* Main directional light — clean white with subtle warmth */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.8}
        color="#F0E6FF"
      />
      {/* Ambient fill */}
      <ambientLight intensity={0.5} color="#C8C0E0" />
      {/* Accent point light — portfolio's crimson */}
      <pointLight
        position={[2, 1, 3]}
        intensity={1.5}
        color="#D03D56"
        distance={8}
        decay={2}
      />
      {/* Back rim light — portfolio's blue */}
      <pointLight
        position={[-3, 2, -3]}
        intensity={1.2}
        color="#4B8CE1"
        distance={10}
        decay={2}
      />
      <primitive
        object={trophy.scene}
        scale={0.42}
        position-y={0.1}
        rotation-y={0}
      />
    </mesh>
  );
};

const TrophyCanvas = () => {
  return (
    <Canvas
      shadows
      frameloop="always"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 30,
        near: 0.1,
        far: 200,
        position: [-1.5, 1, 3.5],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={2.5}
          enableZoom={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 3.5}
        />
        <Trophy />
        <Environment preset="city" />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default TrophyCanvas;
