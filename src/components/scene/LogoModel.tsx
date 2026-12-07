import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { BRAND_ACCENT, CHROME_GRAPHITE } from './sceneSteps';

export interface LogoRigHandle {
  group: THREE.Group;
  materials: THREE.MeshPhysicalMaterial[];
  isWideLogo: boolean;
}

interface LogoModelProps {
  onRigReady?: (rig: LogoRigHandle) => void;
}

const TARGET_HEIGHT = 2.0;

function createStudioMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(CHROME_GRAPHITE),
    emissive: new THREE.Color(BRAND_ACCENT),
    emissiveIntensity: 0,
    metalness: 1,
    roughness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
}

/**
 * Loads /public/logo.svg via SVGLoader, extrudes every path into its own mesh
 * inside a shared group, centers the combined bounding box, flips Y, and scales to ~2 units tall.
 */
const SvgLogoMesh = forwardRef<LogoRigHandle, LogoModelProps>(({ onRigReady }, ref) => {
  const svgData = useLoader(SVGLoader, '/logo.svg');
  const outerGroupRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);

  const { parts, isWideLogo } = useMemo(() => {
    const rawParts: Array<{ geometry: THREE.ExtrudeGeometry; material: THREE.MeshPhysicalMaterial }> = [];

    svgData.paths.forEach((path) => {
      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: 32,
          bevelEnabled: true,
          bevelSize: 3.5,
          bevelThickness: 3.5,
          bevelSegments: 3,
          curveSegments: 16,
        });
        rawParts.push({
          geometry,
          material: createStudioMaterial(),
        });
      });
    });

    // Compute combined bounding box across all extruded parts
    const combinedBox = new THREE.Box3();
    rawParts.forEach(({ geometry }) => {
      geometry.computeBoundingBox();
      if (geometry.boundingBox) {
        combinedBox.union(geometry.boundingBox);
      }
    });

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    combinedBox.getCenter(center);
    combinedBox.getSize(size);

    const safeHeight = Math.max(size.y, 0.001);
    const uniformScale = TARGET_HEIGHT / safeHeight;
    const aspectRatio = size.x / safeHeight;

    // Center each geometry, flip SVG Y axis, and normalize to ~2 world units tall
    rawParts.forEach(({ geometry }) => {
      geometry.translate(-center.x, -center.y, -center.z);
      geometry.scale(uniformScale, -uniformScale, uniformScale);
      geometry.computeVertexNormals();
    });

    return {
      parts: rawParts,
      isWideLogo: aspectRatio > 1.6,
    };
  }, [svgData]);

  const materials = useMemo(() => parts.map((p) => p.material), [parts]);

  useEffect(() => {
    return () => {
      parts.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
    };
  }, [parts]);

  useImperativeHandle(
    ref,
    () => ({
      group: outerGroupRef.current!,
      materials,
      isWideLogo,
    }),
    [materials, isWideLogo]
  );

  useEffect(() => {
    if (!outerGroupRef.current) return;
    // Start hidden for Step 0 emergence
    outerGroupRef.current.scale.setScalar(0);
    outerGroupRef.current.rotation.set(0, -Math.PI / 2, 0);
    onRigReady?.({
      group: outerGroupRef.current,
      materials,
      isWideLogo,
    });
  }, [materials, isWideLogo, onRigReady]);

  // Subtle ambient hover/float on inner group so it never conflicts with GSAP outer transforms
  useFrame(({ clock }) => {
    if (!floatGroupRef.current) return;
    const t = clock.getElapsedTime();
    floatGroupRef.current.position.y = Math.sin(t * 1.15) * 0.045;
    floatGroupRef.current.rotation.z = Math.cos(t * 0.8) * 0.02;
  });

  return (
    <group ref={outerGroupRef}>
      <group ref={floatGroupRef}>
        {parts.map((part, idx) => (
          <mesh key={idx} geometry={part.geometry} material={part.material} />
        ))}
      </group>
    </group>
  );
});
SvgLogoMesh.displayName = 'SvgLogoMesh';

/**
 * Optional /public/logo.glb loader sharing the exact same animation rig and material controls.
 */
const GlbLogoMesh = forwardRef<LogoRigHandle, LogoModelProps>(({ onRigReady }, ref) => {
  const gltf = useGLTF('/logo.glb');
  const outerGroupRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);

  const { clonedScene, materials, isWideLogo } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const mats: THREE.MeshPhysicalMaterial[] = [];

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = createStudioMaterial();
        mesh.material = mat;
        mats.push(mat);
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const safeHeight = Math.max(size.y, 0.001);
    const uniformScale = TARGET_HEIGHT / safeHeight;
    clone.position.sub(center.multiplyScalar(uniformScale));
    clone.scale.setScalar(uniformScale);

    return {
      clonedScene: clone,
      materials: mats,
      isWideLogo: size.x / safeHeight > 1.6,
    };
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      materials.forEach((m) => m.dispose());
    };
  }, [materials]);

  useImperativeHandle(
    ref,
    () => ({
      group: outerGroupRef.current!,
      materials,
      isWideLogo,
    }),
    [materials, isWideLogo]
  );

  useEffect(() => {
    if (!outerGroupRef.current) return;
    outerGroupRef.current.scale.setScalar(0);
    outerGroupRef.current.rotation.set(0, -Math.PI / 2, 0);
    onRigReady?.({
      group: outerGroupRef.current,
      materials,
      isWideLogo,
    });
  }, [materials, isWideLogo, onRigReady]);

  useFrame(({ clock }) => {
    if (!floatGroupRef.current) return;
    const t = clock.getElapsedTime();
    floatGroupRef.current.position.y = Math.sin(t * 1.15) * 0.045;
    floatGroupRef.current.rotation.z = Math.cos(t * 0.8) * 0.02;
  });

  return (
    <group ref={outerGroupRef}>
      <group ref={floatGroupRef}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
});
GlbLogoMesh.displayName = 'GlbLogoMesh';

/**
 * Resolves /public/logo.glb if provided; otherwise falls back to /public/logo.svg.
 */
const LogoModel = forwardRef<LogoRigHandle, LogoModelProps>(({ onRigReady }, ref) => {
  const [sourceType, setSourceType] = useState<'checking' | 'svg' | 'glb'>('checking');

  useEffect(() => {
    let active = true;
    fetch('/logo.glb', { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get('content-type') || '';
        const isBinaryGlb = res.ok && !ct.includes('text/html');
        setSourceType(isBinaryGlb ? 'glb' : 'svg');
      })
      .catch(() => {
        if (active) setSourceType('svg');
      });

    return () => {
      active = false;
    };
  }, []);

  if (sourceType === 'checking') return null;
  if (sourceType === 'glb') return <GlbLogoMesh ref={ref} onRigReady={onRigReady} />;
  return <SvgLogoMesh ref={ref} onRigReady={onRigReady} />;
});

LogoModel.displayName = 'LogoModel';
export default LogoModel;
