'use client';

import React from 'react';

/**
 * Ambient3DStage - Quiet, unslopped neutral backdrop depth without blobs or neon grids.
 */
export function Ambient3DStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#0f0f10]"
    />
  );
}
