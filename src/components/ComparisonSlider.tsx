import React, {useRef, useState} from 'react';
import {MEDIA_ASSETS} from '../data/clinicData';

export const ComparisonSlider: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div>
      <div
        ref={containerRef}
        className="comparison-wrapper"
        onPointerDown={(e) => {
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={(e) => {
          if (isDragging) {
            setIsDragging(false);
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerCancel={() => setIsDragging(false)}
      >
        <div className="comparison-layer comparison-after">
          <img
            src={MEDIA_ASSETS.smileMacro}
            alt="Bright restored enamel smile after cosmetic treatment"
            referrerPolicy="no-referrer"
          />
        </div>

        <div
          className="comparison-layer comparison-before"
          style={{clipPath: `inset(0 ${(100 - position).toFixed(2)}% 0 0)`}}
        >
          <img
            src={MEDIA_ASSETS.smileMacro}
            alt="Natural smile prior to shade brightening"
            className="comparison-before-img"
            referrerPolicy="no-referrer"
          />
        </div>

        <div
          className="comparison-divider"
          style={{left: `${position.toFixed(2)}%`}}
          aria-hidden="true"
        />

        <button
          type="button"
          className="comparison-handle"
          role="slider"
          aria-label="Drag to compare before and after smile"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          style={{left: `${position.toFixed(2)}%`}}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setPosition((p) => Math.max(4, p - 4));
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              setPosition((p) => Math.min(96, p + 4));
            }
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18l-6-6 6-6" />
            <path d="M15 6l6 6-6 6" />
          </svg>
        </button>

        <span className="comparison-badge comparison-badge-before">Before</span>
        <span className="comparison-badge comparison-badge-after">After</span>
      </div>
      <p className="demo-caption">
        Illustrative demonstration comparison for visual preview purposes. Individual clinical outcomes vary.
      </p>
    </div>
  );
};
