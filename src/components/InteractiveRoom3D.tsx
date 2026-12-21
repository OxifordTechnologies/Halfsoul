"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export type RoomMaterial = "wood" | "marble" | "travertine" | "fabric";
export type LightingMode = "warm" | "ambient";

const MATERIALS: Record<RoomMaterial, { name: string; color: string; roughness: number }> = {
  wood: { name: "Smoked Oak", color: "#734E39", roughness: 0.72 },
  marble: { name: "Calacatta Marble", color: "#D9D9D9", roughness: 0.28 },
  travertine: { name: "Honed Travertine", color: "#D9C2AD", roughness: 0.68 },
  fabric: { name: "Natural Boucle", color: "#BF9B7A", roughness: 0.92 },
};

function Hotspot({ position, label, onSelect }: { position: [number, number, number]; label: string; onSelect: (label: string) => void }) {
  return (
    <group position={position}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelect(label);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
        }}
      >
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color="#D9C2AD" />
      </mesh>
      <mesh scale={1.7}>
        <ringGeometry args={[0.055, 0.065, 20]} />
        <meshBasicMaterial color="#F6F3EE" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function CameraRig({
  compact,
  entranceAnimation,
}: {
  compact: boolean;
  entranceAnimation: boolean;
}) {
  const { camera, pointer } = useThree();
  const entranceStart = useRef<number | null>(null);

  // Camera interpolation belongs in the render loop, not React state.
  /* eslint-disable react-hooks/immutability */
  useFrame((state) => {
    const targetX = compact ? 0 : pointer.x * 0.32;
    const targetY = compact ? 1.7 : 1.55 + pointer.y * 0.12;
    let targetZ = compact ? 5.8 : 5.1;
    if (entranceAnimation) {
      if (entranceStart.current === null) {
        entranceStart.current = state.clock.elapsedTime;
      }
      const progress = THREE.MathUtils.clamp(
        (state.clock.elapsedTime - entranceStart.current) / 2.2,
        0,
        1
      );
      const eased = 1 - Math.pow(1 - progress, 3);
      targetZ = THREE.MathUtils.lerp(compact ? 9.2 : 8.6, targetZ, eased);
    }
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX + 4.1, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.035);
    camera.lookAt(0, 0.85, -0.25);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetZ + state.pointer.x * 0.08,
      0.035
    );
  });
  /* eslint-enable react-hooks/immutability */
  return null;
}

function ArchitecturalScene({
  material,
  lighting,
  onSelect,
  entranceAnimation,
}: {
  material: RoomMaterial;
  lighting: LightingMode;
  onSelect: (label: string) => void;
  entranceAnimation: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const materialData = MATERIALS[material];
  const floorColor = material === "wood" ? "#734E39" : material === "fabric" ? "#D9C2AD" : materialData.color;
  const wallColor = material === "marble" ? "#F0EEE8" : "#D9D9D9";

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.025, 0.03);
    }
  });

  const woodBoards = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);

  return (
    <>
      <ambientLight intensity={lighting === "warm" ? 0.55 : 0.78} color="#F6F3EE" />
      <directionalLight
        position={[-3.8, 6, 4]}
        intensity={lighting === "warm" ? 3.2 : 2.2}
        color={lighting === "warm" ? "#FFDDB8" : "#F6F3EE"}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[2.4, 2.7, 1]} intensity={lighting === "warm" ? 1.4 : 0.7} color="#FFDDB8" />

      <group ref={group}>
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[9, 7]} />
          <meshStandardMaterial color={floorColor} roughness={material === "marble" ? 0.25 : 0.78} />
        </mesh>
        {woodBoards.map((i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-3.7 + i * 0.92, 0.005, 0]} receiveShadow>
            <planeGeometry args={[0.018, 7]} />
            <meshBasicMaterial color="#3F3027" transparent opacity={0.24} />
          </mesh>
        ))}

        {/* Wall and architectural panels */}
        <mesh position={[0, 2.2, -3]} receiveShadow>
          <boxGeometry args={[9, 4.4, 0.16]} />
          <meshStandardMaterial color={wallColor} roughness={0.88} />
        </mesh>
        {[-3, -1.5, 1.5, 3].map((x) => (
          <RoundedBox key={x} args={[0.045, 2.7, 0.12]} radius={0.02} position={[x, 1.45, -2.88]} castShadow>
            <meshStandardMaterial color="#734E39" roughness={0.74} />
          </RoundedBox>
        ))}
        <RoundedBox args={[2.2, 1.05, 0.08]} radius={0.025} position={[-1.9, 2.35, -2.78]} castShadow>
          <meshStandardMaterial color="#F6F3EE" roughness={0.9} />
        </RoundedBox>

        {/* Window and curtains */}
        <mesh position={[4.35, 2.1, -0.4]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[3.8, 3.6]} />
          <meshStandardMaterial color="#C9D7DD" emissive="#FFF1D6" emissiveIntensity={0.16} roughness={0.3} />
        </mesh>
        {[-0.15, 0.15, 0.45].map((z) => (
          <mesh key={z} position={[4.15, 2.05, z - 2]} rotation={[0, -Math.PI / 2, 0]} castShadow>
            <planeGeometry args={[0.58, 3.8, 8, 1]} />
            <meshStandardMaterial color="#D9C2AD" side={THREE.DoubleSide} roughness={0.95} />
          </mesh>
        ))}

        {/* Sofa */}
        <group position={[0.2, 0.6, -1.15]} onClick={() => onSelect("Sculptural sofa · Natural bouclé")}>
          <RoundedBox args={[3.8, 0.55, 1.05]} radius={0.16} position={[0, -0.1, 0]} castShadow>
            <meshStandardMaterial color={MATERIALS.fabric.color} roughness={0.9} />
          </RoundedBox>
          <RoundedBox args={[3.8, 1.05, 0.18]} radius={0.12} position={[0, 0.48, -0.45]} castShadow>
            <meshStandardMaterial color={MATERIALS.fabric.color} roughness={0.92} />
          </RoundedBox>
          {[-1.18, -0.39, 0.39, 1.18].map((x) => (
            <RoundedBox key={x} args={[0.72, 0.46, 0.88]} radius={0.12} position={[x, 0.05, 0.08]} castShadow>
              <meshStandardMaterial color="#BF9B7A" roughness={0.92} />
            </RoundedBox>
          ))}
        </group>

        {/* Lounge chair */}
        <group position={[-2.25, 0.38, 0.55]} rotation={[0, 0.42, 0]} onClick={() => onSelect("Lounge chair · Walnut frame")}>
          <RoundedBox args={[1.05, 0.28, 1.05]} radius={0.12} position={[0, 0.1, 0]} castShadow>
            <meshStandardMaterial color="#734E39" roughness={0.72} />
          </RoundedBox>
          <RoundedBox args={[1.05, 0.9, 0.18]} radius={0.12} position={[0, 0.68, -0.42]} rotation={[-0.16, 0, 0]} castShadow>
            <meshStandardMaterial color="#D9C2AD" roughness={0.88} />
          </RoundedBox>
          {[-0.42, 0.42].map((x) => (
            <mesh key={x} position={[x, -0.25, 0]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.7, 12]} />
              <meshStandardMaterial color="#734E39" roughness={0.55} />
            </mesh>
          ))}
        </group>

        {/* Coffee table */}
        <group position={[0.55, 0.42, 0.55]} onClick={() => onSelect("Coffee table · Honed stone")}>
          <RoundedBox args={[2.0, 0.18, 1.05]} radius={0.09} position={[0, 0.42, 0]} castShadow>
            <meshStandardMaterial color={material === "marble" ? "#ECEAE4" : MATERIALS.travertine.color} roughness={0.52} />
          </RoundedBox>
          {[-0.72, 0.72].map((x) => (
            <mesh key={x} position={[x, 0.1, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.18, 0.6, 24]} />
              <meshStandardMaterial color="#734E39" roughness={0.72} />
            </mesh>
          ))}
        </group>

        {/* Floor lamp */}
        <group position={[2.65, 1.2, 0.55]} onClick={() => onSelect("Bronze floor lamp")}>
          <mesh position={[0, -0.62, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.34, 0.08, 32]} />
            <meshStandardMaterial color="#734E39" metalness={0.35} roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 1.75, 12]} />
            <meshStandardMaterial color="#734E39" metalness={0.45} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.08, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.26, 0.52, 32, 1, true]} />
            <meshStandardMaterial color="#D9C2AD" side={THREE.DoubleSide} roughness={0.82} />
          </mesh>
        </group>

        {/* Sculptural vessel */}
        <mesh position={[0.55, 0.78, 0.55]} castShadow>
          <capsuleGeometry args={[0.15, 0.42, 8, 20]} />
          <meshStandardMaterial color="#BF9B7A" roughness={0.58} />
        </mesh>

        {/* Plant */}
        <group position={[-3.25, 0.65, -1.7]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.28, 0.7, 24]} />
            <meshStandardMaterial color="#734E39" roughness={0.78} />
          </mesh>
          {[-0.32, 0, 0.32].map((x, i) => (
            <mesh key={x} position={[x, 0.38 + i * 0.08, 0]} rotation={[0.18, x, x]} castShadow>
              <sphereGeometry args={[0.32, 16, 12]} />
              <meshStandardMaterial color={i === 1 ? "#5F6B4D" : "#78805E"} roughness={0.82} />
            </mesh>
          ))}
        </group>

        <Hotspot position={[0.2, 1.75, -0.9]} label="Sofa" onSelect={onSelect} />
        <Hotspot position={[0.55, 1.15, 0.55]} label="Stone table" onSelect={onSelect} />
        <Hotspot position={[2.65, 2.25, 0.55]} label="Lighting" onSelect={onSelect} />
      </group>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.42} scale={8} blur={2.2} far={3.5} />
      <CameraRig
        compact={typeof window !== "undefined" && window.innerWidth < 768}
        entranceAnimation={entranceAnimation}
      />
    </>
  );
}

export default function InteractiveRoom3D({
  className = "h-[420px]",
  entranceAnimation = false,
  showControls = true,
}: {
  className?: string;
  entranceAnimation?: boolean;
  showControls?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [material, setMaterial] = useState<RoomMaterial>("travertine");
  const [lighting, setLighting] = useState<LightingMode>("warm");
  const [activeNote, setActiveNote] = useState(
    showControls
      ? "Drag to orbit • Select a material to reshape the room."
      : "Move your cursor to look around."
  );
  const [quality, setQuality] = useState<[number, number]>([1, 1.35]);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const cores = navigator.hardwareConcurrency || 4;
    const narrow = window.innerWidth < 768;
    if (narrow || (memory && memory <= 4) || cores <= 4) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuality([1, 1]);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateVisibility = () =>
      setRendering(document.visibilityState === "visible" && container.getBoundingClientRect().top < window.innerHeight);
    const observer = new IntersectionObserver(
      (entries) => setRendering(entries[0]?.isIntersecting === true && document.visibilityState === "visible"),
      { rootMargin: "100px" }
    );
    const onVisibility = () => updateVisibility();

    observer.observe(container);
    document.addEventListener("visibilitychange", onVisibility);
    updateVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const selectHotspot = (label: string) => setActiveNote(`${label} selected · ${MATERIALS[material].name}`);

  return (
    <div ref={containerRef} className={`relative w-full overflow-hidden rounded-none bg-[#262626] ${className}`}>
      <Suspense fallback={<div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.18em] text-[#D9C2AD]">Loading architectural scene...</div>}>
        <Canvas
          shadows
          dpr={quality}
          frameloop={rendering ? "always" : "never"}
          gl={{ antialias: quality[1] > 1, alpha: false, powerPreference: "high-performance" }}
          camera={{
            position: [4.1, 1.7, entranceAnimation ? 8.6 : 5.1],
            fov: 40,
          }}
        >
          <color attach="background" args={["#262626"]} />
          <ArchitecturalScene
            material={material}
            lighting={lighting}
            onSelect={selectHotspot}
            entranceAnimation={entranceAnimation}
          />
        </Canvas>
      </Suspense>

      {showControls && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="pointer-events-auto flex flex-wrap gap-1 rounded-full border border-white/10 bg-[#262626]/80 p-1 backdrop-blur-md">
            {(Object.keys(MATERIALS) as RoomMaterial[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setMaterial(key);
                  setActiveNote(`${MATERIALS[key].name} · Material palette`);
                }}
                className={`rounded-full px-3 py-2 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  material === key ? "bg-[#D9C2AD] text-[#262626]" : "text-[#F6F3EE] hover:text-[#D9C2AD]"
                }`}
              >
                {MATERIALS[key].name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setLighting((mode) => (mode === "warm" ? "ambient" : "warm"))}
            className="pointer-events-auto self-end rounded-full border border-white/15 bg-[#262626]/80 px-4 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D9C2AD] backdrop-blur-md"
          >
            {lighting} light
          </button>
        </div>
      )}
      {showControls && (
        <p className="pointer-events-none absolute right-5 top-5 max-w-[240px] text-right text-[10px] leading-relaxed tracking-[0.12em] uppercase text-[#F6F3EE]/70">
          {activeNote}
        </p>
      )}
    </div>
  );
}
