'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildStauntonPiece, type ChessPieceType } from '@/components/chess/ChessScene3D';

interface SectionChessPieceProps {
  piece: ChessPieceType;
  className?: string;
}

/**
 * Shared single-WebGL-context renderer for per-section 3D chess pieces.
 * Only renders when visible in the viewport and respects prefers-reduced-motion.
 */
let sharedRenderer: THREE.WebGLRenderer | null = null;
let sharedScene: THREE.Scene | null = null;
let sharedCamera: THREE.PerspectiveCamera | null = null;
let sharedPrimaryMat: THREE.MeshStandardMaterial | null = null;
let sharedAccentMat: THREE.MeshStandardMaterial | null = null;
const pieceCache = new Map<ChessPieceType, THREE.Group>();

function getSharedStage() {
  if (typeof window === 'undefined') return null;
  if (!sharedRenderer) {
    try {
      sharedRenderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return null;
    }
    if (!sharedRenderer.getContext()) {
      sharedRenderer = null;
      return null;
    }
    sharedRenderer.setSize(192, 192);
    sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    sharedRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    sharedRenderer.toneMappingExposure = 1.25;

    sharedScene = new THREE.Scene();
    sharedCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    sharedCamera.position.set(0, 1.35, 3.6);
    sharedCamera.lookAt(0, 0.78, 0);

    sharedScene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(3, 5, 4);
    sharedScene.add(key);
    const rim = new THREE.DirectionalLight(0xd0d0d0, 1.5);
    rim.position.set(-4, 3, -3);
    sharedScene.add(rim);

    sharedPrimaryMat = new THREE.MeshStandardMaterial({
      color: 0xf4f4f4,
      roughness: 0.22,
      metalness: 0.22,
    });
    sharedAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd0d0d0,
      roughness: 0.25,
      metalness: 0.78,
    });
  }
  return {
    renderer: sharedRenderer,
    scene: sharedScene!,
    camera: sharedCamera!,
    primaryMat: sharedPrimaryMat!,
    accentMat: sharedAccentMat!,
  };
}

export function SectionChessPiece({ piece, className = '' }: SectionChessPieceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stage = getSharedStage();
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = false;
    let rafId = 0;
    let angle = 0.35;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let meshGroup = pieceCache.get(piece);
    if (!meshGroup) {
      meshGroup = buildStauntonPiece(piece, stage.primaryMat, stage.accentMat);
      pieceCache.set(piece, meshGroup);
    }

    const drawFrame = () => {
      rafId = requestAnimationFrame(drawFrame);
      if (!isVisible || document.hidden) return;

      if (!prefersReducedMotion) {
        angle += 0.014;
      }

      // Swap only the active piece into the shared scene for this blit
      for (const cached of pieceCache.values()) {
        stage.scene.remove(cached);
      }
      meshGroup!.rotation.y = angle;
      stage.scene.add(meshGroup!);

      stage.renderer.render(stage.scene, stage.camera);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(stage.renderer.domElement, 0, 0, canvas.width, canvas.height);
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [piece]);

  return (
    <canvas
      ref={canvasRef}
      width={192}
      height={192}
      aria-hidden="true"
      className={`pointer-events-none w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 ${className}`}
    />
  );
}
