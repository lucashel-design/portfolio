"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "./particles.glsl";

type SceneProps = {
  progress: React.RefObject<number>; // scroll progress, written by GSAP
  pointer: React.RefObject<{ x: number; y: number }>;
  colors: { fg: string; accent: string };
  count: number;
  animate: boolean; // false when the visitor prefers reduced motion
};

// Points spread evenly over a sphere with the "Fibonacci sphere" method:
// each point sits on a spiral, so there are no clusters at the poles.
function buildGeometry(count: number) {
  const positions = new Float32Array(count * 3);
  const directions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const accents = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    positions.set([x, y, z], i * 3);

    // Fly outwards, with some randomness so the cloud does not look like a burst.
    const dir = new THREE.Vector3(x, y, z)
      .add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5))
      .normalize();
    directions.set([dir.x, dir.y, dir.z], i * 3);

    randoms[i] = Math.random();
    accents[i] = Math.random() < 0.06 ? 1 : 0; // ~6% of the points in the accent blue
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aDirection", new THREE.BufferAttribute(directions, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));
  return geometry;
}

function Particles({ progress, pointer, colors, count, animate }: SceneProps) {
  const points = useRef<THREE.Points>(null);
  const { viewport, gl } = useThree();

  const geometry = useMemo(() => buildGeometry(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: gl.getPixelRatio() },
      uSize: { value: 18 },
      uColor: { value: new THREE.Color(colors.fg) },
      uAccent: { value: new THREE.Color(colors.accent) },
    }),
    [gl, colors],
  );

  // Free GPU memory when the component unmounts.
  useEffect(() => () => geometry.dispose(), [geometry]);

  // Runs every frame (~60 times per second) while the canvas is active.
  useFrame((_, delta) => {
    const p = points.current;
    if (!p) return;
    const material = p.material as THREE.ShaderMaterial;
    material.uniforms.uProgress.value = progress.current ?? 0;
    if (!animate) return;

    material.uniforms.uTime.value += delta;
    p.rotation.y += delta * 0.08;
    // Tilt towards the pointer, smoothed so it never jumps.
    const target = pointer.current ?? { x: 0, y: 0 };
    p.rotation.x += (target.y * 0.25 - p.rotation.x) * 0.05;
    p.rotation.z += (target.x * 0.1 - p.rotation.z) * 0.05;
  });

  // Wide screens: sphere on the right, next to the headline.
  // Narrow screens: centred and higher, behind the label.
  const wide = viewport.aspect > 1;
  const scale = wide ? Math.min(viewport.height * 0.3, 1.8) : viewport.width * 0.4;

  return (
    <points
      ref={points}
      geometry={geometry}
      position={wide ? [viewport.width * 0.25, viewport.height * 0.1, 0] : [0, viewport.height * 0.18, 0]}
      scale={scale}
    >
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type ParticleSphereProps = Omit<SceneProps, "count"> & { visible: boolean };

// The canvas itself. It renders frames only while it is on screen.
export default function ParticleSphere({ visible, animate, ...scene }: ParticleSphereProps) {
  const [count] = useState(() => (window.innerWidth < 768 ? 2500 : 6000));

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]} // cap the resolution: sharp enough, much cheaper on retina screens
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={visible ? (animate ? "always" : "demand") : "never"}
    >
      <Particles count={count} animate={animate} {...scene} />
    </Canvas>
  );
}
