import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const MAX_COMPARE = 4
const STORAGE_KEY = 'forgeline-compare'

interface CompareContextValue {
  ids: string[]
  toggle: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  isComparing: (id: string) => boolean
  isFull: boolean
}

const CompareContext = createContext<CompareContextValue | null>(null)

function getInitial(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(getInitial)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  }, [ids])

  const toggle = (id: string) =>
    setIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id)
      if (prev.length >= MAX_COMPARE) return prev
      return [...prev, id]
    })

  const remove = (id: string) => setIds((prev) => prev.filter((i) => i !== id))
  const clear = () => setIds([])
  const isComparing = (id: string) => ids.includes(id)

  return (
    <CompareContext.Provider value={{ ids, toggle, remove, clear, isComparing, isFull: ids.length >= MAX_COMPARE }}>
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used within CompareProvider')
  return ctx
}
