import { useState } from 'react'
import { headshot } from '../data/quarterbacks.js'
import {
  RINGER_POD,
  POD_COMPLETE,
  POD_MISSING,
  OUTSIDE_TOP_20,
  HONORABLE_MENTIONS,
} from '../data/ringerPod.js'

const SUFFIXES = new Set(['Jr.', 'Sr.', 'II', 'III', 'IV'])

export function shortName(name) {
  const parts = name.split(' ')
  const last = parts[parts.length - 1]
  if (SUFFIXES.has(last) && parts.length > 2) {
    return `${parts[parts.length - 2]} ${last}`
  }
  return last
}

const TONE = {
  match: {
    ring: 'border-emerald-400/60 bg-emerald-400/10',
    dot: 'bg-emerald-400',
    label: 'text-emerald-300',
  },
  mine: {
    ring: 'border-amber-400/60 bg-amber-400/10',
    dot: 'bg-amber-400',
    label: 'text-amber-300',
  },
  theirs: {
    ring: 'border-violet-400/60 bg-violet-400/10',
    dot: 'bg-violet-400',
    label: 'text-violet-300',
  },
  unknown: {
    ring: 'border-white/10 bg-white/[0.03]',
    dot: 'bg-white/20',
    label: 'text-white/40',
  },
}

function MiniFace({ id, color = '#333', name = '?' }) {
  const [failed, setFailed] = useState(false)
  if (!id || failed) {
    return (
      <div
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white/70"
        style={{ background: color }}
      >
        {name === '?' ? '?' : name.slice(0, 1)}
      </div>
    )
  }
  return (
    <div
      className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full"
      style={{ background: color }}
    >
      <img
        src={headshot(id)}
        alt=""
        draggable={false}
        onError={() => setFailed(true)}
        className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 scale-[1.35]"
        style={{ transformOrigin: 'top center' }}
      />
    </div>
  )
}

function Row({ rank, name, team, id, color, tone, clue }) {
  const t = TONE[tone]
  return (
    <li
      className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 ${t.ring}`}
    >
      <span className="w-4 shrink-0 text-center text-[11px] font-bold tabular-nums text-white/45">
        {rank}
      </span>
      <MiniFace id={id} color={color} name={name || '?'} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px] font-semibold leading-tight">
          {name ? shortName(name) : 'Not yet filled in'}
        </div>
        <div className="truncate text-[10px] uppercase tracking-wide text-white/40">
          {team || clue || 'unknown'}
        </div>
      </div>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
    </li>
  )
}

export default function Reveal({ ranked, onBack }) {
  const mine = ranked.slice(0, 16)
  const mineNames = new Set(mine.map((q) => q.name))
  const theirNames = new Set(RINGER_POD.filter((e) => e.name).map((e) => e.name))

  const byName = new Map(ranked.map((q) => [q.name, q]))

  const matches = mine.filter((q) => theirNames.has(q.name))
  const onlyMine = mine.filter((q) => !theirNames.has(q.name))
  const onlyTheirs = RINGER_POD.filter((e) => e.name && !mineNames.has(e.name))

  return (
    <div className="rise-in px-4 pb-28">
      <div className="pt-5 pb-4 text-center">
        <h2 className="text-2xl font-black tracking-tight">The Reveal</h2>
        <p className="mt-1 text-[13px] leading-snug text-white/50">
          Your Top 16 against the Ringer Fantasy Football Pod QB Hotness
          Rankings
        </p>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        {[
          ['Agreed', matches.length, 'text-emerald-300'],
          ['Only yours', onlyMine.length, 'text-amber-300'],
          ['Only theirs', onlyTheirs.length, 'text-violet-300'],
        ].map(([label, n, cls]) => (
          <div
            key={label}
            className="rounded-xl border border-edge bg-panel px-2 py-2.5 text-center"
          >
            <div className={`text-xl font-black tabular-nums ${cls}`}>{n}</div>
            <div className="mt-0.5 text-[10px] uppercase tracking-wide text-white/40">
              {label}
            </div>
          </div>
        ))}
      </div>

      {!POD_COMPLETE && (
        <p className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-[12px] leading-snug text-amber-200/90">
          {POD_MISSING} of the pod&rsquo;s 16 slots are still blank. The show
          revealed them on air only, so those ranks are unconfirmed and are left
          out of the comparison.
        </p>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <h3 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-widest text-white/45">
            Your Top 16
          </h3>
          <ul className="flex flex-col gap-1.5">
            {mine.map((q, i) => (
              <Row
                key={q.id}
                rank={i + 1}
                name={q.name}
                team={q.team}
                id={q.id}
                color={q.color}
                tone={theirNames.has(q.name) ? 'match' : 'mine'}
              />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-widest text-white/45">
            Ringer Pod
          </h3>
          <ul className="flex flex-col gap-1.5">
            {RINGER_POD.map((e) => {
              const q = e.name ? byName.get(e.name) : null
              return (
                <Row
                  key={e.rank}
                  rank={e.rank}
                  name={e.name}
                  team={e.team}
                  id={e.id}
                  color={q?.color ?? '#2b2b3c'}
                  clue={e.clue}
                  tone={
                    !e.name
                      ? 'unknown'
                      : mineNames.has(e.name)
                        ? 'match'
                        : 'theirs'
                  }
                />
              )
            })}
          </ul>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Bucket
          title="You both had them"
          tone="match"
          names={matches.map((q) => q.name)}
        />
        <Bucket
          title="Only in your Top 16"
          tone="mine"
          names={onlyMine.map((q) => q.name)}
        />
        <Bucket
          title="Only in the Ringer Pod's Top 16"
          tone="theirs"
          names={onlyTheirs.map((e) => e.name)}
        />
      </div>

      <div className="mt-6 rounded-2xl border border-edge bg-panel p-3">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/45">
          Also mentioned on the show
        </h4>
        <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
          <span className="text-white/40">Outside the top 20: </span>
          {OUTSIDE_TOP_20.join(', ')}.
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/60">
          <span className="text-white/40">Honorable mentions: </span>
          {HONORABLE_MENTIONS.join(', ')}.
        </p>
      </div>

      <button
        onClick={onBack}
        className="mt-6 w-full rounded-2xl border border-edge bg-panel2 py-3.5 text-[15px] font-semibold active:scale-[0.99]"
      >
        Back to my ranking
      </button>
    </div>
  )
}

function Bucket({ title, tone, names }) {
  const t = TONE[tone]
  return (
    <div className="rounded-2xl border border-edge bg-panel p-3">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${t.dot}`} />
        <h4 className={`text-[11px] font-bold uppercase tracking-widest ${t.label}`}>
          {title}
        </h4>
        <span className="ml-auto text-[11px] tabular-nums text-white/35">
          {names.length}
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-white/70">
        {names.length ? names.join(', ') : 'None'}
      </p>
    </div>
  )
}
