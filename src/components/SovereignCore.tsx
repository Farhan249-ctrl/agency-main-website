import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Text, Float, Environment, Center, Stage, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';

function MonolithCore() {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const autoRotationRef = useRef({ y: 0, x: 0 });

  useFrame((state) => {
    if (groupRef.current && lightRef.current) {
      // Ultra-smooth rotation using clock.getElapsedTime()
      const time = state.clock.getElapsedTime();
      autoRotationRef.current.y = time * 0.2;
      autoRotationRef.current.x = time * 0.1;

      // Mouse tilt interaction (added to auto-rotation)
      const mouseTiltY = state.mouse.x * 0.2;
      const mouseTiltX = -state.mouse.y * 0.2;

      groupRef.current.rotation.y = autoRotationRef.current.y + mouseTiltY;
      groupRef.current.rotation.x = autoRotationRef.current.x + mouseTiltX;

      // Subtle floating sin wave on Y-axis
      groupRef.current.position.y = Math.sin(time) * 0.1;

      // Reactor pulse (3-second sine cycle, range 5→25)
      lightRef.current.intensity = 5 + 20 * (Math.sin(state.clock.elapsedTime * (2 * Math.PI / 3)) * 0.5 + 0.5);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
        {/* Obsidian monolith */}
        <RoundedBox args={[2.7, 2.7, 2.7]} radius={0.15} smoothness={10}>
          <meshPhysicalMaterial
            color="#020202"
            roughness={0.1}
            metalness={0.9}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            ior={1.45}
            reflectivity={1.0}
            thickness={2.0}
            envMapIntensity={1.5}
          />
        </RoundedBox>

        {/* Internal reactor */}
        <pointLight ref={lightRef} position={[0, 0, 0]} color="#00FF96" distance={8} decay={1.5} intensity={2} />

        {/* Face labels — mathematically locked, zero Z-fighting */}
        <Text position={[0, 0, 1.35]} fontWeight="bold" fontSize={0.22} maxWidth={2.4} letterSpacing={0.05} lineHeight={1} anchorX="center" anchorY="middle">
          AGENTIC RAG
          <meshBasicMaterial color="#00FF96" toneMapped={false} />
        </Text>

        <Text position={[0, 1.35, 0]} rotation={[-Math.PI / 2, 0, 0]} fontWeight="bold" fontSize={0.18} maxWidth={2.4} letterSpacing={0.05} lineHeight={1} anchorX="center" anchorY="middle">
          REVENUE RECOVERY
          <meshBasicMaterial color="#00FF96" toneMapped={false} />
        </Text>

        <Text position={[1.35, 0, 0]} rotation={[0, Math.PI / 2, 0]} fontWeight="bold" fontSize={0.22} maxWidth={2.4} letterSpacing={0.05} lineHeight={1} anchorX="center" anchorY="middle">
          MLOPS LAYER
          <meshBasicMaterial color="#00FF96" toneMapped={false} />
        </Text>
      </Float>
    </group>
  );
}

export default function SovereignCore() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <style>{`
        .sovereign-desktop {
          position: relative;
          width: 100%;
          height: 600px;
        }
        .sovereign-mobile {
          position: relative;
          width: 100%;
          height: 400px;
          margin-top: 2rem;
        }
        .sovereign-canvas {
          width: 100%;
          height: 100%;
          background: transparent;
        }
      `}</style>
      <div className={isMobile ? 'sovereign-mobile' : 'sovereign-desktop'}>
        <Canvas
          className="sovereign-canvas"
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1, 5], fov: 40 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true, stencil: false, depth: true }}
        >
          <Suspense fallback={null}>
            <Stage environment="city" intensity={0.6} castShadow={false}>
              <Center>
                <MonolithCore />
              </Center>
              <ContactShadows opacity={0.4} scale={10} blur={2} far={5} />
            </Stage>
          </Suspense>
          <EffectComposer enableNormalPass={false}>
            <Bloom intensity={2.0} luminanceThreshold={0.1} radius={0.6} />
            <Vignette eskil={false} offset={0.1} darkness={1.2} />
            <Noise opacity={0.02} />
          </EffectComposer>
        </Canvas>
      </div>
    </>
  );
}
