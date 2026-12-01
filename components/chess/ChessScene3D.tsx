'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type ChessPieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';

export function buildStauntonPiece(
  type: ChessPieceType,
  material: THREE.Material,
  accentMaterial: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  if (type === 'king') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.42, 0.09),
      new THREE.Vector2(0.35, 0.14),
      new THREE.Vector2(0.36, 0.2),
      new THREE.Vector2(0.24, 0.34),
      new THREE.Vector2(0.17, 0.72),
      new THREE.Vector2(0.14, 1.02),
      new THREE.Vector2(0.27, 1.08),
      new THREE.Vector2(0.2, 1.15),
      new THREE.Vector2(0.26, 1.38),
      new THREE.Vector2(0.18, 1.44),
      new THREE.Vector2(0.06, 1.48),
      new THREE.Vector2(0.0, 1.48),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 32), material));

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.07), accentMaterial);
    vBar.position.y = 1.62;
    group.add(vBar);

    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.07), accentMaterial);
    hBar.position.y = 1.66;
    group.add(hBar);
  } else if (type === 'queen') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.4, 0.0),
      new THREE.Vector2(0.4, 0.09),
      new THREE.Vector2(0.33, 0.14),
      new THREE.Vector2(0.34, 0.2),
      new THREE.Vector2(0.22, 0.32),
      new THREE.Vector2(0.16, 0.68),
      new THREE.Vector2(0.13, 0.98),
      new THREE.Vector2(0.25, 1.05),
      new THREE.Vector2(0.18, 1.12),
      new THREE.Vector2(0.27, 1.34),
      new THREE.Vector2(0.14, 1.38),
      new THREE.Vector2(0.0, 1.4),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 32), material));

    const orbGeo = new THREE.SphereGeometry(0.045, 12, 12);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const point = new THREE.Mesh(orbGeo, accentMaterial);
      point.position.set(Math.cos(angle) * 0.23, 1.4, Math.sin(angle) * 0.23);
      group.add(point);
    }
    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), accentMaterial);
    topOrb.position.y = 1.47;
    group.add(topOrb);
  } else if (type === 'rook') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.37, 0.0),
      new THREE.Vector2(0.37, 0.09),
      new THREE.Vector2(0.3, 0.15),
      new THREE.Vector2(0.23, 0.3),
      new THREE.Vector2(0.19, 0.65),
      new THREE.Vector2(0.17, 0.9),
      new THREE.Vector2(0.27, 0.98),
      new THREE.Vector2(0.27, 1.08),
      new THREE.Vector2(0.0, 1.08),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 28), material));

    const merlonGeo = new THREE.BoxGeometry(0.1, 0.14, 0.1);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const merlon = new THREE.Mesh(merlonGeo, material);
      merlon.position.set(Math.cos(angle) * 0.21, 1.15, Math.sin(angle) * 0.21);
      merlon.rotation.y = -angle;
      group.add(merlon);
    }
  } else if (type === 'bishop') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.35, 0.0),
      new THREE.Vector2(0.35, 0.08),
      new THREE.Vector2(0.28, 0.14),
      new THREE.Vector2(0.2, 0.28),
      new THREE.Vector2(0.14, 0.65),
      new THREE.Vector2(0.12, 0.88),
      new THREE.Vector2(0.22, 0.94),
      new THREE.Vector2(0.16, 1.0),
      new THREE.Vector2(0.22, 1.18),
      new THREE.Vector2(0.15, 1.32),
      new THREE.Vector2(0.0, 1.38),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 28), material));

    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), accentMaterial);
    topOrb.position.y = 1.43;
    group.add(topOrb);
  } else if (type === 'knight') {
    const basePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.37, 0.0),
      new THREE.Vector2(0.37, 0.09),
      new THREE.Vector2(0.3, 0.15),
      new THREE.Vector2(0.26, 0.26),
      new THREE.Vector2(0.0, 0.26),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(basePts, 28), material));

    const shape = new THREE.Shape();
    shape.moveTo(-0.18, 0.24);
    shape.lineTo(0.2, 0.24);
    shape.lineTo(0.17, 0.56);
    shape.lineTo(0.26, 0.84);
    shape.lineTo(0.14, 1.14);
    shape.lineTo(0.04, 1.34);
    shape.lineTo(-0.04, 1.24);
    shape.lineTo(-0.12, 1.3);
    shape.lineTo(-0.16, 1.14);
    shape.lineTo(-0.32, 0.94);
    shape.lineTo(-0.27, 0.82);
    shape.lineTo(-0.06, 0.8);
    shape.lineTo(-0.14, 0.54);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 3,
    });
    extrude.translate(0, 0, -0.11);
    group.add(new THREE.Mesh(extrude, material));
  } else {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.3, 0.0),
      new THREE.Vector2(0.3, 0.07),
      new THREE.Vector2(0.23, 0.14),
      new THREE.Vector2(0.14, 0.45),
      new THREE.Vector2(0.11, 0.65),
      new THREE.Vector2(0.18, 0.7),
      new THREE.Vector2(0.13, 0.76),
      new THREE.Vector2(0.0, 0.78),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 24), material));

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 20), material);
    head.position.y = 0.91;
    group.add(head);
  }

  return group;
}

interface ChessScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  className?: string;
}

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
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.045);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 44 : 36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.2, 8.4);

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(5, 10, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd0d0d0, 1.6);
    rimLight.position.set(-6, 5, -5);
    scene.add(rimLight);

    const frontFill = new THREE.PointLight(0xffffff, 0.85, 22);
    frontFill.position.set(0, 3, 5);
    scene.add(frontFill);

    const blackMarbleMat = new THREE.MeshStandardMaterial({
      color: 0x241b16,
      roughness: 0.24,
      metalness: 0.28,
    });

    const matteBlackMat = new THREE.MeshStandardMaterial({
      color: 0x3b2a20,
      roughness: 0.45,
      metalness: 0.14,
    });

    const frostedWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf2ead9,
      roughness: 0.22,
      metalness: 0.14,
    });

    const brushedSilverMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.28,
      metalness: 0.82,
    });

    // Chessboard Group
    const boardGroup = new THREE.Group();
    const squareSize = 1.05;
    const tileGeo = new THREE.BoxGeometry(squareSize, 0.12, squareSize);

    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 8; z++) {
        const isLight = (x + z) % 2 === 0;
        const tile = new THREE.Mesh(tileGeo, isLight ? frostedWhiteMat : matteBlackMat);
        tile.position.set((x - 3.5) * squareSize, -0.06, (z - 3.5) * squareSize);
        boardGroup.add(tile);
      }
    }

    const frameGeo = new THREE.BoxGeometry(8 * squareSize + 0.42, 0.18, 8 * squareSize + 0.42);
    const frameMesh = new THREE.Mesh(frameGeo, blackMarbleMat);
    frameMesh.position.y = -0.14;
    boardGroup.add(frameMesh);

    const trimGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(8 * squareSize + 0.44, 0.19, 8 * squareSize + 0.44)
    );
    const trimLine = new THREE.LineSegments(
      trimGeo,
      new THREE.LineBasicMaterial({ color: 0xc5a059 })
    );
    trimLine.position.y = -0.14;
    boardGroup.add(trimLine);

    scene.add(boardGroup);

    // Full Staunton Pieces on Board
    const kingPiece = buildStauntonPiece('king', frostedWhiteMat, brushedSilverMat);
    kingPiece.position.set(0, 0, 0.52);
    boardGroup.add(kingPiece);

    const queenPiece = buildStauntonPiece('queen', brushedSilverMat, frostedWhiteMat);
    queenPiece.position.set(-1.58, 0, -0.52);
    boardGroup.add(queenPiece);

    const knightPiece = buildStauntonPiece('knight', frostedWhiteMat, brushedSilverMat);
    knightPiece.position.set(1.58, 0, 1.58);
    knightPiece.rotation.y = -Math.PI * 0.25;
    boardGroup.add(knightPiece);

    const rookDark = buildStauntonPiece('rook', blackMarbleMat, brushedSilverMat);
    rookDark.position.set(-2.62, 0, 1.58);
    boardGroup.add(rookDark);

    const rookLight = buildStauntonPiece('rook', frostedWhiteMat, brushedSilverMat);
    rookLight.position.set(2.62, 0, -1.58);
    boardGroup.add(rookLight);

    const bishopPiece = buildStauntonPiece('bishop', blackMarbleMat, brushedSilverMat);
    bishopPiece.position.set(-0.52, 0, -1.58);
    boardGroup.add(bishopPiece);

    const pawnPositions: [number, number, boolean][] = [
      [-1.58, 2.62, false],
      [0.52, 2.62, false],
      [1.58, -2.62, true],
      [-2.62, -2.62, true],
    ];
    pawnPositions.forEach(([px, pz, isDark]) => {
      const pawn = buildStauntonPiece(
        'pawn',
        isDark ? blackMarbleMat : frostedWhiteMat,
        brushedSilverMat
      );
      pawn.position.set(px, 0, pz);
      boardGroup.add(pawn);
    });

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.55;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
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

    let smoothScroll = scrollProgressRef.current;
    let rafId = 0;
    let clockTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      if (!prefersReducedMotion) clockTime += 0.012;

      const targetScroll = scrollProgressRef.current;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      const camAngle = smoothScroll * Math.PI * 1.15;
      const camRadius =
        smoothScroll < 0.15
          ? THREE.MathUtils.lerp(8.4, 6.0, smoothScroll / 0.15)
          : smoothScroll > 0.85
          ? THREE.MathUtils.lerp(6.2, 9.2, (smoothScroll - 0.85) / 0.15)
          : 6.0 + Math.sin(smoothScroll * Math.PI) * 1.1;

      const camY =
        smoothScroll < 0.15
          ? THREE.MathUtils.lerp(4.2, 3.1, smoothScroll / 0.15)
          : THREE.MathUtils.lerp(3.1, 4.6, smoothScroll);

      camera.position.x = Math.sin(camAngle) * camRadius * 0.65 + pointer.x * 0.9;
      camera.position.z = Math.cos(camAngle) * camRadius;
      camera.position.y = camY - pointer.y * 0.6;
      camera.lookAt(0, 0.55, 0);

      const kingLift =
        smoothScroll < 0.2
          ? Math.sin((1 - smoothScroll / 0.2) * Math.PI * 0.5) * 0.22
          : 0;
      kingPiece.position.y = kingLift + (prefersReducedMotion ? 0 : Math.sin(clockTime) * 0.03);

      const knightT = THREE.MathUtils.clamp((smoothScroll - 0.1) / 0.22, 0, 1);
      knightPiece.position.x = THREE.MathUtils.lerp(1.58, 0.52, knightT);
      knightPiece.position.z = THREE.MathUtils.lerp(1.58, -0.52, knightT);
      knightPiece.position.y = Math.sin(knightT * Math.PI) * 0.65;

      const rookT = THREE.MathUtils.clamp((smoothScroll - 0.26) / 0.2, 0, 1);
      rookDark.position.z = THREE.MathUtils.lerp(1.58, -1.58, rookT);

      const queenT = THREE.MathUtils.clamp((smoothScroll - 0.4) / 0.22, 0, 1);
      queenPiece.position.x = THREE.MathUtils.lerp(-1.58, 1.58, queenT);
      queenPiece.position.z = THREE.MathUtils.lerp(-0.52, 1.58, queenT);

      if (!prefersReducedMotion) {
        boardGroup.rotation.y = Math.sin(clockTime * 0.22) * 0.04;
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
        <div className="grid grid-cols-4 grid-rows-4 w-56 h-56 rotate-12 border border-white/15 opacity-35">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={(Math.floor(i / 4) + i) % 2 === 0 ? 'bg-white/15' : 'bg-black'}
            />
          ))}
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
