import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { SOUP_PRESETS, VENT_IMAGE } from '../data/evolutionData';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  kind: 'gas' | 'amino' | 'lipid' | 'rna' | 'photocell';
  label: string;
  phase: number;
}

interface SynthMetric {
  name: string;
  level: number; // 0 to 1
  status: string;
}

export const PrimordialSoupLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('vent');
  const [temperature, setTemperature] = useState<number>(74);
  const [energy, setEnergy] = useState<number>(24);
  const [minerals, setMinerals] = useState<number>(95);
  const [ph, setPh] = useState<number>(9.6);
  const [running, setRunning] = useState<boolean>(true);
  const [ventImgError, setVentImgError] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paramsRef = useRef({ temperature, energy, minerals, ph, running });
  paramsRef.current = { temperature, energy, minerals, ph, running };

  const activePreset = useMemo(
    () => SOUP_PRESETS.find((p) => p.id === presetId) || null,
    [presetId]
  );

  // Qualitative prebiotic chemistry readouts derived honestly from slider regimes
  const chemistry = useMemo(() => {
    const tNorm = temperature;
    const amino = Math.max(
      0.08,
      Math.min(
        1,
        (energy / 100) * 0.55 + (minerals / 100) * 0.35 + (tNorm >= 50 && tNorm <= 95 ? 0.25 : -0.1)
      )
    );

    // Lipid vesicles thrive in moderate temps (30–75°C), mild alkalinity (7.2–9.0), and mineral flow
    const tempLipid = tNorm > 95 ? 0.15 : tNorm < 25 ? 0.4 : 1 - Math.abs(tNorm - 55) / 65;
    const phLipid = 1 - Math.min(1, Math.abs(ph - 8.2) / 3.8);
    const lipid = Math.max(0.06, Math.min(1, tempLipid * 0.55 + phLipid * 0.35 + (minerals / 100) * 0.2));

    // RNA polymers break down at very high heat (>85°C) or harsh UV (>80%)
    const rnaTempPenalty = tNorm > 82 ? (tNorm - 82) / 45 : 0;
    const rnaUvPenalty = energy > 75 ? (energy - 75) / 50 : 0;
    const rna = Math.max(
      0.05,
      Math.min(1, (minerals / 100) * 0.5 + (1 - Math.abs(ph - 7.5) / 3.8) * 0.35 + 0.25 - rnaTempPenalty - rnaUvPenalty)
    );

    // Phototrophy potential emerges when solar energy is moderate (25–70%) and water is temperate
    const photoTemp = tNorm > 80 ? 0.2 : 1 - Math.abs(tNorm - 42) / 60;
    const photoEnergy = 1 - Math.abs(energy - 46) / 62;
    const photo = Math.max(
      0.04,
      Math.min(1, photoTemp * 0.45 + photoEnergy * 0.4 + lipid * 0.25)
    );

    const statusFor = (val: number, highHeatWarning = false): string => {
      if (highHeatWarning && temperature > 96) return 'Denaturing';
      if (val >= 0.72) return 'Optimal';
      if (val >= 0.45) return 'Moderate';
      if (val >= 0.24) return 'Emerging';
      return 'Low';
    };

    const metrics: SynthMetric[] = [
      { name: 'Amino Acid Precursors', level: amino, status: statusFor(amino) },
      { name: 'Lipid Vesicle Membranes', level: lipid, status: statusFor(lipid, true) },
      { name: 'RNA Polymer Stability', level: rna, status: statusFor(rna, true) },
      { name: 'Phototrophic Readiness', level: photo, status: statusFor(photo, true) },
    ];

    let dynamicHeadline = 'Sub-optimal equilibrium';
    let dynamicReaction = 'CO₂ + H₂O + trace minerals ⇌ diluted solution';
    let dynamicNote =
      'Adjust ocean temperature, UV energy, hydrothermal flow, and pH to push simple gases toward vesicles and early light-harvesting protocells.';

    if (activePreset) {
      dynamicHeadline = activePreset.headline;
      dynamicReaction = activePreset.reaction;
      dynamicNote = activePreset.explanation;
    } else if (temperature > 96) {
      dynamicHeadline = 'Thermal breakdown exceeds synthesis';
      dynamicReaction = 'RNA polymers → cleaved nucleotides';
      dynamicNote =
        'Extreme heat accelerates raw gas chemistry but tears apart delicate RNA chains and fatty-acid spheres. Lower the temperature toward 40–70°C to stabilize protocells.';
    } else if (photo > 0.68 && lipid > 0.6) {
      dynamicHeadline = 'Pigment-bearing protocells forming';
      dynamicReaction = 'hν + H₂S/Fe²⁺ + vesicle → early proton gradient';
      dynamicNote =
        'Balanced sunlight, mild alkalinity, and steady minerals allow enclosed membranes to sustain light-driven chemistry—a direct bridge toward early phototrophs.';
    } else if (rna > 0.68) {
      dynamicHeadline = 'Mineral-templated RNA replication active';
      dynamicReaction = 'n(NMP) + FeS/clay pores → folded ribozymes';
      dynamicNote =
        'Rich hydrothermal minerals catalyze chain assembly while gentle UV and temperate water protect emerging genetic strands.';
    } else if (amino > 0.65) {
      dynamicHeadline = 'Active amino acid synthesis';
      dynamicReaction = 'CH₄ + NH₃ + HCN + energy → glycine & alanine';
      dynamicNote =
        'High spark or UV input continuously cracks atmospheric gases into organic building blocks accumulating inside coastal pools.';
    }

    return { metrics, amino, lipid, rna, photo, dynamicHeadline, dynamicReaction, dynamicNote };
  }, [temperature, energy, minerals, ph, activePreset]);

  const applyPreset = (id: string) => {
    const found = SOUP_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setTemperature(found.temperature);
    setEnergy(found.energy);
    setMinerals(found.minerals);
    setPh(found.ph);
  };

  const resetLab = () => {
    applyPreset('vent');
    setRunning(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 760;
    const height = 430;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const gases = ['CH₄', 'NH₃', 'H₂', 'H₂O', 'CO₂', 'HCN'];
    const particles: Particle[] = [];

    for (let i = 0; i < 68; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.25 - Math.random() * 0.55,
        r: 2.5 + Math.random() * 2.5,
        kind: 'gas',
        label: gases[i % gases.length],
        phase: Math.random() * Math.PI * 2,
      });
    }

    let frameId = 0;
    let time = 0;

    const tick = () => {
      const p = paramsRef.current;
      if (p.running) {
        time += 0.016;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric water tint reacting gently to pH & temperature
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      const warmTint = Math.round(((p.temperature - 20) / 100) * 24);
      grad.addColorStop(0, `rgba(${11 + warmTint}, 46, 54, 0.56)`);
      grad.addColorStop(0.65, `rgba(${10 + warmTint}, 36, 44, 0.72)`);
      grad.addColorStop(1, 'rgba(8, 22, 26, 0.88)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Gentle UV / sunlight rays descending from ocean surface
      const rayStrength = (p.energy / 100) * 0.16;
      if (rayStrength > 0.01) {
        for (let r = 0; r < 5; r++) {
          const rx = 110 + r * 145 + Math.sin(time * 0.6 + r) * 22;
          const rayGrad = ctx.createLinearGradient(rx, 0, rx + 50, height * 0.75);
          rayGrad.addColorStop(0, `rgba(220, 240, 232, ${rayStrength})`);
          rayGrad.addColorStop(1, 'rgba(220, 240, 232, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(rx - 18, 0);
          ctx.lineTo(rx + 28, 0);
          ctx.lineTo(rx + 100, height * 0.75);
          ctx.lineTo(rx - 10, height * 0.75);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Hydrothermal vent plumes at seabed
      const ventFlow = p.minerals / 100;
      const ventXs = [width * 0.28, width * 0.5, width * 0.72];
      for (const vx of ventXs) {
        const plumeH = 140 + ventFlow * 185;
        const pGrad = ctx.createRadialGradient(vx, height - 18, 8, vx, height - plumeH * 0.5, 58 + ventFlow * 34);
        pGrad.addColorStop(0, `rgba(226, 206, 168, ${0.14 + ventFlow * 0.2})`);
        pGrad.addColorStop(0.55, `rgba(128, 186, 178, ${0.06 + ventFlow * 0.08})`);
        pGrad.addColorStop(1, 'rgba(128, 186, 178, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.ellipse(vx, height - plumeH * 0.35, 36 + ventFlow * 26, plumeH * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mineral chimney silhouette
        ctx.fillStyle = 'rgba(22, 34, 34, 0.85)';
        ctx.beginPath();
        ctx.moveTo(vx - 26, height);
        ctx.lineTo(vx - 11, height - 42 - ventFlow * 22);
        ctx.lineTo(vx + 10, height - 38 - ventFlow * 22);
        ctx.lineTo(vx + 28, height);
        ctx.closePath();
        ctx.fill();
      }

      // Compute dynamic counts of emergent structures based on real sliders
      const targetLipids = Math.floor(
        Math.max(0, Math.min(10, (1 - Math.abs(p.temperature - 52) / 58) * (p.minerals / 100) * 11))
      );
      const targetRna = Math.floor(
        Math.max(0, Math.min(12, (p.temperature < 86 ? 1 : 0.2) * (p.minerals / 100) * 13))
      );
      const targetAmino = Math.floor((p.energy / 100) * 16 + (p.minerals / 100) * 6);
      const targetPhoto =
        p.temperature < 80 && p.energy >= 22 && p.energy <= 76 && p.ph >= 6.8 ? Math.floor((p.energy / 76) * 5) : 0;

      // Update & draw gas / amino particles
      const speedMul = p.running ? 0.5 + ((p.temperature - 20) / 100) * 1.45 : 0;

      particles.forEach((pt, idx) => {
        if (idx < targetAmino) {
          pt.kind = 'amino';
        } else {
          pt.kind = 'gas';
        }

        if (p.running) {
          pt.x += (pt.vx + Math.sin(time + pt.phase) * 0.28) * speedMul;
          pt.y += pt.vy * (0.5 + ventFlow * 0.9) * speedMul;
          if (pt.y < -16) {
            pt.y = height + 10;
            pt.x = Math.random() * width;
          }
          if (pt.x < -16) pt.x = width + 10;
          if (pt.x > width + 16) pt.x = -10;
        }

        if (pt.kind === 'amino') {
          ctx.fillStyle = 'rgba(232, 196, 128, 0.85)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(182, 214, 210, 0.42)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
          if (idx % 6 === 0) {
            ctx.font = '10px "IBM Plex Mono", monospace';
            ctx.fillStyle = 'rgba(220, 236, 233, 0.45)';
            ctx.fillText(pt.label, pt.x + 6, pt.y + 3);
          }
        }
      });

      // Draw RNA ribbon polymers (graceful undulating helices)
      for (let i = 0; i < targetRna; i++) {
        const bx = ((i * 97 + 60) % (width - 120)) + 60 + Math.sin(time * 0.55 + i) * 20;
        const by = 110 + ((i * 63) % 210) + Math.cos(time * 0.45 + i * 1.4) * 18;
        ctx.strokeStyle = 'rgba(235, 168, 120, 0.85)';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        for (let s = 0; s < 26; s += 2) {
          const sx = bx + s;
          const sy = by + Math.sin(time * 2.2 + i + s * 0.35) * 4.5;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Draw lipid vesicle protocells (double-ring hollow membranes)
      for (let i = 0; i < targetLipids; i++) {
        const cx = ((i * 119 + 85) % (width - 160)) + 80 + Math.sin(time * 0.35 + i * 1.7) * 24;
        const cy = 95 + ((i * 79) % 220) + Math.cos(time * 0.4 + i) * 16;
        const radius = 14 + (i % 3) * 5 + Math.sin(time * 1.2 + i) * 1.1;
        const isPhoto = i < targetPhoto;

        // Outer lipid bilayer ring
        ctx.strokeStyle = isPhoto ? 'rgba(116, 214, 178, 0.85)' : 'rgba(218, 236, 232, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = isPhoto ? 'rgba(116, 214, 178, 0.35)' : 'rgba(218, 236, 232, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 3.5, 0, Math.PI * 2);
        ctx.stroke();

        if (isPhoto) {
          // Early photosynthetic chlorophyll-like core
          ctx.fillStyle = 'rgba(54, 168, 128, 0.42)';
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Encapsulated tiny RNA dot
          ctx.fillStyle = 'rgba(235, 168, 120, 0.75)';
          ctx.beginPath();
          ctx.arc(cx + Math.sin(time + i) * 3, cy + Math.cos(time + i) * 2, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle lightning arc if high atmospheric energy (>70%)
      if (p.energy > 70 && p.running && Math.sin(time * 4.5) > 0.88) {
        const lx = width * (0.25 + ((Math.floor(time) * 37) % 50) / 100);
        ctx.strokeStyle = 'rgba(246, 249, 232, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx - 14, 34);
        ctx.lineTo(lx + 10, 62);
        ctx.lineTo(lx - 8, 96);
        ctx.stroke();
      }

      // Quiet canvas legend overlay (bottom left)
      ctx.font = '10.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = 'rgba(235, 242, 240, 0.72)';
      ctx.fillText(
        `TEMP ${p.temperature}°C  ·  pH ${p.ph.toFixed(1)}  ·  ${targetLipids} VESICLES  ·  ${targetPhoto} PHOTOCELLS`,
        16,
        height - 14
      );

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return (
    <section
      id="primordial-lab"
      aria-labelledby="lab-heading"
      className="bg-[#F6F7F5] dark:bg-[#091310]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5]">
              Primordial Soup Workbench · Reimagined from soup.html
            </p>
            <h1
              id="lab-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141B17] dark:text-[#E8F0EB]"
            >
              Simulate the prebiotic chemistry before the first plant cell
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
              Long before roses or ferns existed, Earth’s oceans assembled amino acids, RNA strands,
              and hollow lipid vesicles. Tune the early ocean below—or step through classic origins
              of life scenarios.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('abiogenesis-guide');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="w-fit rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#0F1E18] px-3.5 py-2 text-xs font-medium text-[#0F5E63] dark:text-[#58B0B5] hover:border-[#0F5E63] dark:hover:border-[#58B0B5] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Read Full Abiogenesis Guide ↓
          </button>
        </div>

        {/* Preset Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6">
          {SOUP_PRESETS.map((preset) => {
            const active = presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F5E63] dark:bg-[#4BA3A8] text-white dark:text-[#071616] border-[#0F5E63] dark:border-[#4BA3A8]'
                    : 'bg-white dark:bg-[#0F1E18] text-[#141B17] dark:text-[#E8F0EB] border-[#D7DDD8] dark:border-[#243E34] hover:border-[#0F5E63] dark:hover:border-[#58B0B5]'
                }`}
              >
                {preset.name}{' '}
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-white/80 dark:text-[#071616]/75' : 'text-[#505C55] dark:text-[#95ADA1]'
                  }`}
                >
                  {preset.ageLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-Zone Simulation Split */}
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 items-stretch">
          {/* Interactive Ocean Canvas Stage */}
          <div className="xl:col-span-8 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-md border border-[#1E3133] dark:border-[#27463B] bg-[#0B2226] min-h-[340px]">
              {!ventImgError && (
                <img
                  src={VENT_IMAGE}
                  alt="Ancient deep-sea alkaline hydrothermal vent chimneys"
                  referrerPolicy="no-referrer"
                  onError={() => setVentImgError(true)}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
              )}
              <canvas
                ref={canvasRef}
                className="relative z-10 block h-full w-full"
                aria-label="Live molecular simulation of early Earth hydrothermal vents, amino acids, RNA strands, and lipid vesicles"
              />
            </div>

            {/* Reaction Note Strip Below Stage */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] rounded-md p-5">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#141B17] dark:text-[#E8F0EB]">
                  {chemistry.dynamicHeadline}
                </p>
                <p className="mt-1 font-mono text-xs text-[#0F5E63] dark:text-[#58B0B5]">
                  {chemistry.dynamicReaction}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#505C55] dark:text-[#A2B8AC]">
                  {chemistry.dynamicNote}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-3 py-2 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] cursor-pointer"
                >
                  {running ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetLab}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-[#F6F7F5] dark:bg-[#13261F] px-3 py-2 text-xs font-medium text-[#141B17] dark:text-[#E8F0EB] hover:border-[#1B4D3E] dark:hover:border-[#4FB286] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Control & Synthesis Deck */}
          <div className="xl:col-span-4 flex flex-col justify-between gap-6 rounded-md border border-[#D7DDD8] dark:border-[#223A30] bg-white dark:bg-[#0F1E18] p-6">
            <div className="space-y-5">
              <h2 className="font-serif text-xl font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Ocean Parameters
              </h2>

              {/* Temperature */}
              <div>
                <div className="flex items-baseline justify-between text-xs mb-2">
                  <label htmlFor="slider-temp" className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    Ocean Temperature
                  </label>
                  <span className="font-mono tabular-nums text-[#505C55] dark:text-[#95ADA1]">
                    {temperature} °C
                  </span>
                </div>
                <input
                  id="slider-temp"
                  type="range"
                  min={20}
                  max={120}
                  step={1}
                  value={temperature}
                  onChange={(e) => {
                    setPresetId('');
                    setTemperature(Number(e.target.value));
                  }}
                  className="lab-slider"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#6B7670] dark:text-[#7E988C]">
                  <span>20°C Cool</span>
                  <span>65°C Warm</span>
                  <span>120°C Boiling</span>
                </div>
              </div>

              {/* UV & Lightning */}
              <div>
                <div className="flex items-baseline justify-between text-xs mb-2">
                  <label htmlFor="slider-energy" className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    UV & Lightning Energy
                  </label>
                  <span className="font-mono tabular-nums text-[#505C55] dark:text-[#95ADA1]">
                    {energy}%
                  </span>
                </div>
                <input
                  id="slider-energy"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={energy}
                  onChange={(e) => {
                    setPresetId('');
                    setEnergy(Number(e.target.value));
                  }}
                  className="lab-slider"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#6B7670] dark:text-[#7E988C]">
                  <span>0% Dark Sea</span>
                  <span>50% Sunlit</span>
                  <span>100% Storms</span>
                </div>
              </div>

              {/* Hydrothermal Mineral Flow */}
              <div>
                <div className="flex items-baseline justify-between text-xs mb-2">
                  <label htmlFor="slider-minerals" className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    Hydrothermal Mineral Flow
                  </label>
                  <span className="font-mono tabular-nums text-[#505C55] dark:text-[#95ADA1]">
                    {minerals}%
                  </span>
                </div>
                <input
                  id="slider-minerals"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={minerals}
                  onChange={(e) => {
                    setPresetId('');
                    setMinerals(Number(e.target.value));
                  }}
                  className="lab-slider"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#6B7670] dark:text-[#7E988C]">
                  <span>0% Quiet</span>
                  <span>50% Active</span>
                  <span>100% Dense</span>
                </div>
              </div>

              {/* Alkalinity pH */}
              <div>
                <div className="flex items-baseline justify-between text-xs mb-2">
                  <label htmlFor="slider-ph" className="font-medium text-[#141B17] dark:text-[#E8F0EB]">
                    Seawater Alkalinity (pH)
                  </label>
                  <span className="font-mono tabular-nums text-[#505C55] dark:text-[#95ADA1]">
                    pH {ph.toFixed(1)}
                  </span>
                </div>
                <input
                  id="slider-ph"
                  type="range"
                  min={4.0}
                  max={10.5}
                  step={0.1}
                  value={ph}
                  onChange={(e) => {
                    setPresetId('');
                    setPh(Number(e.target.value));
                  }}
                  className="lab-slider"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#6B7670] dark:text-[#7E988C]">
                  <span>4.0 Acidic</span>
                  <span>7.0 Neutral</span>
                  <span>10.5 Alkaline</span>
                </div>
              </div>
            </div>

            {/* Qualitative Outcome Bars */}
            <div className="pt-5 border-t border-[#E4E8E5] dark:border-[#223A30] space-y-3">
              <p className="text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
                Observed Chemical Regime
              </p>
              {chemistry.metrics.map((metric) => {
                const pct = Math.round(metric.level * 100);
                const isDenaturing = metric.status === 'Denaturing';
                return (
                  <div key={metric.name}>
                    <div className="flex items-baseline justify-between text-xs mb-1">
                      <span className="text-[#141B17] dark:text-[#E8F0EB]">{metric.name}</span>
                      <span
                        className={`font-medium ${
                          isDenaturing
                            ? 'text-[#B55A42] dark:text-[#E4886E]'
                            : metric.status === 'Optimal'
                            ? 'text-[#1B4D3E] dark:text-[#5EC295]'
                            : 'text-[#505C55] dark:text-[#95ADA1]'
                        }`}
                      >
                        {metric.status}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E8ECE9] dark:bg-[#1A3128] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isDenaturing
                            ? '#B55A42'
                            : metric.status === 'Optimal'
                            ? '#4FB286'
                            : '#4BA3A8',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
