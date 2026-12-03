import { useState } from 'react';

export function TopographicContours({ variant = 'dark', className = '' }) {
  const strokeColor =
    variant === 'dark'
      ? 'rgba(249, 115, 22, 0.14)'
      : variant === 'blueprint'
        ? 'rgba(11, 29, 58, 0.13)'
        : 'rgba(11, 29, 58, 0.07)';

  const secondaryStroke =
    variant === 'dark'
      ? 'rgba(148, 163, 184, 0.09)'
      : variant === 'blueprint'
        ? 'rgba(234, 88, 12, 0.14)'
        : 'rgba(234, 88, 12, 0.08)';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M-80 110 C 160 40, 340 190, 590 130 C 840 70, 990 15, 1280 95"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 175 C 180 105, 365 255, 620 190 C 875 125, 1020 80, 1280 165"
        stroke={secondaryStroke}
        strokeWidth="1"
        strokeDasharray="6 6"
      />
      <path
        d="M-80 245 C 210 175, 390 325, 650 255 C 910 185, 1045 145, 1280 235"
        stroke={secondaryStroke}
        strokeWidth="1"
      />
      <path
        d="M-80 325 C 230 255, 420 400, 685 330 C 940 260, 1075 220, 1280 315"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 410 C 250 340, 445 480, 715 410 C 975 340, 1095 305, 1280 395"
        stroke={secondaryStroke}
        strokeWidth="1"
      />
      <path
        d="M-80 495 C 275 430, 470 555, 745 490 C 1005 425, 1120 395, 1280 480"
        stroke={secondaryStroke}
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <ellipse
        cx="260"
        cy="420"
        rx="190"
        ry="85"
        transform="rotate(-8 260 420)"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <ellipse
        cx="260"
        cy="420"
        rx="115"
        ry="48"
        transform="rotate(-8 260 420)"
        stroke={secondaryStroke}
        strokeWidth="1"
      />
    </svg>
  );
}

export function VernierRulerStrip({ tone = 'light', className = '' }) {
  const ticks = Array.from({ length: 61 }, (_, idx) => idx);
  const strokeMain =
    tone === 'dark'
      ? 'rgba(248, 250, 252, 0.28)'
      : tone === 'blueprint'
        ? 'rgba(11, 29, 58, 0.35)'
        : 'rgba(15, 23, 42, 0.22)';
  const strokeAccent = tone === 'dark' ? '#f97316' : '#ea580c';

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden select-none ${className}`}>
      <svg viewBox="0 0 1200 18" fill="none" preserveAspectRatio="none" className="w-full h-4 block">
        <line x1="0" y1="0.5" x2="1200" y2="0.5" stroke={strokeMain} strokeWidth="1" />
        {ticks.map((idx) => {
          const x = idx * 20;
          const isMajor = idx % 10 === 0;
          const isMedium = idx % 5 === 0 && !isMajor;
          const tickHeight = isMajor ? 14 : isMedium ? 9 : 5;
          return (
            <line
              key={idx}
              x1={x}
              y1="1"
              x2={x}
              y2={tickHeight}
              stroke={isMajor ? strokeAccent : strokeMain}
              strokeWidth={isMajor ? '1.5' : '1'}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function OpticalCrosshairIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <line x1="12" y1="1.5" x2="12" y2="6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="12" y1="17.5" x2="12" y2="22.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="1.5" y1="12" x2="6.5" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="17.5" y1="12" x2="22.5" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.031 2c-5.516 0-9.999 4.485-9.999 9.998 0 1.763.46 3.485 1.334 5.002L2 22l5.134-1.347a9.957 9.957 0 0 0 4.895 1.281h.004c5.514 0 9.998-4.485 9.998-9.999A9.997 9.997 0 0 0 12.031 2Zm5.821 14.122c-.246.693-1.434 1.326-1.988 1.411-.51.078-1.156.111-1.867-.115-.431-.137-.983-.319-1.691-.625-2.976-1.285-4.919-4.281-5.068-4.479-.148-.199-1.21-1.61-1.21-3.071 0-1.461.765-2.179 1.037-2.477.272-.297.593-.371.79-.371.198 0 .395.002.568.01.182.009.426-.069.667.509.247.594.84 2.054.914 2.203.074.148.123.322.025.52-.099.198-.148.322-.296.495-.148.173-.312.387-.445.519-.148.148-.303.309-.13.606.173.297.768 1.268 1.65 2.054 1.134 1.011 2.09 1.324 2.386 1.473.297.148.47.124.643-.074.173-.198.741-.866.939-1.163.198-.297.395-.248.667-.149.272.099 1.729.816 2.026.965.296.148.494.223.568.347.074.124.074.718-.172 1.411Z" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-slate-100',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={containerClassName}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full min-h-48 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-slate-200">
          <OpticalCrosshairIcon className="w-9 h-9 text-survey-orange-bright mb-3" />
          <span className="text-sm font-semibold font-heading">{fallbackTitle || alt}</span>
        </div>
      )}
    </div>
  );
}
