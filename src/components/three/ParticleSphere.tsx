"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "./particles.glsl";

type SceneProps = {
  morph: React.RefObject<number>; // 0 sphere → 1 ring → 2 wave → 3 cloud, written by the scroll story
  pointer: React.RefObject<{ x: number; y: number }>;
  colors: { fg: string; accent: string };
  count: number;
  animate: boolean; // false when the visitor prefers reduced motion
};

// Builds the four shapes every point can take. All are centred on the
// origin with a radius of about 1, so the same scale and position fit them.
function buildGeometry(count: number) {
  const sphere = new Float32Array(count * 3);
  const ring = new Float32Array(count * 3);
  const wave = new Float32Array(count * 3);
  const cloud = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const accents = new Float32Array(count);

  const golden = Math.PI * (3 - Math.sqrt(5));
  const side = Math.ceil(Math.sqrt(count)); // wave = a side × side grid
  const tilt = (y: number, z: number, a: number) => [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];

  for (let i = 0; i < count; i++) {
    // 1. Sphere, "Fibonacci sphere": each point on a spiral, so there are
    //    no clusters at the poles.
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    sphere.set([x, y, z], i * 3);

    // 2. Ring (a thin torus), tilted towards the camera so it reads as a ring.
    const around = (i / count) * Math.PI * 2;
    const tube = Math.random() * Math.PI * 2;
    const thickness = 0.12 + Math.random() * 0.1;
    const rx = (0.95 + thickness * Math.cos(tube)) * Math.cos(around);
    const rz = (0.95 + thickness * Math.cos(tube)) * Math.sin(around);
    const [ry, rz2] = tilt(thickness * Math.sin(tube), rz, 1.1);
    ring.set([rx, ry, rz2], i * 3);

    // 3. Wave: a grid of points, gently tilted; the shader animates it.
    const u = (i % side) / (side - 1);
    const v = Math.floor(i / side) / (side - 1);
    const wx = (u - 0.5) * 2.4;
    const wz = (v - 0.5) * 1.6;
    const [wy, wz2] = tilt(0.2 * Math.sin(wx * 2.5) * Math.cos(wz * 2), wz, 0.55);
    wave.set([wx, wy, wz2], i * 3);

    // 4. Cloud: the sphere's points pushed outwards in random directions.
    const dir = new THREE.Vector3(x, y, z)
      .add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5))
      .normalize()
      .multiplyScalar(1.3 + Math.random() * 1.5);
    cloud.set([dir.x, dir.y, dir.z], i * 3);

    randoms[i] = Math.random();
    accents[i] = Math.random() < 0.06 ? 1 : 0; // ~6% of the points in the accent blue
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(sphere, 3));
  geometry.setAttribute("aRing", new THREE.BufferAttribute(ring, 3));
  geometry.setAttribute("aWave", new THREE.BufferAttribute(wave, 3));
  geometry.setAttribute("aCloud", new THREE.BufferAttribute(cloud, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));
  return geometry;
}

function Particles({ morph, pointer, colors, count, animate }: SceneProps) {
  const points = useRef<THREE.Points>(null);
  const { viewport, gl } = useThree();

  const geometry = useMemo(() => buildGeometry(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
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
    material.uniforms.uMorph.value = morph.current ?? 0;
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
