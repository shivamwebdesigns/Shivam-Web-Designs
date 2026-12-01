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
      new THREE.Vector2(0.4, 0.0),
      new THREE.Vector2(0.4, 0.09),
      new THREE.Vector2(0.33, 0.14),
      new THREE.Vector2(0.34, 0.2),
      new THREE.Vector2(0.22, 0.34),
      new THREE.Vector2(0.16, 0.72),
      new THREE.Vector2(0.13, 1.02),
      new THREE.Vector2(0.26, 1.08),
      new THREE.Vector2(0.19, 1.15),
      new THREE.Vector2(0.25, 1.38),
      new THREE.Vector2(0.17, 1.44),
      new THREE.Vector2(0.06, 1.48),
      new THREE.Vector2(0.0, 1.48),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 28), material));

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.07), accentMaterial);
    vBar.position.y = 1.62;
    group.add(vBar);

    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.07), accentMaterial);
    hBar.position.y = 1.66;
    group.add(hBar);
  } else if (type === 'queen') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.38, 0.0),
      new THREE.Vector2(0.38, 0.09),
      new THREE.Vector2(0.32, 0.14),
      new THREE.Vector2(0.33, 0.2),
      new THREE.Vector2(0.21, 0.32),
      new THREE.Vector2(0.15, 0.68),
      new THREE.Vector2(0.12, 0.98),
      new THREE.Vector2(0.24, 1.05),
      new THREE.Vector2(0.17, 1.12),
      new THREE.Vector2(0.26, 1.34),
      new THREE.Vector2(0.13, 1.38),
      new THREE.Vector2(0.0, 1.4),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 28), material));

    const orbGeo = new THREE.SphereGeometry(0.042, 10, 10);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const point = new THREE.Mesh(orbGeo, accentMaterial);
      point.position.set(Math.cos(angle) * 0.22, 1.4, Math.sin(angle) * 0.22);
      group.add(point);
    }
    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), accentMaterial);
    topOrb.position.y = 1.47;
    group.add(topOrb);
  } else if (type === 'rook') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.35, 0.0),
      new THREE.Vector2(0.35, 0.09),
      new THREE.Vector2(0.29, 0.15),
      new THREE.Vector2(0.22, 0.3),
      new THREE.Vector2(0.18, 0.65),
      new THREE.Vector2(0.16, 0.9),
      new THREE.Vector2(0.26, 0.98),
      new THREE.Vector2(0.26, 1.08),
      new THREE.Vector2(0.0, 1.08),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 24), material));

    const merlonGeo = new THREE.BoxGeometry(0.095, 0.14, 0.095);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const merlon = new THREE.Mesh(merlonGeo, material);
      merlon.position.set(Math.cos(angle) * 0.2, 1.15, Math.sin(angle) * 0.2);
      merlon.rotation.y = -angle;
      group.add(merlon);
    }
  } else if (type === 'bishop') {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.34, 0.0),
      new THREE.Vector2(0.34, 0.08),
      new THREE.Vector2(0.27, 0.14),
      new THREE.Vector2(0.19, 0.28),
      new THREE.Vector2(0.13, 0.65),
      new THREE.Vector2(0.11, 0.88),
      new THREE.Vector2(0.21, 0.94),
      new THREE.Vector2(0.15, 1.0),
      new THREE.Vector2(0.21, 1.18),
      new THREE.Vector2(0.14, 1.32),
      new THREE.Vector2(0.0, 1.38),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 24), material));

    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), accentMaterial);
    topOrb.position.y = 1.43;
    group.add(topOrb);
  } else if (type === 'knight') {
    const basePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.35, 0.0),
      new THREE.Vector2(0.35, 0.09),
      new THREE.Vector2(0.29, 0.15),
      new THREE.Vector2(0.25, 0.26),
      new THREE.Vector2(0.0, 0.26),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), material));

    const shape = new THREE.Shape();
    shape.moveTo(-0.17, 0.24);
    shape.lineTo(0.19, 0.24);
    shape.lineTo(0.16, 0.56);
    shape.lineTo(0.25, 0.84);
    shape.lineTo(0.13, 1.14);
    shape.lineTo(0.04, 1.32);
    shape.lineTo(-0.04, 1.22);
    shape.lineTo(-0.11, 1.28);
    shape.lineTo(-0.15, 1.12);
    shape.lineTo(-0.3, 0.93);
    shape.lineTo(-0.26, 0.82);
    shape.lineTo(-0.06, 0.8);
    shape.lineTo(-0.13, 0.54);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    extrude.translate(0, 0, -0.1);
    group.add(new THREE.Mesh(extrude, material));
  } else {
    const bodyPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.29, 0.0),
      new THREE.Vector2(0.29, 0.07),
      new THREE.Vector2(0.22, 0.14),
      new THREE.Vector2(0.13, 0.44),
      new THREE.Vector2(0.1, 0.64),
      new THREE.Vector2(0.17, 0.69),
      new THREE.Vector2(0.12, 0.75),
      new THREE.Vector2(0.0, 0.77),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 20), material));

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), material);
    head.position.y = 0.9;
    group.add(head);
  }

  return group;
}

interface ChessScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  className?: string;
}

const BACK_RANK: ChessPieceType[] = [
  'rook',
  'knight',
  'bishop',
  'queen',
  'king',
  'bishop',
  'knight',
  'rook',
];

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
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.04);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 46 : 36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.8, 9.2);

    // Pure Studio Monochrome Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(6, 11, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(-7, 6, -6);
    scene.add(rimLight);

    const frontFill = new THREE.PointLight(0xffffff, 0.9, 25);
    frontFill.position.set(0, 3.5, 6);
    scene.add(frontFill);

    // Strictly Black & White Materials
    const blackSquareMat = new THREE.MeshStandardMaterial({
      color: 0x101010,
      roughness: 0.35,
      metalness: 0.15,
    });

    const whiteSquareMat = new THREE.MeshStandardMaterial({
      color: 0xf0f0f0,
      roughness: 0.22,
      metalness: 0.1,
    });

    const boardFrameMat = new THREE.MeshStandardMaterial({
      color: 0x070707,
      roughness: 0.25,
      metalness: 0.35,
    });

    const whitePieceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.15,
    });

    const whiteAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd8d8d8,
      roughness: 0.25,
      metalness: 0.5,
    });

    const blackPieceMat = new THREE.MeshStandardMaterial({
      color: 0x181818,
      roughness: 0.22,
      metalness: 0.45,
    });

    const blackAccentMat = new THREE.MeshStandardMaterial({
      color: 0x555555,
      roughness: 0.3,
      metalness: 0.7,
    });

    // Real-Life 8x8 Chessboard
    const boardGroup = new THREE.Group();
    const sq = 1.05;
    const tileGeo = new THREE.BoxGeometry(sq, 0.12, sq);

    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 8; z++) {
        const isLight = (x + z) % 2 === 0;
        const tile = new THREE.Mesh(tileGeo, isLight ? whiteSquareMat : blackSquareMat);
        tile.position.set((x - 3.5) * sq, -0.06, (z - 3.5) * sq);
        boardGroup.add(tile);
      }
    }

    const frameGeo = new THREE.BoxGeometry(8 * sq + 0.44, 0.18, 8 * sq + 0.44);
    const frameMesh = new THREE.Mesh(frameGeo, boardFrameMat);
    frameMesh.position.y = -0.14;
    boardGroup.add(frameMesh);

    const trimGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(8 * sq + 0.46, 0.19, 8 * sq + 0.46)
    );
    const trimLine = new THREE.LineSegments(
      trimGeo,
      new THREE.LineBasicMaterial({ color: 0x444444 })
    );
    trimLine.position.y = -0.14;
    boardGroup.add(trimLine);

    scene.add(boardGroup);

    const squarePos = (file: number, rank: number): [number, number] => [
      (file - 3.5) * sq,
      (3.5 - rank) * sq,
    ];

    // Place all 32 real chess pieces
    const whiteBack: THREE.Group[] = [];
    const whitePawns: THREE.Group[] = [];
    const blackBack: THREE.Group[] = [];
    const blackPawns: THREE.Group[] = [];

    for (let file = 0; file < 8; file++) {
      // White rank 0 (back) & rank 1 (pawns)
      const wBack = buildStauntonPiece(BACK_RANK[file], whitePieceMat, whiteAccentMat);
      const [wx, wz] = squarePos(file, 0);
      wBack.position.set(wx, 0, wz);
      boardGroup.add(wBack);
      whiteBack.push(wBack);

      const wPawn = buildStauntonPiece('pawn', whitePieceMat, whiteAccentMat);
      const [wpx, wpz] = squarePos(file, 1);
      wPawn.position.set(wpx, 0, wpz);
      boardGroup.add(wPawn);
      whitePawns.push(wPawn);

      // Black rank 7 (back) & rank 6 (pawns)
      const bBack = buildStauntonPiece(BACK_RANK[file], blackPieceMat, blackAccentMat);
      const [bx, bz] = squarePos(file, 7);
      bBack.position.set(bx, 0, bz);
      bBack.rotation.y = Math.PI;
      boardGroup.add(bBack);
      blackBack.push(bBack);

      const bPawn = buildStauntonPiece('pawn', blackPieceMat, blackAccentMat);
      const [bpx, bpz] = squarePos(file, 6);
      bPawn.position.set(bpx, 0, bpz);
      boardGroup.add(bPawn);
      blackPawns.push(bPawn);
    }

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

    let smoothScroll = scrollProgressRef.current;
    let rafId = 0;
    let clockTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      if (!prefersReducedMotion) clockTime += 0.01;

      const targetScroll = scrollProgressRef.current;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      // Orbit smoothly around the full 32-piece board as user scrolls
      const camAngle = smoothScroll * Math.PI * 1.2;
      const camRadius = THREE.MathUtils.lerp(9.2, 7.2, Math.sin(smoothScroll * Math.PI));
      const camY = THREE.MathUtils.lerp(4.8, 3.6, Math.sin(smoothScroll * Math.PI));

      camera.position.x = Math.sin(camAngle) * camRadius * 0.72 + pointer.x * 0.85;
      camera.position.z = Math.cos(camAngle) * camRadius;
      camera.position.y = camY - pointer.y * 0.55;
      camera.lookAt(0, 0.45, 0);

      // Authentic opening sequence driven by scroll:
      // 1. e2 -> e4 (whitePawns[4])
      const m1 = THREE.MathUtils.clamp(smoothScroll / 0.2, 0, 1);
      const [, e2z] = squarePos(4, 1);
      const [, e4z] = squarePos(4, 3);
      whitePawns[4].position.z = THREE.MathUtils.lerp(e2z, e4z, m1);

      // 2. e7 -> e5 (blackPawns[4])
      const m2 = THREE.MathUtils.clamp((smoothScroll - 0.16) / 0.2, 0, 1);
      const [, e7z] = squarePos(4, 6);
      const [, e5z] = squarePos(4, 4);
      blackPawns[4].position.z = THREE.MathUtils.lerp(e7z, e5z, m2);

      // 3. Ng1 -> f3 (whiteBack[6])
      const m3 = THREE.MathUtils.clamp((smoothScroll - 0.34) / 0.2, 0, 1);
      const [g1x, g1z] = squarePos(6, 0);
      const [f3x, f3z] = squarePos(5, 2);
      whiteBack[6].position.x = THREE.MathUtils.lerp(g1x, f3x, m3);
      whiteBack[6].position.z = THREE.MathUtils.lerp(g1z, f3z, m3);
      whiteBack[6].position.y = Math.sin(m3 * Math.PI) * 0.55;

      // 4. Nb8 -> c6 (blackBack[1])
      const m4 = THREE.MathUtils.clamp((smoothScroll - 0.52) / 0.2, 0, 1);
      const [b8x, b8z] = squarePos(1, 7);
      const [c6x, c6z] = squarePos(2, 5);
      blackBack[1].position.x = THREE.MathUtils.lerp(b8x, c6x, m4);
      blackBack[1].position.z = THREE.MathUtils.lerp(b8z, c6z, m4);
      blackBack[1].position.y = Math.sin(m4 * Math.PI) * 0.55;

      // 5. Bf1 -> c4 (whiteBack[5])
      const m5 = THREE.MathUtils.clamp((smoothScroll - 0.7) / 0.2, 0, 1);
      const [f1x, f1z] = squarePos(5, 0);
      const [c4x, c4z] = squarePos(2, 3);
      whiteBack[5].position.x = THREE.MathUtils.lerp(f1x, c4x, m5);
      whiteBack[5].position.z = THREE.MathUtils.lerp(f1z, c4z, m5);

      if (!prefersReducedMotion) {
        boardGroup.rotation.y = Math.sin(clockTime * 0.2) * 0.03;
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
      trimGeo.dispose();
      blackSquareMat.dispose();
      whiteSquareMat.dispose();
      boardFrameMat.dispose();
      whitePieceMat.dispose();
      whiteAccentMat.dispose();
      blackPieceMat.dispose();
      blackAccentMat.dispose();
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
