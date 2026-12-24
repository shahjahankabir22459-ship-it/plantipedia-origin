import React, { useEffect, useState } from 'react';
import { PlantSpecies, SpecimenGlyph } from '../data/evolutionData';

interface SpecimenPlateProps {
  plant: PlantSpecies;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
}

function BotanicalGlyph({ glyph, stroke, fill }: { glyph: SpecimenGlyph; stroke: string; fill: string }) {
  const common = {
    stroke,
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  switch (glyph) {
    case 'rose':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 102 V56" {...common} />
          <path d="M60 80 C48 76 42 66 44 58 C52 60 58 68 60 80 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M60 72 C72 68 78 58 76 50 C68 52 62 60 60 72 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M60 56 C44 52 40 34 52 28 C58 24 66 26 70 32 C80 36 78 54 60 56 Z" fill="#F2E2E7" stroke="#9B3654" strokeWidth="1.35" />
          <path d="M52 40 C56 32 66 34 65 42 C64 48 56 48 54 42" stroke="#9B3654" strokeWidth="1.2" fill="none" />
          <path d="M58 64 L54 66 M62 88 L66 86" {...common} />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M26 78 Q60 92 94 78" {...common} />
          <path d="M60 76 C50 64 48 44 60 28 C72 44 70 64 60 76 Z" fill="#F3E5E9" stroke="#9B3654" strokeWidth="1.3" />
          <path d="M58 76 C40 68 32 52 38 38 C48 46 54 60 58 76 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M62 76 C80 68 88 52 82 38 C72 46 66 60 62 76 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M60 76 C36 76 22 66 24 54 C38 56 50 64 60 76 Z" {...common} />
          <path d="M60 76 C84 76 98 66 96 54 C82 56 70 64 60 76 Z" {...common} />
        </svg>
      );
    case 'ginkgo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 98 L60 66" {...common} />
          <path d="M60 66 L28 40 C36 22 52 20 58 34 L60 40 L62 34 C68 20 84 22 92 40 Z" fill={fill} stroke={stroke} strokeWidth="1.35" />
          <path d="M60 66 L42 32 M60 66 L50 28 M60 66 L70 28 M60 66 L78 32 M60 66 L34 38 M60 66 L86 38" stroke={stroke} strokeWidth="0.7" opacity="0.55" />
        </svg>
      );
    case 'oak':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 98 V26" {...common} />
          <path
            d="M60 26 C68 26 70 34 76 34 C82 34 80 42 74 46 C82 48 86 56 78 62 C84 68 80 76 70 76 C68 82 64 84 60 84 C56 84 52 82 50 76 C40 76 36 68 42 62 C34 56 38 48 46 46 C40 42 38 34 44 34 C50 34 52 26 60 26 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.35"
          />
          <path d="M60 44 L72 38 M60 56 L76 54 M60 68 L70 68 M60 44 L48 38 M60 56 L44 54 M60 68 L50 68" stroke={stroke} strokeWidth="0.85" opacity="0.65" />
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M62 24 C62 34 58 38 56 42" {...common} />
          <path d="M60 32 C76 26 90 32 88 42 C78 46 68 42 60 32 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M56 42 C74 42 84 62 76 80 C70 94 46 98 38 82 C30 68 38 42 56 42 Z" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1.35" />
          <path d="M48 54 C44 64 46 74 52 80" stroke="#8C5820" strokeWidth="0.85" opacity="0.5" fill="none" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 102 V62" {...common} />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="60"
              cy="28"
              rx="5"
              ry="13"
              transform={`rotate(${i * 30} 60 50)`}
              fill="#F3EBD8"
              stroke="#8C5820"
              strokeWidth="1.15"
            />
          ))}
          <circle cx="60" cy="50" r="14" fill={fill} stroke={stroke} strokeWidth="1.35" />
          <circle cx="60" cy="50" r="7" stroke={stroke} strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M56 98 C56 76 62 56 64 30" {...common} />
          <path d="M62 46 C44 36 32 40 28 52 C42 58 54 56 62 46 Z" fill={fill} stroke={stroke} strokeWidth="1.3" />
          <path d="M61 68 C78 58 90 62 94 74 C80 80 68 78 61 68 Z" fill={fill} stroke={stroke} strokeWidth="1.3" />
          <path d="M64 34 C58 24 62 18 70 22 C74 28 70 34 64 34 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d="M36 48 L56 46 M86 70 L66 68" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
        </svg>
      );
    case 'cactus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <ellipse cx="60" cy="76" rx="18" ry="24" fill={fill} stroke={stroke} strokeWidth="1.35" />
          <ellipse cx="42" cy="48" rx="12" ry="17" transform="rotate(-18 42 48)" fill={fill} stroke={stroke} strokeWidth="1.3" />
          <ellipse cx="78" cy="46" rx="11" ry="15" transform="rotate(20 78 46)" fill={fill} stroke={stroke} strokeWidth="1.3" />
          <path d="M60 66 h1 M54 78 h1 M66 84 h1 M42 42 h1 M78 44 h1" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M74 28 C76 22 82 22 84 28" stroke="#8C5820" strokeWidth="1.3" fill="#F3E5E9" />
        </svg>
      );
    case 'flytrap':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 100 C60 80 58 68 58 58" {...common} />
          <path d="M32 52 C40 34 78 34 88 52 C78 68 40 68 32 52 Z" fill="#F1E0E4" stroke={stroke} strokeWidth="1.35" />
          <path d="M32 52 L88 52" stroke="#9B3654" strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M40 39 L38 30 M50 36 L49 27 M60 35 L60 26 M70 36 L71 27 M80 39 L82 30" stroke={stroke} strokeWidth="1.1" />
        </svg>
      );
    case 'orchid':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M34 98 C34 72 52 60 62 46" {...common} />
          <ellipse cx="62" cy="34" rx="10" ry="15" fill="#F4EFF5" stroke={stroke} strokeWidth="1.25" />
          <ellipse cx="44" cy="48" rx="16" ry="11" fill={fill} stroke={stroke} strokeWidth="1.25" />
          <ellipse cx="80" cy="48" rx="16" ry="11" fill={fill} stroke={stroke} strokeWidth="1.25" />
          <path d="M62 46 C54 58 56 70 62 72 C68 70 70 58 62 46 Z" fill="#F3E5E9" stroke="#9B3654" strokeWidth="1.25" />
        </svg>
      );
    case 'bamboo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M48 100 V22 M70 100 V34" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" opacity="0.2" />
          <path d="M44 100 V22 M52 100 V22 M66 100 V34 M74 100 V34" {...common} />
          <path d="M42 44 H54 M42 70 H54 M64 56 H76 M64 82 H76" stroke={stroke} strokeWidth="1.6" />
          <path d="M52 44 C64 34 74 34 84 36 C74 44 64 46 52 44 Z" fill={fill} stroke={stroke} strokeWidth="1.1" />
          <path d="M44 70 C34 62 26 60 18 62 C26 70 36 72 44 70 Z" fill={fill} stroke={stroke} strokeWidth="1.1" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M46 100 C46 66 56 42 84 28" {...common} />
          <path d="M52 58 C46 52 44 44 50 40 C56 44 56 52 52 58 Z" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1.1" />
          <path d="M60 44 C58 34 62 28 68 30 C70 36 66 42 60 44 Z" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1.1" />
          <path d="M68 38 C74 34 82 36 82 42 C76 46 70 44 68 38 Z" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1.1" />
          <path d="M58 56 C66 52 74 56 72 62 C66 64 60 62 58 56 Z" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1.1" />
        </svg>
      );
    case 'waterlily':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M22 74 A38 14 0 1 0 98 74 A38 14 0 1 0 60 74 Z" fill={fill} stroke={stroke} strokeWidth="1.25" />
          <path d="M60 64 C52 54 52 38 60 28 C68 38 68 54 60 64 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="1.2" />
          <path d="M58 64 C44 58 38 46 42 36 C50 42 56 54 58 64 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="1.15" />
          <path d="M62 64 C76 58 82 46 78 36 C70 42 64 54 62 64 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="1.15" />
        </svg>
      );
    case 'pine':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M60 98 V26" {...common} />
          <path d="M60 26 L44 48 H76 Z M60 44 L36 70 H84 Z M60 62 L30 88 H90 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'sequoia':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M54 102 V22 M66 102 V22" stroke="#8C5820" strokeWidth="1.4" />
          <path d="M54 34 L34 40 M66 34 L86 40 M54 48 L28 56 M66 48 L92 56 M54 64 L32 72 M66 64 L88 72" stroke={stroke} strokeWidth="1.35" />
          <path d="M60 18 L42 36 H78 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'cycad':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <rect x="52" y="64" width="16" height="34" rx="4" fill="#E8E4DC" stroke="#8C5820" strokeWidth="1.2" />
          {[-65, -38, -12, 12, 38, 65].map((angle, i) => (
            <path
              key={i}
              d="M60 64 C56 44 58 32 60 20"
              transform={`rotate(${angle} 60 64)`}
              stroke={stroke}
              strokeWidth="1.4"
              fill="none"
            />
          ))}
          {[-50, -25, 25, 50].map((angle, i) => (
            <path
              key={`f-${i}`}
              d="M54 38 H66 M53 46 H67 M55 54 H65"
              transform={`rotate(${angle} 60 64)`}
              stroke={stroke}
              strokeWidth="1.1"
            />
          ))}
        </svg>
      );
    case 'fern':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M44 100 C48 72 56 44 62 22" {...common} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = 84 - i * 10;
            const len = 26 - i * 3;
            const cx = 46 + i * 2.5;
            return (
              <g key={i}>
                <path d={`M${cx} ${y} C${cx - len} ${y - 4} ${cx - len} ${y - 10} ${cx} ${y - 6}`} fill={fill} stroke={stroke} strokeWidth="1.15" />
                <path d={`M${cx} ${y} C${cx + len} ${y - 4} ${cx + len} ${y - 10} ${cx} ${y - 6}`} fill={fill} stroke={stroke} strokeWidth="1.15" />
              </g>
            );
          })}
        </svg>
      );
    case 'moss':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M24 90 H96" stroke="#8C5820" strokeWidth="1.3" />
          {[32, 46, 60, 74, 88].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 90 V${62 - (i % 2) * 10}`} stroke={stroke} strokeWidth="1.35" />
              <path d={`M${x - 7} 82 Q${x} 74 ${x + 7} 82 M${x - 6} 72 Q${x} 64 ${x + 6} 72`} fill={fill} stroke={stroke} strokeWidth="1" />
              <ellipse cx={x} cy={58 - (i % 2) * 10} rx="2.5" ry="4" fill="#EFE8DA" stroke="#8C5820" strokeWidth="1" />
            </g>
          ))}
        </svg>
      );
  }
}

export const SpecimenPlate: React.FC<SpecimenPlateProps> = ({
  plant,
  className = '',
  aspectClass = 'aspect-[4/3]',
  showCaption = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [plant.imageUrl]);

  const hasPhoto = Boolean(plant.imageUrl && !imgFailed);

  const bgClass =
    plant.cladeGroup === 'spore-bearing'
      ? 'bg-[#EAF0F0] dark:bg-[#102524]'
      : plant.cladeGroup === 'gymnosperms'
      ? 'bg-[#EDF0EC] dark:bg-[#13261E]'
      : 'bg-[#EFF2EF] dark:bg-[#142820]';

  const strokeColor =
    plant.cladeGroup === 'spore-bearing' ? '#2A7A7F' : '#2C6F59';
  const fillColor =
    plant.cladeGroup === 'spore-bearing' ? '#CBE0DF' : '#CFE1D8';

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border border-[#D7DDD8] dark:border-[#223A30] ${bgClass}`}
      >
        {hasPhoto ? (
          <img
            src={plant.imageUrl}
            alt={`${plant.commonName} (${plant.scientificName}) botanical specimen plate`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.65),transparent_68%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(104,199,154,0.16),transparent_72%)]">
            <div className="w-20 h-20 sm:w-24 sm:h-24 dark:brightness-125 dark:contrast-110">
              <BotanicalGlyph glyph={plant.glyph} stroke={strokeColor} fill={fillColor} />
            </div>
            <span className="mt-1.5 font-mono text-[10px] tracking-wide text-[#505C55] dark:text-[#A4BCAF]">
              {plant.family}
            </span>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2 font-serif text-xs italic text-[#505C55] dark:text-[#95ADA1]">
          Fig. {plant.commonName} — <span className="not-italic">{plant.scientificName}</span>
        </figcaption>
      )}
    </figure>
  );
};
