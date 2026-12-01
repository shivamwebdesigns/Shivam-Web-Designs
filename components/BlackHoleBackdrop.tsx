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

/**
 * True 3D Relativistic Raymarched Black Hole (Black, White & Golden)
 * Marches 3D camera rays with inverse-square geodesic bending around the event horizon,
 * naturally producing the 3D equatorial accretion disk, upper & lower lensed halos,
 * and sharp photon ring.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uScroll;

  float hash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = m * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  vec3 blackbodyGold(float energy) {
    vec3 deepAmber = vec3(0.32, 0.14, 0.01);
    vec3 gold = vec3(0.83, 0.68, 0.22);       // #D4AF37
    vec3 brightGold = vec3(0.99, 0.85, 0.38); // #FDD961
    vec3 pureWhite = vec3(1.0, 0.99, 0.96);

    vec3 c = mix(vec3(0.0), deepAmber, smoothstep(0.0, 0.25, energy));
    c = mix(c, gold, smoothstep(0.18, 0.62, energy));
    c = mix(c, brightGold, smoothstep(0.52, 1.05, energy));
    c = mix(c, pureWhite, smoothstep(0.95, 1.75, energy));
    return c;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

    // 3D Camera setup with scroll-driven 3D zoom, elevation, orbit & pointer tilt
    float camElev = 0.18 + uPointer.y * 0.09 + uScroll * 0.24;
    float camYaw = uPointer.x * 0.16 + sin(uTime * 0.08) * 0.06 + uScroll * 0.65;
    float camDist = mix(6.5, 4.6, sin(uScroll * 3.14159));

    vec3 ro = vec3(
      camDist * sin(camYaw) * cos(camElev),
      camDist * sin(camElev),
      camDist * cos(camYaw) * cos(camElev)
    );

    vec3 target = vec3(0.0, 0.0, 0.0);
    vec3 forward = normalize(target - ro);
    vec3 worldUp = normalize(vec3(0.14, 0.99, 0.0)); // slight cinematic roll
    vec3 right = normalize(cross(forward, worldUp));
    vec3 up = cross(right, forward);

    vec3 rd = normalize(forward * 1.65 + right * uv.x + up * uv.y);

    // Geodesic raymarching parameters
    vec3 pos = ro;
    vec3 vel = rd;
    float rs = 0.88;          // Schwarzschild radius (event horizon)
    float diskInner = 1.28;
    float diskOuter = 4.65;

    vec3 accumGlow = vec3(0.0);
    float minR = 100.0;
    bool hitHorizon = false;

    for (int i = 0; i < 84; i++) {
      float r = length(pos);
      minR = min(minR, r);

      if (r < rs) {
        hitHorizon = true;
        break;
      }
      if (r > 13.0) {
        break;
      }

      // Adaptive step size: fine near horizon, faster far away
      float stepSize = clamp(r * 0.11, 0.045, 0.35);

      // Relativistic gravitational deflection toward origin
      float r2 = dot(pos, pos);
      vec3 gravity = -1.65 * pos / (r2 * r + 0.001);
      vel = normalize(vel + gravity * stepSize);

      vec3 nextPos = pos + vel * stepSize;

      // Check crossing of the 3D equatorial accretion disk plane (y = 0)
      if ((pos.y > 0.0 && nextPos.y <= 0.0) || (pos.y < 0.0 && nextPos.y >= 0.0)) {
        float tHit = abs(pos.y) / (abs(pos.y - nextPos.y) + 1e-5);
        vec3 hitP = mix(pos, nextPos, tHit);
        float dr = length(hitP.xz);

        if (dr >= diskInner && dr <= diskOuter) {
          float angle = atan(hitP.z, hitP.x);
          // Keplerian differential rotation: inner rings orbit faster
          float angularSpeed = 1.15 / pow(dr, 0.85);
          float swirlAngle = angle + uTime * angularSpeed;

          // Concentric relativistic plasma rings + turbulent filaments
          float ringWave = 0.5 + 0.5 * sin(dr * 19.0 + fbm(vec2(dr * 2.5, swirlAngle * 2.0)) * 3.8);
          float filaments = fbm(vec2(dr * 4.8 - uTime * 0.15, swirlAngle * 3.0));
          float fineStreaks = fbm(vec2(dr * 11.0, swirlAngle * 6.0));

          float radialFade = smoothstep(diskInner, diskInner + 0.28, dr) *
                             smoothstep(diskOuter, diskOuter - 1.35, dr);

          // Relativistic Doppler beaming based on tangential velocity vs ray direction
          vec3 tangent = normalize(vec3(-hitP.z, 0.0, hitP.x));
          float doppler = 1.0 + 0.48 * dot(tangent, -rd);

          float density = radialFade * (0.35 + 0.65 * ringWave) * (0.45 + 0.85 * filaments + 0.35 * fineStreaks);
          float energy = density * doppler * 1.45;

          accumGlow += blackbodyGold(energy) * 0.92;
        }
      }

      // Soft volumetric corona glow around photon sphere
      float corona = exp(-pow((r - rs * 1.32) / 0.28, 2.0)) * 0.018;
      accumGlow += vec3(0.92, 0.78, 0.36) * corona;

      pos = nextPos;
    }

    // Razor-sharp photon ring right outside the shadow edge
    float photonRing = exp(-pow((minR - rs * 1.24) / 0.045, 2.0)) * (hitHorizon ? 0.3 : 1.15);
    accumGlow += vec3(1.0, 0.94, 0.78) * photonRing * 0.55;

    // Subtle deep-space background stars for rays that escape the black hole
    if (!hitHorizon) {
      vec2 starUv = vec2(atan(vel.z, vel.x), asin(clamp(vel.y, -1.0, 1.0))) * 48.0;
      vec2 grid = floor(starUv);
      float rnd = hash(grid);
      if (rnd > 0.992) {
        vec2 cell = fract(starUv) - 0.5;
        float d = length(cell);
        float twinkle = 0.65 + 0.35 * sin(uTime * 1.6 + rnd * 40.0);
        accumGlow += vec3(1.0, 0.96, 0.86) * smoothstep(0.24, 0.0, d) * twinkle * 0.55;
      }
    }

    // Filmic tone mapping for rich highlights without clipping
    vec3 col = accumGlow / (1.0 + accumGlow * 0.65);
    col = pow(max(col, 0.0), vec3(0.92));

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

    // Balanced DPR so 84-step raymarching stays 60fps and sharp on Retina & mobile
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5);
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
      uScroll: { value: 0 },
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
    let targetScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      targetPointer.set(
        (e.clientX / window.innerWidth - 0.5) * 2.0,
        -(e.clientY / window.innerHeight - 0.5) * 2.0
      );
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onScroll = () => {
      const maxH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(Math.max(window.scrollY / maxH, 0), 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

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
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.06;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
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
        theme === 'light' ? 'hidden' : 'opacity-90'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.42) 72%, rgba(0,0,0,0.82) 100%)',
        }}
      />
    </div>
  );
}
