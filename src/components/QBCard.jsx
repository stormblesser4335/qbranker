import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { headshot } from '../data/quarterbacks.js'

function Headshot({ qb, size = 52 }) {
  const [failed, setFailed] = useState(false)
  const initials = qb.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(160deg, ${qb.color} 0%, ${qb.alt} 100%)`,
      }}
    >
      {failed ? (
        <span className="grid h-full w-full place-items-center text-sm font-bold text-white/90">
          {initials}
        </span>
      ) : (
        <img
          src={headshot(qb.id)}
          alt={qb.name}
          width={size}
          height={size}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          /* ESPN headshots are 350x254 with the head centred high; scale up and
             nudge down so every face lands in the same spot in the circle. */
          className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 scale-[1.35] object-cover object-top"
          style={{ transformOrigin: 'top center' }}
        />
      )}
    </div>
  )
}

export function CardFace({ qb, rank, dragging = false, floating = false }) {
  const inTop16 = rank <= 16

  return (
    <div
      className={[
        'card relative flex items-center gap-3 overflow-hidden rounded-2xl border pl-0 pr-3 py-2.5',
        'transition-shadow duration-200',
        floating
          ? 'border-white/25 bg-panel2 shadow-2xl shadow-black/60'
          : dragging
            ? 'border-transparent bg-panel2 opacity-40'
            : 'border-edge bg-panel',
      ].join(' ')}
    >
      {/* team colour spine */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ background: qb.color }}
      />

      <span
        className={[
          'ml-3 w-7 shrink-0 text-center text-[15px] font-bold tabular-nums',
          inTop16 ? 'text-heat2' : 'text-white/35',
        ].join(' ')}
      >
        {rank}
      </span>

      <Headshot qb={qb} />

      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold leading-tight">
          {qb.name}
        </div>
        <div className="mt-0.5 text-xs font-medium uppercase tracking-wide text-white/45">
          {qb.team}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-5 w-5 shrink-0 text-white/25"
        fill="currentColor"
      >
        <circle cx="7" cy="5" r="1.6" />
        <circle cx="13" cy="5" r="1.6" />
        <circle cx="7" cy="10" r="1.6" />
        <circle cx="13" cy="10" r="1.6" />
        <circle cx="7" cy="15" r="1.6" />
        <circle cx="13" cy="15" r="1.6" />
      </svg>
    </div>
  )
}

export default function SortableQB({ qb, rank }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: qb.id })

  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
        // The dragged card must sit above its neighbours as they slide past.
        zIndex: isDragging ? 1 : 0,
      }}
      className="list-none touch-manipulation"
      {...attributes}
      {...listeners}
    >
      <CardFace qb={qb} rank={rank} dragging={isDragging} />
    </li>
  )
}
