import { MessageCircle, RotateCcw } from 'lucide-react';
import { ContactWalkState } from './Contact';

interface PromenadeStageProps {
  walkState: ContactWalkState;
  senderName: string;
  onTriggerWalk: () => void;
  onResetWalk: () => void;
}

interface PedestrianSVGProps {
  accent?: string;
  waving?: boolean;
  walking?: boolean;
  facingLeft?: boolean;
  holdingEnvelope?: boolean;
  holdingBag?: boolean;
  scaleClass?: string;
}

function PedestrianSVG({
  accent = '#d4d4d8',
  waving = false,
  walking = true,
  facingLeft = false,
  holdingEnvelope = false,
  holdingBag = false,
  scaleClass = 'h-14 w-9',
}: PedestrianSVGProps) {
  return (
    <svg
      viewBox="0 0 28 46"
      className={`${scaleClass} overflow-visible ${walking ? 'walker-stride' : ''} ${
        waving ? 'walker-wave' : ''
      }`}
      style={{ transform: facingLeft ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <ellipse cx="14" cy="44" rx="7" ry="1.8" fill="rgba(0,0,0,0.45)" />

      <g className="torso-bob">
        <line
          x1="12"
          y1="24"
          x2="9"
          y2="42"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          className="leg-b"
          opacity="0.72"
        />
        <line
          x1="12"
          y1="24"
          x2="15"
          y2="42"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
          className="leg-a"
        />
        <line
          x1="12"
          y1="14"
          x2="8"
          y2="24"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          className="arm-b"
          opacity="0.72"
        />
        <line
          x1="12"
          y1="12"
          x2="12"
          y2="25"
          stroke={accent}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="12.5" cy="7" r="3.6" fill={accent} />

        {waving ? (
          <line
            x1="12"
            y1="14"
            x2="20"
            y2="7"
            stroke={accent}
            strokeWidth="2.1"
            strokeLinecap="round"
            className="wave-arm"
          />
        ) : (
          <line
            x1="12"
            y1="14"
            x2="17"
            y2="23"
            stroke={accent}
            strokeWidth="2.1"
            strokeLinecap="round"
            className="arm-a"
          />
        )}

        {holdingBag && (
          <rect
            x="15"
            y="22"
            width="5"
            height="6"
            rx="1"
            fill={accent}
            opacity="0.85"
          />
        )}

        {holdingEnvelope && (
          <g transform="translate(16, 17)">
            <rect
              x="0"
              y="0"
              width="8"
              height="6"
              rx="1"
              fill="#f5b971"
              stroke="#0b0b0d"
              strokeWidth="0.6"
            />
            <polyline points="0,0 4,3.5 8,0" fill="none" stroke="#0b0b0d" strokeWidth="0.7" />
          </g>
        )}
      </g>
    </svg>
  );
}

const AMBIENT_WALKERS = [
  { id: 'w1', dir: 'right', duration: '21s', delay: '-3s', opacity: 'opacity-35', accent: '#a1a1aa', scale: 'h-14 w-9', bag: true },
  { id: 'w2', dir: 'left', duration: '27s', delay: '-9s', opacity: 'opacity-25', accent: '#71717a', scale: 'h-12 w-8', bag: false },
  { id: 'w3', dir: 'right', duration: '17s', delay: '-11s', opacity: 'opacity-35', accent: '#d4d4d8', scale: 'h-14 w-9', bag: false },
  { id: 'w4', dir: 'left', duration: '23s', delay: '-16s', opacity: 'opacity-30', accent: '#e4e4e7', scale: 'h-[52px] w-8', bag: true },
  { id: 'w5', dir: 'right', duration: '30s', delay: '-6s', opacity: 'opacity-20', accent: '#71717a', scale: 'h-11 w-7', bag: false },
  { id: 'w6', dir: 'left', duration: '19s', delay: '-14s', opacity: 'opacity-30', accent: '#d97706', scale: 'h-14 w-9', bag: false },
  { id: 'w7', dir: 'right', duration: '25s', delay: '-19s', opacity: 'opacity-25', accent: '#a1a1aa', scale: 'h-12 w-8', bag: true },
];

export default function PromenadeStage({
  walkState,
  senderName,
  onTriggerWalk,
  onResetWalk,
}: PromenadeStageProps) {
  const isWalkingToMe = walkState === 'approaching';
  const hasArrived = walkState === 'arrived' || walkState === 'sent';
  const isZoomed = walkState !== 'idle';

  const visitorLeftPercent = walkState === 'idle' ? 12 : 70;

  const statusText =
    walkState === 'sent'
      ? `${senderName ? `${senderName} delivered` : 'Message delivered'} — Abhinav is waving back!`
      : walkState === 'arrived'
      ? 'Visitor reached Abhinav — ready to connect!'
      : walkState === 'approaching'
      ? 'Someone is walking over to say hello...'
      : 'People strolling by · Start typing below or click "Say Contact" to walk over';

  return (
    <div id="promenade" className="px-3 pt-4 md:px-6">
      <div className="editorial-section overflow-hidden p-5 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="editorial-label text-amber-400">Autumn Promenade</p>
            <p className="mt-1 text-xs text-zinc-400">{statusText}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onTriggerWalk}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-200 transition hover:bg-amber-400 hover:text-black"
            >
              <MessageCircle size={13} />
              <span>Say Contact</span>
            </button>
            {walkState !== 'idle' && (
              <button
                type="button"
                onClick={onResetWalk}
                aria-label="Reset walking animation"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:border-white/35 hover:text-white"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Street / Sidewalk Stage with Smooth Contact Zoom-In */}
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#121217] via-[#15151b] to-[#0b0b0e]">
          <div
            className={`relative h-full w-full transition-transform duration-[1400ms] ease-out ${
              isZoomed ? 'scale-[1.24]' : 'scale-100'
            }`}
            style={{ transformOrigin: '80% 78%' }}
          >
            {/* Distant skyline / trees silhouettes */}
            <div className="pointer-events-none absolute inset-x-0 bottom-9 flex items-end justify-around opacity-25">
              <div className="h-14 w-10 rounded-t-md bg-zinc-700" />
              <div className="h-20 w-12 rounded-t-md bg-zinc-600" />
              <div className="h-10 w-14 rounded-t-full bg-zinc-700" />
              <div className="h-24 w-12 rounded-t-md bg-zinc-700" />
              <div className="h-12 w-12 rounded-t-full bg-zinc-600" />
              <div className="h-16 w-10 rounded-t-md bg-zinc-700" />
            </div>

            {/* Warm Autumn Streetlamps */}
            <div className="pointer-events-none absolute bottom-9 left-[18%] flex flex-col items-center">
              <div className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_24px_8px_rgba(245,185,113,0.35)]" />
              <div className="h-20 w-[2px] bg-zinc-600/70" />
            </div>
            <div className="pointer-events-none absolute bottom-9 left-[50%] flex flex-col items-center opacity-70">
              <div className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_18px_6px_rgba(245,185,113,0.28)]" />
              <div className="h-16 w-[2px] bg-zinc-600/60" />
            </div>
            <div className="pointer-events-none absolute bottom-9 left-[83%] flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_32px_12px_rgba(245,185,113,0.48)]" />
              <div className="h-24 w-[2px] bg-zinc-500/80" />
            </div>

            {/* Ambient Pedestrians Strolling */}
            {AMBIENT_WALKERS.map((walker) => (
              <div
                key={walker.id}
                className={`pointer-events-none absolute bottom-9 left-0 w-full ${walker.opacity}`}
                style={{
                  animation: `${
                    walker.dir === 'right' ? 'strollRight' : 'strollLeft'
                  } ${walker.duration} linear infinite`,
                  animationDelay: walker.delay,
                }}
              >
                <PedestrianSVG
                  accent={walker.accent}
                  walking
                  facingLeft={walker.dir === 'left'}
                  holdingBag={walker.bag}
                  scaleClass={walker.scale}
                />
              </div>
            ))}

            {/* Dedicated Visitor Character (walks toward Abhinav on Contact, no "Contacting" label) */}
            <div
              className="absolute bottom-9 z-10 flex flex-col items-center transition-[left] duration-[2200ms] ease-in-out"
              style={{ left: `${visitorLeftPercent}%`, transform: 'translateX(-50%)' }}
            >
              {walkState !== 'idle' && (
                <div className="mb-1 whitespace-nowrap rounded-full border border-amber-300/40 bg-black/80 px-2.5 py-0.5 text-[10px] font-medium text-amber-200 shadow-lg">
                  {walkState === 'sent'
                    ? 'Message sent!'
                    : walkState === 'arrived'
                    ? 'Hi Abhinav!'
                    : 'Heading over...'}
                </div>
              )}

              <PedestrianSVG
                accent="#f5b971"
                walking={walkState === 'idle' || isWalkingToMe}
                waving={hasArrived}
                holdingEnvelope={walkState !== 'idle'}
              />
            </div>

            {/* "Me" (Abhinav) waiting on the right side */}
            <div
              className="absolute bottom-9 z-10 flex flex-col items-center"
              style={{ left: '84%', transform: 'translateX(-50%)' }}
            >
              {hasArrived && (
                <div className="mb-1 whitespace-nowrap rounded-full border border-emerald-400/40 bg-black/85 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 shadow-lg">
                  {walkState === 'sent' ? 'Got it, thanks!' : "Let's talk!"}
                </div>
              )}

              <PedestrianSVG accent="#ffffff" walking={false} waving={hasArrived} facingLeft />

              <span className="mt-0.5 rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
                Abhinav (Me)
              </span>
            </div>

            {/* Sidewalk pavement + scattered fallen autumn leaves */}
            <div className="absolute inset-x-0 bottom-0 h-9 border-t border-white/15 bg-gradient-to-b from-zinc-900 to-black">
              <div className="flex h-full items-center justify-around px-6 opacity-55">
                <span className="h-1 w-2.5 rotate-12 rounded-full bg-amber-500/70" />
                <span className="h-1 w-2 -rotate-45 rounded-full bg-orange-600/70" />
                <span className="h-1 w-3 rotate-6 rounded-full bg-amber-400/60" />
                <span className="h-1 w-2 rotate-45 rounded-full bg-red-600/70" />
                <span className="h-1 w-2.5 -rotate-12 rounded-full bg-amber-500/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
