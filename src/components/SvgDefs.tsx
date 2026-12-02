import React from 'react';

/**
 * Padrões e formas reutilizados pelo site inteiro (azulejo, retícula e as faixas de pincelada do fundo).
 * Fica escondido no topo do <body>; o resto da página usa `url(#az)`, `url(#ht)` e `<use href="#bA">`.
 */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="az" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#F4E9D7" />
          <rect x="1" y="1" width="38" height="38" fill="none" stroke="#2D4A7A" strokeWidth="1.5" />
          <path d="M20 6L34 20L20 34L6 20Z" fill="#2D4A7A" />
          <path d="M20 12L28 20L20 28L12 20Z" fill="#F4E9D7" />
          <circle cx="20" cy="20" r="3.5" fill="#F2BB38" />
          <circle cx="3" cy="3" r="2" fill="#A64032" />
          <circle cx="37" cy="3" r="2" fill="#A64032" />
          <circle cx="3" cy="37" r="2" fill="#A64032" />
          <circle cx="37" cy="37" r="2" fill="#A64032" />
        </pattern>
        <pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="2.2" fill="#161411" />
        </pattern>
        <symbol id="bA" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#161411" strokeLinecap="round">
            <path d="M-80 150C180 40 420 260 700 150S1160 40 1520 210" strokeWidth="96" />
            <path d="M-60 560C240 450 520 660 860 540S1280 440 1520 590" strokeWidth="124" />
            <path d="M1010 350C1120 310 1240 390 1320 340" strokeWidth="58" />
          </g>
          <ellipse cx="200" cy="370" rx="74" ry="26" fill="#161411" />
        </symbol>
        <symbol id="bB" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#161411" strokeLinecap="round">
            <path d="M-60 90C260 190 480 20 780 110S1200 210 1520 70" strokeWidth="110" />
            <path d="M-40 430C200 340 460 540 760 430S1180 330 1500 470" strokeWidth="80" />
            <path d="M180 660C420 600 640 700 900 640" strokeWidth="64" />
          </g>
          <ellipse cx="1240" cy="600" rx="90" ry="30" fill="#161411" />
        </symbol>
        <symbol id="bC" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#161411" strokeLinecap="round">
            <path d="M-80 250C160 120 440 330 720 220S1180 100 1520 260" strokeWidth="130" />
            <path d="M300 610C560 540 800 690 1100 590S1380 540 1540 620" strokeWidth="90" />
          </g>
          <ellipse cx="140" cy="560" rx="60" ry="22" fill="#161411" />
          <ellipse cx="1300" cy="90" rx="80" ry="26" fill="#161411" />
        </symbol>
      </defs>
    </svg>
  );
}
