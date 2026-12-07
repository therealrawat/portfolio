import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import LogoModel, { type LogoRigHandle } from './LogoModel';
import { BRAND_ACCENT, CHROME_SILVER } from './sceneSteps';

interface SceneCanvasProps {
  isMobile: boolean;
  onRigReady: (rig: LogoRigHandle) => void;
}

/**
 * Fixed transparent WebGL stage holding the single 3D logo object.
 * Uses a monochrome studio <Environment> with bright white and soft ivory/silver
 * <Lightformer>s so metallic surfaces maintain strict black-and-white harmony.
 */
export default function SceneCanvas({ isMobile, onRigReady }: SceneCanvasProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        alpha: true,
        antialias: true,
        stencil: false,
        powerPreference: 'high-performance',
      }}
      camera={{ position: [0, 0, 5.6], fov: 40, near: 0.1, far: 100 }}
      className="pointer-events-none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
      }}
    >
      <ambientLight intensity={0.35} color="#ffffff" />
      <directionalLight position={[4, 5, 6]} intensity={1.25} color="#ffffff" />
      <directionalLight position={[-4, -2, 3]} intensity={0.65} color={CHROME_SILVER} />

      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#09090b']} />
        {/* Neutral monochrome studio floor bounce */}
        <Lightformer
          form="rect"
          intensity={0.65}
          color="#27272a"
          scale={[14, 14, 1]}
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
        {/* Crisp white key light streak */}
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#ffffff"
          scale={[7, 1.4, 1]}
          position={[-3.5, 3.2, 3.4]}
          target={[0, 0, 0]}
        />
        {/* Monochrome warm-white rim light streak */}
        <Lightformer
          form="rect"
          intensity={3.2}
          color={BRAND_ACCENT}
          scale={[6, 1.2, 1]}
          position={[3.8, -1.1, 2.8]}
          target={[0, 0, 0]}
        />
      </Environment>

      <Suspense fallback={null}>
        <LogoModel onRigReady={onRigReady} />
      </Suspense>
    </Canvas>
  );
}
