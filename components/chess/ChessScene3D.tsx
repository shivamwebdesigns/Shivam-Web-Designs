'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type ChessPieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';

function createMarbleTexture(baseHex: string, veinHex: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = veinHex;
    for (let i = 0; i < 28; i++) {
      ctx.lineWidth = 0.7 + (i % 4) * 0.75;
      ctx.globalAlpha = 0.06 + (i % 5) * 0.035;
      ctx.beginPath();
      let x = (i * 53) % size;
      let y = 0;
      ctx.moveTo(x, y);
      for (let step = 1; step <= 12; step++) {
        x += Math.sin(i * 1.3 + step * 0.85) * 24;
        y = (step / 12) * size;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTurnedGrainBump(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 2) {
      const shade = 122 + Math.floor(Math.sin(y * 0.35) * 10);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function addCastShadow(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export function buildStauntonPiece(
  type: ChessPieceType,
  material: THREE.Material,
  accentMaterial: THREE.Material
): THREE.Group {
  const group = new THREE.Group();
  const segs = 48;

  if (type === 'king') {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.43, 0.05),
      new THREE.Vector2(0.41, 0.11),
      new THREE.Vector2(0.34, 0.16),
      new THREE.Vector2(0.36, 0.22),
      new THREE.Vector2(0.28, 0.28),
      new THREE.Vector2(0.22, 0.45),
      new THREE.Vector2(0.16, 0.88),
      new THREE.Vector2(0.14, 1.12),
      new THREE.Vector2(0.28, 1.18),
      new THREE.Vector2(0.2, 1.24),
      new THREE.Vector2(0.24, 1.28),
      new THREE.Vector2(0.18, 1.33),
      new THREE.Vector2(0.27, 1.56),
      new THREE.Vector2(0.18, 1.62),
      new THREE.Vector2(0.06, 1.66),
      new THREE.Vector2(0.0, 1.66),
    ];
    const geo = new THREE.LatheGeometry(pts, segs);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.075), accentMaterial);
    vBar.position.y = 1.81;
    group.add(vBar);

    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.075, 0.075), accentMaterial);
    hBar.position.y = 1.85;
    group.add(hBar);
  } else if (type === 'queen') {
    // Regal Redesigned Staunton Queen with flared 10-point coronet & domed finial
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.41, 0.0),
      new THREE.Vector2(0.42, 0.05),
      new THREE.Vector2(0.4, 0.11),
      new THREE.Vector2(0.32, 0.16),
      new THREE.Vector2(0.35, 0.22),
      new THREE.Vector2(0.25, 0.29),
      new THREE.Vector2(0.19, 0.48),
      new THREE.Vector2(0.14, 0.86),
      new THREE.Vector2(0.125, 1.06),
      new THREE.Vector2(0.27, 1.12),
      new THREE.Vector2(0.18, 1.18),
      new THREE.Vector2(0.23, 1.23),
      new THREE.Vector2(0.17, 1.28),
      new THREE.Vector2(0.29, 1.46),
      new THREE.Vector2(0.23, 1.49),
      new THREE.Vector2(0.18, 1.54),
      new THREE.Vector2(0.09, 1.58),
      new THREE.Vector2(0.0, 1.59),
    ];
    const geo = new THREE.LatheGeometry(pts, segs);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));

    const crownPoints = 10;
    const spikeGeo = new THREE.ConeGeometry(0.048, 0.14, 12);
    const pearlGeo = new THREE.SphereGeometry(0.036, 14, 14);
    for (let i = 0; i < crownPoints; i++) {
      const angle = (i / crownPoints) * Math.PI * 2;
      const rx = Math.cos(angle) * 0.255;
      const rz = Math.sin(angle) * 0.255;

      const spike = new THREE.Mesh(spikeGeo, material);
      spike.position.set(rx, 1.51, rz);
      spike.rotation.z = -Math.cos(angle) * 0.22;
      spike.rotation.x = Math.sin(angle) * 0.22;
      group.add(spike);

      const pearl = new THREE.Mesh(pearlGeo, accentMaterial);
      pearl.position.set(Math.cos(angle) * 0.27, 1.59, Math.sin(angle) * 0.27);
      group.add(pearl);
    }

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 12, 32), accentMaterial);
    innerRing.rotation.x = Math.PI * 0.5;
    innerRing.position.y = 1.47;
    group.add(innerRing);

    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.082, 20, 20), accentMaterial);
    topOrb.position.y = 1.66;
    group.add(topOrb);
  } else if (type === 'rook') {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.37, 0.0),
      new THREE.Vector2(0.38, 0.05),
      new THREE.Vector2(0.36, 0.11),
      new THREE.Vector2(0.3, 0.16),
      new THREE.Vector2(0.24, 0.26),
      new THREE.Vector2(0.21, 0.5),
      new THREE.Vector2(0.18, 0.9),
      new THREE.Vector2(0.25, 0.96),
      new THREE.Vector2(0.28, 1.02),
      new THREE.Vector2(0.28, 1.14),
      new THREE.Vector2(0.18, 1.14),
      new THREE.Vector2(0.18, 1.06),
      new THREE.Vector2(0.0, 1.06),
    ];
    const geo = new THREE.LatheGeometry(pts, segs);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));

    const merlonGeo = new THREE.BoxGeometry(0.1, 0.15, 0.1);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const merlon = new THREE.Mesh(merlonGeo, material);
      merlon.position.set(Math.cos(angle) * 0.22, 1.21, Math.sin(angle) * 0.22);
      merlon.rotation.y = -angle;
      group.add(merlon);
    }
  } else if (type === 'bishop') {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.35, 0.0),
      new THREE.Vector2(0.36, 0.05),
      new THREE.Vector2(0.34, 0.1),
      new THREE.Vector2(0.28, 0.15),
      new THREE.Vector2(0.21, 0.26),
      new THREE.Vector2(0.15, 0.62),
      new THREE.Vector2(0.12, 0.88),
      new THREE.Vector2(0.23, 0.94),
      new THREE.Vector2(0.16, 1.0),
      new THREE.Vector2(0.22, 1.18),
      new THREE.Vector2(0.17, 1.32),
      new THREE.Vector2(0.09, 1.42),
      new THREE.Vector2(0.0, 1.46),
    ];
    const geo = new THREE.LatheGeometry(pts, segs);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));

    // Classic bishop miter collar accent
    const sash = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 12, 28), accentMaterial);
    sash.rotation.x = Math.PI * 0.5;
    sash.rotation.y = 0.45;
    sash.position.y = 1.24;
    group.add(sash);

    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 18), accentMaterial);
    topOrb.position.y = 1.51;
    group.add(topOrb);
  } else if (type === 'knight') {
    const basePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.37, 0.05),
      new THREE.Vector2(0.35, 0.11),
      new THREE.Vector2(0.29, 0.16),
      new THREE.Vector2(0.26, 0.26),
      new THREE.Vector2(0.0, 0.26),
    ];
    const baseGeo = new THREE.LatheGeometry(basePts, segs);
    baseGeo.computeVertexNormals();
    group.add(new THREE.Mesh(baseGeo, material));

    const shape = new THREE.Shape();
    shape.moveTo(-0.18, 0.24);
    shape.lineTo(0.2, 0.24);
    shape.quadraticCurveTo(0.22, 0.52, 0.26, 0.82);
    shape.quadraticCurveTo(0.22, 1.08, 0.06, 1.34);
    shape.lineTo(0.0, 1.24);
    shape.lineTo(-0.08, 1.32);
    shape.lineTo(-0.14, 1.14);
    shape.lineTo(-0.33, 0.94);
    shape.quadraticCurveTo(-0.34, 0.84, -0.25, 0.81);
    shape.lineTo(-0.06, 0.82);
    shape.quadraticCurveTo(-0.15, 0.62, -0.15, 0.44);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.038,
      bevelSegments: 4,
      curveSegments: 16,
    });
    extrude.translate(0, 0, -0.1);
    extrude.computeVertexNormals();
    group.add(new THREE.Mesh(extrude, material));
  } else {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.3, 0.0),
      new THREE.Vector2(0.31, 0.04),
      new THREE.Vector2(0.29, 0.09),
      new THREE.Vector2(0.23, 0.14),
      new THREE.Vector2(0.15, 0.36),
      new THREE.Vector2(0.11, 0.64),
      new THREE.Vector2(0.19, 0.69),
      new THREE.Vector2(0.13, 0.75),
      new THREE.Vector2(0.0, 0.77),
    ];
    const geo = new THREE.LatheGeometry(pts, segs);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 24), material);
    head.position.y = 0.91;
    group.add(head);
  }

  addCastShadow(group);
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
        antialias: true,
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.032);

    // Studio HDRI reflections via RoomEnvironment for real-life marble & lacquer highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 44 : 34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 5.0, 9.4);

    // Studio Key + Rim Shadows
    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -6.5;
    keyLight.shadow.camera.right = 6.5;
    keyLight.shadow.camera.top = 6.5;
    keyLight.shadow.camera.bottom = -6.5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.1);
    rimLight.position.set(-7, 6, -6);
    scene.add(rimLight);

    // Real-life Monochrome Marble & Turned Grain Textures
    const whiteMarbleTex = createMarbleTexture('#efefef', '#b0b0b0');
    const blackMarbleTex = createMarbleTexture('#121212', '#3a3a3a');
    const pieceGrainBump = createTurnedGrainBump();

    const whiteSquareMat = new THREE.MeshPhysicalMaterial({
      map: whiteMarbleTex,
      bumpMap: whiteMarbleTex,
      bumpScale: 0.012,
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const blackSquareMat = new THREE.MeshPhysicalMaterial({
      map: blackMarbleTex,
      bumpMap: blackMarbleTex,
      bumpScale: 0.012,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 0.88,
      clearcoatRoughness: 0.14,
    });

    const boardFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x070707,
      roughness: 0.2,
      metalness: 0.35,
      clearcoat: 0.7,
    });

    const whitePieceMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f7f7,
      bumpMap: pieceGrainBump,
      bumpScale: 0.008,
      roughness: 0.14,
      metalness: 0.06,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const whiteAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d8d8,
      roughness: 0.2,
      metalness: 0.55,
      clearcoat: 0.7,
    });

    const blackPieceMat = new THREE.MeshPhysicalMaterial({
      color: 0x161616,
      bumpMap: pieceGrainBump,
      bumpScale: 0.008,
      roughness: 0.14,
      metalness: 0.22,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    });

    const blackAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x626262,
      roughness: 0.22,
      metalness: 0.72,
      clearcoat: 0.65,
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
        tile.receiveShadow = true;
        boardGroup.add(tile);
      }
    }

    const frameGeo = new THREE.BoxGeometry(8 * sq + 0.48, 0.2, 8 * sq + 0.48);
    const frameMesh = new THREE.Mesh(frameGeo, boardFrameMat);
    frameMesh.position.y = -0.15;
    frameMesh.receiveShadow = true;
    boardGroup.add(frameMesh);

    const trimGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(8 * sq + 0.5, 0.21, 8 * sq + 0.5)
    );
    const trimLine = new THREE.LineSegments(
      trimGeo,
      new THREE.LineBasicMaterial({ color: 0x4a4a4a })
    );
    trimLine.position.y = -0.15;
    boardGroup.add(trimLine);

    scene.add(boardGroup);

    const squarePos = (file: number, rank: number): [number, number] => [
      (file - 3.5) * sq,
      (3.5 - rank) * sq,
    ];

    const whiteBack: THREE.Group[] = [];
    const whitePawns: THREE.Group[] = [];
    const blackBack: THREE.Group[] = [];
    const blackPawns: THREE.Group[] = [];

    for (let file = 0; file < 8; file++) {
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
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.28;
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

    const easeInOut = (t: number) => t * t * (3 - 2 * t);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      if (!prefersReducedMotion) clockTime += 0.01;

      const targetScroll = scrollProgressRef.current;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      // Scholar's Mate CHECKMATE Sequence (6 moves across scroll):
      // 1. e2 -> e4
      const m1 = easeInOut(THREE.MathUtils.clamp(smoothScroll / 0.16, 0, 1));
      const [, e2z] = squarePos(4, 1);
      const [, e4z] = squarePos(4, 3);
      whitePawns[4].position.z = THREE.MathUtils.lerp(e2z, e4z, m1);

      // 2. e7 -> e5
      const m2 = easeInOut(THREE.MathUtils.clamp((smoothScroll - 0.16) / 0.16, 0, 1));
      const [, e7z] = squarePos(4, 6);
      const [, e5z] = squarePos(4, 4);
      blackPawns[4].position.z = THREE.MathUtils.lerp(e7z, e5z, m2);

      // 3. Bc4 (f1 -> c4)
      const m3 = easeInOut(THREE.MathUtils.clamp((smoothScroll - 0.32) / 0.16, 0, 1));
      const [f1x, f1z] = squarePos(5, 0);
      const [c4x, c4z] = squarePos(2, 3);
      whiteBack[5].position.x = THREE.MathUtils.lerp(f1x, c4x, m3);
      whiteBack[5].position.z = THREE.MathUtils.lerp(f1z, c4z, m3);

      // 4. Nc6 (b8 -> c6)
      const m4 = easeInOut(THREE.MathUtils.clamp((smoothScroll - 0.48) / 0.16, 0, 1));
      const [b8x, b8z] = squarePos(1, 7);
      const [c6x, c6z] = squarePos(2, 5);
      blackBack[1].position.x = THREE.MathUtils.lerp(b8x, c6x, m4);
      blackBack[1].position.z = THREE.MathUtils.lerp(b8z, c6z, m4);
      blackBack[1].position.y = Math.sin(m4 * Math.PI) * 0.58;

      // 5. Qh5 (d1 -> h5) & 6. Qxf7# CHECKMATE (h5 -> f7)
      const m5 = easeInOut(THREE.MathUtils.clamp((smoothScroll - 0.64) / 0.16, 0, 1));
      const m6 = easeInOut(THREE.MathUtils.clamp((smoothScroll - 0.82) / 0.16, 0, 1));
      const [d1x, d1z] = squarePos(3, 0);
      const [h5x, h5z] = squarePos(7, 4);
      const [f7x, f7z] = squarePos(5, 6);

      if (m6 > 0) {
        whiteBack[3].position.x = THREE.MathUtils.lerp(h5x, f7x, m6);
        whiteBack[3].position.z = THREE.MathUtils.lerp(h5z, f7z, m6);
      } else {
        whiteBack[3].position.x = THREE.MathUtils.lerp(d1x, h5x, m5);
        whiteBack[3].position.z = THREE.MathUtils.lerp(d1z, h5z, m5);
      }

      // Captured f7 pawn slides off the board when Queen lands on f7#
      const [f7px, f7pz] = squarePos(5, 6);
      blackPawns[5].position.x = THREE.MathUtils.lerp(f7px, f7px + 4.8, m6);
      blackPawns[5].position.z = f7pz;
      blackPawns[5].position.y = Math.sin(m6 * Math.PI) * 0.4;
      blackPawns[5].visible = m6 < 0.95;

      // Black King tips in checkmate resignation as Qxf7# completes
      const mateTilt = THREE.MathUtils.clamp((m6 - 0.55) / 0.45, 0, 1);
      blackBack[4].rotation.z = mateTilt * 1.15;
      blackBack[4].position.y = mateTilt * 0.28;

      // Cinematic camera: sweeps across board, then frames the f7# / e8 checkmate square
      const camAngle = smoothScroll * Math.PI * 0.85;
      const camRadius = THREE.MathUtils.lerp(9.4, 6.2, mateTilt);
      const camY = THREE.MathUtils.lerp(5.0, 3.3, mateTilt);
      const lookX = THREE.MathUtils.lerp(0, f7x * 0.5, mateTilt);
      const lookZ = THREE.MathUtils.lerp(0, f7z * 0.75, mateTilt);

      camera.position.x = Math.sin(camAngle) * camRadius * 0.7 + pointer.x * 0.8;
      camera.position.z = Math.cos(camAngle) * camRadius;
      camera.position.y = camY - pointer.y * 0.5;
      camera.lookAt(lookX, 0.5, lookZ);

      if (!prefersReducedMotion && smoothScroll < 0.985) {
        boardGroup.rotation.y = Math.sin(clockTime * 0.18) * 0.025 * (1 - smoothScroll);
      } else if (smoothScroll >= 0.985) {
        boardGroup.rotation.y *= 0.92;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      envRT.dispose();
      pmrem.dispose();
      whiteMarbleTex.dispose();
      blackMarbleTex.dispose();
      pieceGrainBump.dispose();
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
