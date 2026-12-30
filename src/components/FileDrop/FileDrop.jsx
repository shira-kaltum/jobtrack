import { useRef, useState } from 'react'
import ReadingLine from '../ReadingLine/ReadingLine.jsx'
import './FileDrop.css'

// The kinds of files that can come in, by name or type
function fileKind(file) {
  const name = file.name.toLowerCase()
  if (file.type === 'application/pdf' || name.endsWith('.pdf')) return 'pdf'
  if (file.type.startsWith('image/')) return 'image'
  if (/\.(docx?|rtf)$/.test(name) || file.type.includes('word')) return 'word'
  return null
}

const KIND_LABELS = { pdf: 'PDF', image: 'תמונה', word: 'Word' }

function sizeText(bytes) {
  if (bytes < 1024) return `${bytes} בתים`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/**
 * "להעלות קובץ": drag a file here, or click and choose one (PDF, an image, a screenshot or Word).
 * A screenshot can also be pasted straight in with Ctrl+V (the page listens for it).
 * After the choice: the file's name, an icon of its kind and an X. While the (dummy) AI reads it,
 * a scan line passes over it. DUMMY: the file is not uploaded or saved anywhere.
 * file: { name, size, kind } or null. onFile({ name, size, kind }); onClear().
 */
export default function FileDrop({ file, onFile, onClear, loading = false }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)
  const [wrong, setWrong] = useState(false)

  function take(list) {
    const chosen = list?.[0]
    if (!chosen) return
    if (!fileKind(chosen)) {
      setWrong(true)
      return
    }
    setWrong(false)
    onFile({ name: chosen.name, size: chosen.size, kind: fileKind(chosen) })
  }

  if (file) {
    return (
      <div className="file-chosen">
        <FileIcon kind={file.kind} />
        <span className="file-chosen-text">
          <span className="file-chosen-name">{file.name}</span>
          <span className="file-chosen-meta">
            {KIND_LABELS[file.kind]} · {sizeText(file.size)}
          </span>
        </span>
        <button type="button" className="file-chosen-clear" onClick={onClear} disabled={loading} aria-label={`הסרת ${file.name}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6 L18 18 M18 6 L6 18" />
          </svg>
        </button>
        {loading && <ReadingLine />}
      </div>
    )
  }

  return (
    <div
      className={`file-drop ${over ? 'is-over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        take(e.dataTransfer.files)
      }}
    >
      <p className="file-drop-title">גררי לכאן קובץ</p>
      <button type="button" className="file-drop-button" onClick={() => inputRef.current?.click()}>
        או בחירת קובץ
      </button>
      <p className="file-drop-hint">PDF, תמונה, צילום מסך או Word. צילום מסך אפשר גם להדביק עם Ctrl+V.</p>
      {wrong && (
        <p className="file-drop-error" role="alert">
          אפשר להעלות PDF, תמונה או Word.
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        className="visually-hidden"
        tabIndex={-1}
        aria-hidden="true"
        accept=".pdf,.doc,.docx,image/*"
        onChange={(e) => {
          take(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}

/* A small page in her line, in a color by kind: PDF coral, an image lilac with a mountain, Word blue */
function FileIcon({ kind }) {
  return (
    <svg className={`file-icon is-${kind}`} viewBox="0 0 32 40" aria-hidden="true" focusable="false">
      <path className="file-icon-page" d="M4 2 H21 L28 9 V38 H4 Z" />
      <path className="file-icon-line" d="M21 2 V9 H28" />
      {kind === 'image' ? (
        <path className="file-icon-line" d="M8 31 L14 22 L18 27 L21 24 L25 31 Z M11 16 A2 2 0 1 0 11.01 16" />
      ) : (
        <path className="file-icon-line" d="M9 17 H23 M9 22 H23 M9 27 H19" />
      )}
    </svg>
  )
}
