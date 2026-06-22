"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * WebGL ambient background.
 *
 * A fullscreen shader plane that renders a slow-moving, low-opacity
 * gradient mesh in House of Hiranandani brand colors (maroon + gold).
 * The mesh breathes and drifts, giving the page a living, premium
 * depth without distracting from the data.
 *
 * Sits behind all content (z -10, pointer-events none). In dark mode
 * the colors shift to deeper variants for cohesion.
 */

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;   // maroon
  uniform vec3 uColorB;   // gold
  uniform vec3 uColorC;   // deep base
  uniform float uOpacity;

  // Simplex-ish noise (cheap 2D hash noise)
  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash22(i + vec2(0.0,0.0)), f - vec2(0.0,0.0)),
          dot(hash22(i + vec2(1.0,0.0)), f - vec2(1.0,0.0)), u.x),
      mix(dot(hash22(i + vec2(0.0,1.0)), f - vec2(0.0,1.0)),
          dot(hash22(i + vec2(1.0,1.0)), f - vec2(1.0,1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Slow drift
    vec2 q = uv * 2.0 - 1.0;
    q.x *= 1.6; // stretch horizontally for wide screens
    float t = uTime * 0.04;

    // Domain-warped FBM for organic mesh
    vec2 offset = vec2(fbm(q + t), fbm(q - t * 0.8));
    float n = fbm(q + offset * 1.3 + t * 0.5);
    n = smoothstep(-0.3, 0.6, n);

    // Three-color gradient driven by noise
    vec3 col = mix(uColorC, uColorA, n);
    col = mix(col, uColorB, smoothstep(0.5, 0.95, n) * 0.7);

    // Vignette to keep edges calm
    float vig = 1.0 - length(uv - 0.5) * 0.7;
    col *= clamp(vig, 0.55, 1.0);

    gl_FragColor = vec4(col, uOpacity);
  }
`;

function ShaderPlane({ dark }: { dark: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: {
        value: new THREE.Color(dark ? "#8a2050" : "#c8508a"),
      },
      uColorB: {
        value: new THREE.Color(dark ? "#4a3018" : "#e0a858"),
      },
      uColorC: {
        value: new THREE.Color(dark ? "#0a0608" : "#f0e4d6"),
      },
      uOpacity: { value: dark ? 0.85 : 0.7 },
    }),
    [dark]
  );

  useFrame((state) => {
    if (matRef.current) {
      (matRef.current.uniforms.uTime as { value: number }).value =
        state.clock.elapsedTime;
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

interface AmbientBackgroundProps {
  dark?: boolean;
}

export function AmbientBackground({ dark = false }: AmbientBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    >
      <Canvas
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "low-power",
        }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1] }}
        style={{ width: "100%", height: "100%" }}
      >
        <ShaderPlane dark={dark} />
      </Canvas>
    </div>
  );
}
