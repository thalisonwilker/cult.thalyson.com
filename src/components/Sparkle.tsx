import React from 'react';

/** Estrelinha de quatro pontas usada como enfeite nos cartazes (decorativa). */
export default function Sparkle({ size = 24, color = '#F2BB38' }: { size?: number; color?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
    </svg>
  );
}
