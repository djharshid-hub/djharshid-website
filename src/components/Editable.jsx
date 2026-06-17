import { useRef, useEffect } from 'react'
import { useAdmin } from '../hooks/useAdmin'
import { useContent } from '../hooks/useContent'

/**
 * Editable – inline content-editable wrapper.
 * 
 * Props:
 *   field      – key in content store
 *   tag        – HTML tag to render (default 'span')
 *   style      – extra styles
 *   className  – extra classes
 *   multiline  – allow newlines (textarea-like)
 */
export default function Editable({ field, tag: Tag = 'span', style, className = '', multiline = false, children }) {
  const { isAdmin } = useAdmin()
  const { content, updateContent } = useContent()
  const ref = useRef(null)
  const value = content[field] ?? (children ?? '')

  // Keep DOM in sync when content changes from outside
  useEffect(() => {
    if (ref.current && document.activeElement !== ref.current) {
      ref.current.textContent = value
    }
  }, [value])

  const onBlur = () => {
    const newVal = ref.current?.textContent ?? ''
    if (newVal !== value) updateContent({ [field]: newVal })
  }

  const onKeyDown = (e) => {
    if (!multiline && e.key === 'Enter') { e.preventDefault(); ref.current?.blur() }
    if (e.key === 'Escape') { ref.current.textContent = value; ref.current?.blur() }
  }

  if (!isAdmin) {
    return <Tag style={style} className={className}>{value}</Tag>
  }

  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      style={{ ...style, position: 'relative' }}
      className={`editable ${className}`}
      data-field={field}
      title={`Edit: ${field}`}
    >
      {value}
      <span className="edit-hint">✏ {field}</span>
    </Tag>
  )
}
