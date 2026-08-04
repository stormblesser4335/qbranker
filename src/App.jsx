import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  restrictToVerticalAxis,
  restrictToWindowEdges,
} from '@dnd-kit/modifiers'
import { QUARTERBACKS } from './data/quarterbacks.js'
import SortableQB, { CardFace } from './components/QBCard.jsx'
import Reveal from './components/Reveal.jsx'

const STORE = 'qb-hotness-2026:v1'
const DEFAULT_IDS = QUARTERBACKS.map((q) => q.id)
const BY_ID = new Map(QUARTERBACKS.map((q) => [q.id, q]))

function isValidOrder(ids) {
  return (
    Array.isArray(ids) &&
    ids.length === DEFAULT_IDS.length &&
    new Set(ids).size === DEFAULT_IDS.length &&
    ids.every((id) => BY_ID.has(id))
  )
}

function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE))
    if (isValidOrder(saved)) return saved
  } catch {
    // Corrupt or unavailable storage just falls back to the default order.
  }
  return DEFAULT_IDS
}

function shuffled(ids) {
  const a = [...ids]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function App() {
  const [order, setOrder] = useState(loadOrder)
  const [activeId, setActiveId] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(order))
    } catch {
      // Private mode can refuse writes; ranking still works for this session.
    }
  }, [order])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1900)
    return () => clearTimeout(t)
  }, [toast])

  const ranked = useMemo(() => order.map((id) => BY_ID.get(id)), [order])

  const sensors = useSensors(
    // Mouse needs a small threshold so a click is not read as a drag.
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // Touch needs a short hold, otherwise a vertical swipe would drag a card
    // instead of scrolling the list.
    useSensor(TouchSensor, {
      activationConstraint: { delay: 140, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const onDragEnd = useCallback(({ active, over }) => {
    setActiveId(null)
    if (!over || active.id === over.id) return
    setOrder((prev) => {
      const from = prev.indexOf(active.id)
      const to = prev.indexOf(over.id)
      return arrayMove(prev, from, to)
    })
    if (navigator.vibrate) navigator.vibrate(8)
  }, [])

  const copyResults = useCallback(async () => {
    const text = [
      'QB Hotness Rankings 2026',
      ...ranked.map((q, i) => `${i + 1}. ${q.name} (${q.team})`),
      '',
      'Ranked at stormblesser4335.github.io/qbranker',
    ].join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setToast('Copied all 32')
    } catch {
      // Older iOS Safari rejects the async clipboard outside a user gesture.
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      setToast(ok ? 'Copied all 32' : 'Copy failed')
    }
  }, [ranked])

  const activeQB = activeId ? BY_ID.get(activeId) : null
  const activeRank = activeId ? order.indexOf(activeId) + 1 : 0

  if (revealed) {
    return (
      <main className="mx-auto min-h-dvh w-full max-w-lg">
        <Reveal ranked={ranked} onBack={() => setRevealed(false)} />
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg">
      <header className="px-4 pt-6 pb-4">
        <h1 className="text-[26px] font-black leading-none tracking-tight">
          QB Hotness
          <span className="bg-gradient-to-r from-heat to-heat2 bg-clip-text text-transparent">
            {' '}
            Rankings
          </span>
        </h1>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[26px] font-black leading-none tracking-tight text-white/15">
            2026
          </span>
          <span className="text-[13px] text-white/50">
            All 32 projected starters
          </span>
        </div>
        <p className="mt-3 text-[13px] leading-snug text-white/45">
          Press and hold a card, then drag to reorder. Your Top 16 is what gets
          compared.
        </p>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
        onDragStart={({ active }) => setActiveId(active.id)}
        onDragCancel={() => setActiveId(null)}
        onDragEnd={onDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ul className="flex flex-col gap-2 px-4 pb-4">
            {ranked.map((qb, i) => (
              <Fragment key={qb.id}>
                <SortableQB qb={qb} rank={i + 1} />
                {i === 15 && (
                  <li
                    aria-hidden="true"
                    className="my-1 flex list-none items-center gap-3"
                  >
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-heat/50" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-heat/80">
                      Top 16 cutoff
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-heat/50" />
                  </li>
                )}
              </Fragment>
            ))}
          </ul>
        </SortableContext>

        <DragOverlay dropAnimation={{ duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>
          {activeQB ? (
            <div className="scale-[1.03]">
              <CardFace qb={activeQB} rank={activeRank} floating />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* spacer so the last card clears the fixed action bar */}
      <div className="h-40" />

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-36 z-30 flex justify-center">
          <span className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black shadow-lg">
            {toast}
          </span>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-edge bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-lg px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-3 gap-2">
            <SmallButton onClick={() => setOrder((o) => shuffled(o))}>
              Shuffle
            </SmallButton>
            <SmallButton onClick={() => setOrder(DEFAULT_IDS)}>
              Reset
            </SmallButton>
            <SmallButton onClick={copyResults}>Copy</SmallButton>
          </div>
          <button
            onClick={() => {
              setRevealed(true)
              window.scrollTo({ top: 0 })
            }}
            className="mt-2 w-full rounded-2xl bg-gradient-to-r from-heat to-heat2 py-3.5 text-[15px] font-black tracking-wide text-black transition-transform active:scale-[0.99]"
          >
            Reveal Results
          </button>
        </div>
      </div>
    </main>
  )
}

function SmallButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl border border-edge bg-panel py-2.5 text-[13px] font-semibold text-white/85 transition-transform active:scale-[0.97]"
    >
      {children}
    </button>
  )
}
