'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/MoodProvider';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = p * 2.04 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  // Smooth concentric swirling plasma streaks
  float diskStreaks(float r, float angle, float speed) {
    float swirl = angle + (1.8 / (r + 0.35)) - uTime * speed;
    float rings = sin(r * 42.0 + fbm(vec2(r * 6.0, swirl * 2.0)) * 4.5);
    float fine = fbm(vec2(r * 18.0 - uTime * 0.12, swirl * 3.5));
    float broad = fbm(vec2(r * 7.5 + uTime * 0.05, swirl * 1.5));
    return clamp((0.45 + 0.35 * rings) * 0.55 + fine * 0.45 + broad * 0.35, 0.0, 1.0);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
    uv += uPointer * 0.035;

    // Slight cinematic tilt matching Gargantua accretion plane
    float tilt = -0.14;
    mat2 rot = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt));
    vec2 p = rot * uv;

    float r = length(p);
    float horizon = 0.235;

    // 1. Gravitational lensing warped upper & lower halo rings
    float lensDist = abs(r - horizon * 1.38);
    // Modulate upper/lower lensed arcs so they wrap smoothly around the shadow
    float haloProfile = exp(-pow((r - 0.335) / 0.095, 2.0));
    float lowerHalo = exp(-pow((r - 0.315) / 0.075, 2.0)) * smoothstep(0.08, -0.22, p.y);
    float upperHalo = haloProfile * smoothstep(-0.08, 0.24, p.y);

    float haloAngle = atan(p.y, p.x);
    float haloNoise = diskStreaks(r * 1.35, haloAngle, 0.52);

    // 2. Equatorial relativistic accretion disk slicing across the front
    vec2 diskCoord = vec2(p.x, p.y * 5.2);
    float diskR = length(diskCoord);
    float diskAngle = atan(diskCoord.y, diskCoord.x);

    float diskMask = smoothstep(horizon * 0.92, horizon * 1.25, diskR) *
                     exp(-pow(max(diskR - 0.36, 0.0) / 0.42, 1.65));
    // Soft vertical thickness taper
    float diskThickness = exp(-pow(p.y / (0.042 + 0.018 * diskR), 2.0));
    // Hide the rear half behind the event horizon shadow (keep front slice bright)
    float frontOcclusion = (p.y > 0.0 && r < horizon * 1.02) ? 0.0 : 1.0;

    float diskFlow = diskStreaks(diskR, diskAngle, 0.68);
    float diskIntensity = diskMask * diskThickness * frontOcclusion * (0.45 + 0.85 * diskFlow);

    // 3. Thin razor-sharp photon ring right at the event horizon edge
    float photonRing = exp(-pow((r - horizon * 1.055) / 0.008, 2.0)) * 1.35;
    float innerShadow = smoothstep(horizon * 0.985, horizon * 1.045, r);

    // 4. Relativistic Doppler beaming (approaching left side brighter white-gold)
    float doppler = 1.0 + 0.35 * clamp(-p.x * 1.8, -1.0, 1.0);

    // Combine total luminous energy
    float haloEnergy = (upperHalo * 0.92 + lowerHalo * 0.72) * (0.42 + 0.78 * haloNoise) * innerShadow;
    float totalEnergy = (diskIntensity * 1.25 + haloEnergy + photonRing * 0.65) * doppler;

    // Strictly Black, White & Golden palette
    vec3 deepGold = vec3(0.45, 0.24, 0.03);
    vec3 richGold = vec3(0.83, 0.68, 0.22);   // #D4AF37
    vec3 brightGold = vec3(0.98, 0.82, 0.32); // #FAD152
    vec3 pureWhite = vec3(1.0, 0.99, 0.95);

    vec3 col = mix(vec3(0.0), deepGold, smoothstep(0.0, 0.32, totalEnergy));
    col = mix(col, richGold, smoothstep(0.22, 0.68, totalEnergy));
    col = mix(col, brightGold, smoothstep(0.55, 1.05, totalEnergy));
    col = mix(col, pureWhite, smoothstep(0.95, 1.55, totalEnergy));

    // Add sharp white-gold photon ring highlight
    col += mix(richGold, pureWhite, 0.75) * photonRing * 0.6;

    // Subtle distant stars outside the gravity well
    vec2 starGrid = floor(uv * 110.0);
    float starRnd = hash(starGrid);
    if (starRnd > 0.994 && r > horizon * 1.45) {
      vec2 starCell = fract(uv * 110.0) - 0.5;
      float starDist = length(starCell);
      float twinkle = 0.6 + 0.4 * sin(uTime * 1.8 + starRnd * 50.0);
      float starGlow = smoothstep(0.22, 0.0, starDist) * twinkle * 0.55;
      col += vec3(1.0, 0.95, 0.82) * starGlow;
    }

    // Keep event horizon core pure black
    col *= smoothstep(horizon * 0.94, horizon * 1.02, r) + (1.0 - smoothstep(horizon * 0.94, horizon * 1.02, r)) * clamp(diskIntensity * 1.4, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function BlackHoleBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    if (!renderer.getContext()) return;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth * dpr, container.clientHeight * dpr),
      },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const targetPointer = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      targetPointer.set(
        (e.clientX / window.innerWidth - 0.5) * 2.0,
        -(e.clientY / window.innerHeight - 0.5) * 2.0
      );
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (document.hidden) return;

      if (!prefersReducedMotion) {
        uniforms.uTime.value += dt;
      }

      uniforms.uPointer.value.lerp(targetPointer, 0.05);
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[1] overflow-hidden transition-opacity duration-500 ${
        theme === 'light' ? 'opacity-20' : 'opacity-90'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0.82) 100%)',
        }}
      />
    </div>
  );
}
