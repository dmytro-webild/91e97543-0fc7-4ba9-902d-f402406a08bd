import { useMemo } from "react";
import * as THREE from "three";

interface MarinePumpModelProps {
  explode?: number; // 0 (assembled) to 1 (fully exploded)
  onHoverPart?: (partName: string | null) => void;
}

export default function MarinePumpModel({ explode = 0, onHoverPart }: MarinePumpModelProps) {
  // Materials
  const materials = useMemo(() => {
    // Blue-grey cast iron casing
    const casingMat = new THREE.MeshPhysicalMaterial({
      name: "casing",
      color: new THREE.Color("#3b4c5a"),
      metalness: 0.65,
      roughness: 0.35,
      clearcoat: 0.2,
      clearcoatRoughness: 0.1,
    });

    // Darker industrial navy motor
    const motorMat = new THREE.MeshPhysicalMaterial({
      name: "motor",
      color: new THREE.Color("#263545"),
      metalness: 0.6,
      roughness: 0.4,
      clearcoat: 0.3,
    });

    // Polished stainless steel shaft
    const shaftMat = new THREE.MeshStandardMaterial({
      name: "shaft",
      color: new THREE.Color("#e2e8f0"),
      metalness: 0.95,
      roughness: 0.1,
    });

    // Marine bronze impeller
    const impellerMat = new THREE.MeshStandardMaterial({
      name: "impeller",
      color: new THREE.Color("#c59b27"),
      metalness: 0.85,
      roughness: 0.25,
    });

    // Mechanical seal (polished carbon/ceramic/steel)
    const sealMat = new THREE.MeshStandardMaterial({
      name: "seal",
      color: new THREE.Color("#94a3b8"),
      metalness: 0.9,
      roughness: 0.2,
    });

    // Baseplate steel
    const baseMat = new THREE.MeshStandardMaterial({
      name: "base",
      color: new THREE.Color("#1e293b"),
      metalness: 0.7,
      roughness: 0.5,
    });

    // Chrome bolts & hardware
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#f1f5f9"),
      metalness: 0.95,
      roughness: 0.15,
    });

    return { casingMat, motorMat, shaftMat, impellerMat, sealMat, baseMat, chromeMat };
  }, []);

  // Geometries for Volute Casing
  const voluteGeom = useMemo(() => new THREE.TorusGeometry(0.85, 0.42, 24, 48, Math.PI * 1.7), []);
  const suctionPipeGeom = useMemo(() => new THREE.CylinderGeometry(0.45, 0.45, 0.6, 32), []);
  const flangeRingGeom = useMemo(() => new THREE.CylinderGeometry(0.65, 0.65, 0.12, 32), []);
  const boltGeom = useMemo(() => new THREE.CylinderGeometry(0.04, 0.04, 0.16, 12), []);

  // Geometries for Impeller
  const impellerHubGeom = useMemo(() => new THREE.CylinderGeometry(0.25, 0.4, 0.35, 32), []);
  const bladeGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.1, 0);
    shape.bezierCurveTo(0.3, 0.2, 0.6, 0.2, 0.75, 0.05);
    shape.bezierCurveTo(0.6, -0.1, 0.3, -0.1, 0.1, 0);
    const extrudeSettings = { depth: 0.22, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  // Geometries for Mechanical Seal
  const sealHousingGeom = useMemo(() => new THREE.CylinderGeometry(0.38, 0.38, 0.3, 32), []);
  const sealRingGeom = useMemo(() => new THREE.TorusGeometry(0.32, 0.05, 16, 32), []);
  const springGeom = useMemo(() => new THREE.CylinderGeometry(0.28, 0.28, 0.2, 24), []);

  // Geometries for Shaft & Motor
  const shaftGeom = useMemo(() => new THREE.CylinderGeometry(0.12, 0.12, 3.2, 32), []);
  const couplingGeom = useMemo(() => new THREE.CylinderGeometry(0.32, 0.32, 0.45, 32), []);
  const motorBodyGeom = useMemo(() => new THREE.CylinderGeometry(0.85, 0.85, 1.8, 36), []);
  const motorFinGeom = useMemo(() => new THREE.BoxGeometry(0.04, 1.6, 0.12), []);
  const motorBoxGeom = useMemo(() => new THREE.BoxGeometry(0.5, 0.35, 0.45), []);
  const fanCoverGeom = useMemo(() => new THREE.CylinderGeometry(0.86, 0.78, 0.4, 32), []);

  // Geometries for Baseplate
  const baseFrameGeom = useMemo(() => new THREE.BoxGeometry(4.8, 0.25, 1.8), []);
  const baseRailGeom = useMemo(() => new THREE.BoxGeometry(4.8, 0.2, 0.2), []);

  // Calculate explosion offsets along the X-axis (assembly axis)
  // Axis: X extends from Suction (-X) through Volute (0) to Motor (+X)
  const casingOffsetX = -0.3 * explode;
  const impellerOffsetX = -1.6 * explode;
  const sealOffsetX = -0.8 * explode;
  const shaftOffsetX = 0.1 * explode;
  const motorOffsetX = 1.3 * explode;

  return (
    <group position={[0, 0, 0]} rotation={[0.15, -0.4, 0]}>
      {/* 1. BASEPLATE (Anchored underneath) */}
      <group position={[0, -1.35, 0]}>
        <mesh geometry={baseFrameGeom} material={materials.baseMat} castShadow receiveShadow />
        {/* Baseplate side rails */}
        <mesh geometry={baseRailGeom} material={materials.baseMat} position={[0, 0.2, 0.75]} />
        <mesh geometry={baseRailGeom} material={materials.baseMat} position={[0, 0.2, -0.75]} />
        {/* Mounting feet bolt details */}
        {[-2.1, -0.7, 0.7, 2.1].flatMap((x) =>
          [-0.7, 0.7].map((z) => (
            <mesh key={`base-bolt-${x}-${z}`} geometry={boltGeom} material={materials.chromeMat} position={[x, 0.18, z]} />
          ))
        )}
      </group>

      {/* 2. VOLUTE CASING (Main blue-grey pump body) */}
      <group
        position={[casingOffsetX - 0.8, 0, 0]}
        onPointerOver={() => onHoverPart?.("Volute Casing")}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Main volute spiral body */}
        <mesh geometry={voluteGeom} material={materials.casingMat} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow />

        {/* Front Suction Port & Flange */}
        <group position={[-0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh geometry={suctionPipeGeom} material={materials.casingMat} castShadow />
          <mesh geometry={flangeRingGeom} material={materials.casingMat} position={[0, -0.3, 0]} castShadow />
          {/* Suction Flange Bolt Circle */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <mesh
                key={`suction-bolt-${i}`}
                geometry={boltGeom}
                material={materials.chromeMat}
                position={[Math.cos(rad) * 0.52, -0.34, Math.sin(rad) * 0.52]}
              />
            );
          })}
        </group>

        {/* Top Discharge Port & Flange */}
        <group position={[0, 0.85, 0]}>
          <mesh geometry={suctionPipeGeom} material={materials.casingMat} castShadow />
          <mesh geometry={flangeRingGeom} material={materials.casingMat} position={[0, 0.3, 0]} castShadow />
          {/* Discharge Flange Bolt Circle */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <mesh
                key={`discharge-bolt-${i}`}
                geometry={boltGeom}
                material={materials.chromeMat}
                position={[Math.cos(rad) * 0.52, 0.34, Math.sin(rad) * 0.52]}
              />
            );
          })}
        </group>

        {/* Casing Mounting Foot */}
        <mesh geometry={motorBoxGeom} material={materials.casingMat} position={[0, -0.9, 0]} scale={[0.8, 0.9, 1.2]} />
      </group>

      {/* 3. CENTRIFUGAL IMPELLER (Bronze multi-blade rotor) */}
      <group
        position={[impellerOffsetX - 0.7, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onPointerOver={() => onHoverPart?.("Centrifugal Impeller")}
        onPointerOut={() => onHoverPart?.(null)}
      >
        <mesh geometry={impellerHubGeom} material={materials.impellerMat} castShadow />
        {/* 6 Curved Impeller Vanes */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <group key={`vanes-${i}`} rotation={[0, rad, 0]}>
              <mesh geometry={bladeGeom} material={materials.impellerMat} position={[0.1, -0.11, 0]} castShadow />
            </group>
          );
        })}
      </group>

      {/* 4. MECHANICAL SHAFT SEAL (Seal housing & rings) */}
      <group
        position={[sealOffsetX - 0.1, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onPointerOver={() => onHoverPart?.("Mechanical Shaft Seal")}
        onPointerOut={() => onHoverPart?.(null)}
      >
        <mesh geometry={sealHousingGeom} material={materials.sealMat} castShadow />
        <mesh geometry={sealRingGeom} material={materials.chromeMat} position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh geometry={springGeom} material={materials.shaftMat} position={[0, -0.15, 0]} />
      </group>

      {/* 5. DRIVE SHAFT & COUPLING */}
      <group
        position={[shaftOffsetX + 0.4, 0, 0]}
        onPointerOver={() => onHoverPart?.("Drive Shaft")}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Stainless Steel Main Shaft */}
        <mesh geometry={shaftGeom} material={materials.shaftMat} rotation={[0, 0, Math.PI / 2]} castShadow />
        {/* Flexible Shaft Coupling Sleeve */}
        <mesh geometry={couplingGeom} material={materials.baseMat} position={[0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow />
        <mesh geometry={sealRingGeom} material={materials.chromeMat} position={[0.6, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      </group>

      {/* 6. RIBBED ELECTRIC MOTOR */}
      <group
        position={[motorOffsetX + 1.6, 0, 0]}
        onPointerOver={() => onHoverPart?.("Electric Motor")}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Cylindrical Stator Frame */}
        <mesh geometry={motorBodyGeom} material={materials.motorMat} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow />

        {/* 16 Cooling Fins / Ribs around stator */}
        {Array.from({ length: 16 }).map((_, i) => {
          const rad = (i * Math.PI * 2) / 16;
          return (
            <group key={`fin-${i}`} rotation={[rad, 0, 0]}>
              <mesh geometry={motorFinGeom} material={materials.motorMat} position={[0, 0.88, 0]} />
            </group>
          );
        })}

        {/* Top-Mounted Electrical Terminal Box */}
        <mesh geometry={motorBoxGeom} material={materials.motorMat} position={[0, 1.05, 0]} castShadow />
        <mesh geometry={flangeRingGeom} material={materials.chromeMat} position={[0.15, 1.25, 0]} scale={[0.15, 0.15, 0.15]} />

        {/* Rear Fan Cowl & Cover */}
        <mesh geometry={fanCoverGeom} material={materials.baseMat} position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow />

        {/* Motor Mounting Feet */}
        <mesh geometry={motorBoxGeom} material={materials.motorMat} position={[0.2, -0.9, 0.55]} scale={[1.2, 0.35, 0.4]} />
        <mesh geometry={motorBoxGeom} material={materials.motorMat} position={[0.2, -0.9, -0.55]} scale={[1.2, 0.35, 0.4]} />
      </group>
    </group>
  );
}
