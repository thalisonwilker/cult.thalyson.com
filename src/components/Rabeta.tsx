import React from 'react';
import { labelHalfWidthPx } from '../domain/site-sections';

const HULL =
  'M5 23C26 28 52 28 70 25C80 23 88 17 91 6C92 14 89 24 80 31C66 36 30 37 14 34C9 33 6 29 5 23Z';

interface RabetaProps {
  /** Quanto da página já foi rolada, de 0 a 1. */
  progress: number;
  /** Nome da seção em que o leitor está, escrito acima do barquinho. */
  label: string;
}

/**
 * O rio no pé do cabeçalho: uma rabeta marajoara que anda conforme a página rola.
 * É um recurso de orientação visual, por isso fica escondido de leitores de tela
 * (o menu, com `aria-current`, e o caminho de pão dizem onde a pessoa está).
 */
export default function Rabeta({ progress, label }: RabetaProps) {
  const half = labelHalfWidthPx(label).toFixed(1);
  const factor = (1 - 2 * progress).toFixed(3);

  return (
    <div className="river" aria-hidden="true">
      <div className="wv wvb" />
      <div className="fleet" style={{ left: `calc((100% - var(--bw)) * ${progress})` }}>
        <span
          className="river__tag"
          style={{ transform: `translateX(calc(-50% + ${factor} * (${half}px - var(--bw) / 2)))` }}
        >
          {label}
        </span>
        <svg className="boat" viewBox="0 0 112 40" focusable="false">
          <defs>
            <clipPath id="cult-hull">
              <path d={HULL} />
            </clipPath>
          </defs>
          <g fill="#F4E9D7">
            <ellipse cx="-4" cy="34" rx="7" ry="1.6" opacity=".6" />
            <ellipse cx="-17" cy="35" rx="5" ry="1.4" opacity=".4" />
            <ellipse cx="-27" cy="34" rx="3.5" ry="1.2" opacity=".25" />
          </g>
          <path d="M19 25L6 36" stroke="#CFC5B3" strokeWidth="2" strokeLinecap="round" />
          <path d="M3.5 33.5L8.5 38.5M8.5 33.5L3.5 38.5" stroke="#F4E9D7" strokeWidth="1.6" strokeLinecap="round" />
          <g transform="translate(14 0)">
            <rect x="-4" y="14" width="11" height="9" rx="2" fill="#2D4A7A" stroke="#F4E9D7" strokeWidth="1.2" />
            <path d="M42 21L6 20" stroke="#F4E9D7" strokeWidth="2" strokeLinecap="round" />
            <path d="M30 28C30 18 33 16 36 16C39 16 42 18 42 28Z" fill="#F4E9D7" />
            <circle cx="36" cy="12.5" r="3.8" fill="#8A5A3C" />
            <path d={HULL} fill="#A64032" />
            <g clipPath="url(#cult-hull)">
              <path
                d="M0 26.5C26 31.5 52 31.5 70 28.5C82 26.5 90 20 94 9"
                fill="none"
                stroke="#F2BB38"
                strokeWidth="2"
              />
              <path
                d="M14 32l4-3 4 3-4 3zM26 33l4-3 4 3-4 3zM38 33l4-3 4 3-4 3zM50 33l4-3 4 3-4 3zM62 31.5l4-3 4 3-4 3z"
                fill="#F4E9D7"
              />
              <path
                d="M20 32l4-3 4 3-4 3zM32 33l4-3 4 3-4 3zM44 33l4-3 4 3-4 3zM56 32.5l4-3 4 3-4 3z"
                fill="#F2BB38"
              />
              <path d="M71 29.5l3.5-2.6 3.5 2.6-3.5 2.6z" fill="#F4E9D7" />
            </g>
            <path
              d="M5 23C26 28 52 28 70 25C80 23 88 17 91 6"
              fill="none"
              stroke="#F4E9D7"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="91" cy="6" r="2.2" fill="#F2BB38" stroke="#161411" strokeWidth="1" />
          </g>
        </svg>
      </div>
      <div className="wv wvf" />
      <div className="river__trail" style={{ width: `calc((100% - var(--bw)) * ${progress} + var(--bw) / 2)` }} />
    </div>
  );
}
