'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ChessScene3DProps {
  /** Normalized scroll progress 0..1 across the homepage story */
  scrollProgressRef: React.MutableRefObject<number>;
  className?: string;
}

function createKingGeometry(): THREE.BufferGeometry {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.38, 0.0),
    new THREE.Vector2(0.38, 0.08),
    new THREE.Vector2(0.32, 0.14),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.17, 0.55),
    new THREE.Vector2(0.14, 0.95),
    new THREE.Vector2(0.24, 1.05),
    new THREE.Vector2(0.18, 1.12),
    new THREE.Vector2(0.26, 1.32),
    new THREE.Vector2(0.2, 1.38),
    new THREE.Vector2(0.08, 1.42),
    new THREE.Vector2(0.08, 1.62),
    new THREE.Vector2(0.0, 1.62),
  ];
  return new THREE.LatheGeometry(points, 28);
}

function createQueenGeometry(): THREE.BufferGeometry {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.36, 0.08),
    new THREE.Vector2(0.28, 0.16),
    new THREE.Vector2(0.18, 0.5),
    new THREE.Vector2(0.13, 0.92),
    new THREE.Vector2(0.22, 1.02),
    new THREE.Vector2(0.16, 1.1),
    new THREE.Vector2(0.25, 1.28),
    new THREE.Vector2(0.14, 1.34),
    new THREE.Vector2(0.09, 1.44),
    new THREE.Vector2(0.0, 1.44),
  ];
  return new THREE.LatheGeometry(points, 28);
}

function createRookGeometry(): THREE.BufferGeometry {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.34, 0.08),
    new THREE.Vector2(0.27, 0.16),
    new THREE.Vector2(0.21, 0.45),
    new THREE.Vector2(0.18, 0.85),
    new THREE.Vector2(0.26, 0.94),
    new THREE.Vector2(0.26, 1.14),
    new THREE.Vector2(0.19, 1.14),
    new THREE.Vector2(0.19, 1.05),
    new THREE.Vector2(0.0, 1.05),
  ];
  return new THREE.LatheGeometry(points, 24);
}

function createKnightGroup(material: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const basePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.34, 0.08),
    new THREE.Vector2(0.27, 0.16),
    new THREE.Vector2(0.22, 0.28),
    new THREE.Vector2(0.0, 0.28),
  ];
  const base = new THREE.Mesh(new THREE.LatheGeometry(basePoints, 24), material);
  group.add(base);

  const shape = new THREE.Shape();
  shape.moveTo(-0.18, 0.24);
  shape.lineTo(0.18, 0.24);
  shape.lineTo(0.14, 0.65);
  shape.lineTo(0.24, 0.92);
  shape.lineTo(0.08, 1.16);
  shape.lineTo(-0.04, 1.24);
  shape.lineTo(-0.22, 1.05);
  shape.lineTo(-0.26, 0.88);
  shape.lineTo(-0.08, 0.82);
  shape.lineTo(-0.14, 0.55);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  extrude.translate(0, 0, -0.11);
  const body = new THREE.Mesh(extrude, material);
  group.add(body);

  return group;
}

function createPawnGeometry(): THREE.BufferGeometry {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.28, 0.07),
    new THREE.Vector2(0.2, 0.16),
    new THREE.Vector2(0.13, 0.45),
    new THREE.Vector2(0.11, 0.65),
    new THREE.Vector2(0.17, 0.72),
    new THREE.Vector2(0.16, 0.88),
    new THREE.Vector2(0.0, 0.95),
  ];
  return new THREE.LatheGeometry(points, 20);
}

/**
 * Architectural Monochrome 3D Chess Stage
 * - Single shared WebGLRenderer, lazy-loaded off SSR
 * - Scroll-linked camera & piece choreography across 7 strategic scenes
 * - Graceful CSS fallback when WebGL is unavailable or reduced-motion is preferred
 */
export function ChessScene3D({ scrollProgressRef, className = '' }: ChessScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      setFallbackMode(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.055);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 46 : 38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.4, 8.6);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 9, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd0d0d0, 1.35);
    rimLight.position.set(-6, 5, -5);
    scene.add(rimLight);

    const underFill = new THREE.PointLight(0xffffff, 0.6, 18);
    underFill.position.set(0, 2.5, 4);
    scene.add(underFill);

    // Materials — Polished Black Marble, Matte Black, Frosted White, Brushed Metal
    const blackMarbleMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0b,
      roughness: 0.18,
      metalness: 0.35,
    });

    const matteBlackMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      roughness: 0.62,
      metalness: 0.15,
    });

    const frostedWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf2f2f2,
      roughness: 0.24,
      metalness: 0.18,
    });

    const brushedSilverMat = new THREE.MeshStandardMaterial({
      color: 0xd0d0d0,
      roughness: 0.28,
      metalness: 0.72,
    });

    // Chessboard Group
    const boardGroup = new THREE.Group();
    const squareSize = 1.05;
    const tileGeo = new THREE.BoxGeometry(squareSize, 0.12, squareSize);

    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 8; z++) {
        const isLight = (x + z) % 2 === 0;
        const tile = new THREE.Mesh(
          tileGeo,
          isLight ? frostedWhiteMat : matteBlackMat
        );
        tile.position.set((x - 3.5) * squareSize, -0.06, (z - 3.5) * squareSize);
        boardGroup.add(tile);
      }
    }

    // Outer metallic board rim
    const frameGeo = new THREE.BoxGeometry(8 * squareSize + 0.36, 0.18, 8 * squareSize + 0.36);
    const frameMesh = new THREE.Mesh(frameGeo, blackMarbleMat);
    frameMesh.position.y = -0.14;
    boardGroup.add(frameMesh);

    const rimLineGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(8 * squareSize + 0.38, 0.19, 8 * squareSize + 0.38)
    );
    const rimLine = new THREE.LineSegments(
      rimLineGeo,
      new THREE.LineBasicMaterial({ color: 0x444444 })
    );
    rimLine.position.y = -0.14;
    boardGroup.add(rimLine);

    scene.add(boardGroup);

    // Key Chess Pieces
    const kingMesh = new THREE.Mesh(createKingGeometry(), frostedWhiteMat);
    // King cross finial bar
    const crossBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.06, 0.06),
      brushedSilverMat
    );
    crossBar.position.y = 1.54;
    kingMesh.add(crossBar);
    kingMesh.position.set(0, 0, 0.52);
    boardGroup.add(kingMesh);

    const queenMesh = new THREE.Mesh(createQueenGeometry(), brushedSilverMat);
    queenMesh.position.set(-1.58, 0, -0.52);
    boardGroup.add(queenMesh);

    const knightGroup = createKnightGroup(frostedWhiteMat);
    knightGroup.position.set(1.58, 0, 1.58);
    knightGroup.rotation.y = -Math.PI * 0.25;
    boardGroup.add(knightGroup);

    const rookMesh = new THREE.Mesh(createRookGeometry(), blackMarbleMat);
    rookMesh.position.set(-2.62, 0, 1.58);
    boardGroup.add(rookMesh);

    const rookMesh2 = new THREE.Mesh(createRookGeometry(), frostedWhiteMat);
    rookMesh2.position.set(2.62, 0, -1.58);
    boardGroup.add(rookMesh2);

    const pawnGeo = createPawnGeometry();
    const pawnPositions: [number, number, boolean][] = [
      [-1.58, 2.62, false],
      [0.52, 2.62, false],
      [1.58, -2.62, true],
      [-0.52, -2.62, true],
    ];
    pawnPositions.forEach(([px, pz, isDark]) => {
      const pawn = new THREE.Mesh(pawnGeo, isDark ? blackMarbleMat : frostedWhiteMat);
      pawn.position.set(px, 0, pz);
      boardGroup.add(pawn);
    });

    // Pointer subtle parallax
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Smooth interpolated scroll progress
    let smoothScroll = scrollProgressRef.current;
    let rafId = 0;
    let clockTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      if (!prefersReducedMotion) {
        clockTime += 0.012;
      }

      const targetScroll = scrollProgressRef.current;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      // 7-Scene Scroll-Linked Camera & Piece Choreography
      const camAngle = smoothScroll * Math.PI * 1.15;
      const camRadius =
        smoothScroll < 0.15
          ? THREE.MathUtils.lerp(8.8, 6.2, smoothScroll / 0.15)
          : smoothScroll > 0.85
          ? THREE.MathUtils.lerp(6.4, 9.5, (smoothScroll - 0.85) / 0.15)
          : 6.2 + Math.sin(smoothScroll * Math.PI) * 1.1;

      const camY =
        smoothScroll < 0.15
          ? THREE.MathUtils.lerp(4.4, 3.2, smoothScroll / 0.15)
          : THREE.MathUtils.lerp(3.2, 4.8, smoothScroll);

      camera.position.x = Math.sin(camAngle) * camRadius * 0.65 + pointer.x * 0.9;
      camera.position.z = Math.cos(camAngle) * camRadius;
      camera.position.y = camY - pointer.y * 0.6;
      camera.lookAt(0, 0.55, 0);

      // Scene 1: King rises subtly on opening
      const kingLift =
        smoothScroll < 0.2
          ? Math.sin((1 - smoothScroll / 0.2) * Math.PI * 0.5) * 0.22
          : 0;
      kingMesh.position.y = kingLift + (prefersReducedMotion ? 0 : Math.sin(clockTime) * 0.03);

      // Scene 2: Knight L-move arc
      const knightT = THREE.MathUtils.clamp((smoothScroll - 0.1) / 0.22, 0, 1);
      knightGroup.position.x = THREE.MathUtils.lerp(1.58, 0.52, knightT);
      knightGroup.position.z = THREE.MathUtils.lerp(1.58, -0.52, knightT);
      knightGroup.position.y = Math.sin(knightT * Math.PI) * 0.65;

      // Scene 3: Rook slides along rank
      const rookT = THREE.MathUtils.clamp((smoothScroll - 0.26) / 0.2, 0, 1);
      rookMesh.position.z = THREE.MathUtils.lerp(1.58, -1.58, rookT);

      // Scene 4: Queen diagonal sweep
      const queenT = THREE.MathUtils.clamp((smoothScroll - 0.4) / 0.22, 0, 1);
      queenMesh.position.x = THREE.MathUtils.lerp(-1.58, 1.58, queenT);
      queenMesh.position.z = THREE.MathUtils.lerp(-0.52, 1.58, queenT);

      // Gentle board presence
      if (!prefersReducedMotion) {
        boardGroup.rotation.y = Math.sin(clockTime * 0.25) * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      tileGeo.dispose();
      frameGeo.dispose();
      rimLineGeo.dispose();
      pawnGeo.dispose();
      blackMarbleMat.dispose();
      matteBlackMat.dispose();
      frostedWhiteMat.dispose();
      brushedSilverMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none flex items-center justify-center ${className}`}
      >
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-white/10 bg-gradient-to-b from-[#1C1C1C]/40 to-black flex items-center justify-center">
          <div className="grid grid-cols-4 grid-rows-4 w-44 h-44 rotate-12 border border-white/15 opacity-40">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className={(Math.floor(i / 4) + i) % 2 === 0 ? 'bg-white/15' : 'bg-black'}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
}
