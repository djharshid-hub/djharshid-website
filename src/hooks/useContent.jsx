import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase, DEFAULT_CONTENT } from '../lib/supabase'

const ContentContext = createContext(null)

const STORAGE_KEY = 'epk_content'

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_CONTENT, ...JSON.parse(raw) }
  } catch (_) {}
  return DEFAULT_CONTENT
}

function saveLocal(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch (_) {}
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadLocal)
  const [loading, setLoading] = useState(false)
  const [usingSupabase, setUsingSupabase] = useState(false)

  // Try to load from Supabase if configured
  useEffect(() => {
    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!url || !key) return

    setLoading(true)
    supabase.from('epk_content').select('*').eq('id', 1).single()
      .then(({ data, error }) => {
        if (!error && data?.content) {
          const merged = { ...DEFAULT_CONTENT, ...data.content }
          setContent(merged)
          setUsingSupabase(true)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const updateContent = useCallback(async (updates) => {
    const next = { ...content, ...updates }
    setContent(next)
    saveLocal(next)

    if (usingSupabase) {
      await supabase.from('epk_content').upsert({ id: 1, content: next })
    }
  }, [content, usingSupabase])

  return (
    <ContentContext.Provider value={{ content, updateContent, loading }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used inside ContentProvider')
  return ctx
}
