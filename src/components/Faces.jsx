import { useRef, useState } from 'react'
import { createFullPreset, createMoviesOnly } from '../utils/watchOrder.js'
import './Faces.css'

const SIZE = 512

function fileToPoster(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Not a valid image'))
      img.onload = () => {
        const side = Math.min(img.width, img.height)
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2
        const canvas = document.createElement('canvas')
        canvas.width = SIZE
        canvas.height = SIZE
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function Faces({
  faces,
  setFaces,
  presetId,
  setPresetId,
  setFacesForPreset,
  storageError,
  onBack,
}) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const fullCount = createFullPreset().length
  const moviesCount = createMoviesOnly().length
  const watchedCount = faces.filter((item) => item.watched).length
  const progress = faces.length ? Math.round((watchedCount / faces.length) * 100) : 0

  function loadPreset(id) {
    const next = id === 'movies' ? createMoviesOnly() : createFullPreset()
    setPresetId(id)
    setFacesForPreset(id, next)
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files || [])
    event.target.value = ''
    if (!files.length) return

    setError('')
    setBusy(true)
    try {
      const added = []
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue
        const src = await fileToPoster(file)
        added.push({ src })
      }
      if (!added.length) {
        setError('Please choose an image file.')
      } else {
        setPresetId('custom')
        setFacesForPreset('custom', (prev) => {
          const next = [...prev]
          added.forEach((item) => {
            next.push({
              id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              name: `Movie ${next.length + 1}`,
              type: 'Movie',
              year: 'My marathon',
              phase: 'Custom',
              watched: false,
              src: item.src,
            })
          })
          return next
        })
      }
    } catch {
      setError('Something went wrong reading that poster. Try another image.')
    } finally {
      setBusy(false)
    }
  }

  function toggleWatched(id) {
    setFaces((prev) => prev.map((item) => (
      item.id === id ? { ...item, watched: !item.watched } : item
    )))
  }

  function toggleAll() {
    const markWatched = watchedCount !== faces.length
    setFaces((prev) => prev.map((item) => ({ ...item, watched: markWatched })))
  }

  function rename(id, name) {
    setFaces((prev) => prev.map((item) => (item.id === id ? { ...item, name } : item)))
  }

  function remove(id) {
    setFaces((prev) => prev.filter((item) => item.id !== id))
  }

  function move(id, direction) {
    setFaces((prev) => {
      const index = prev.findIndex((item) => item.id === id)
      const target = index + direction
      if (index < 0 || target < 0 || target >= prev.length) return prev
      const next = [...prev]
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  return (
    <section className="screen faces">
      <div className="faces__header">
        <p className="faces__eyebrow">21-DAY DOOMSDAY CHALLENGE</p>
        <h2 className="faces__title">Choose Your Watch Order</h2>
        <p className="faces__subtitle">
          Follow the story in the order that matters for Avengers: Doomsday.
        </p>
      </div>

      <div className="faces__presets" aria-label="Watch list presets">
        <button
          className={`faces__preset ${presetId === 'full' ? 'is-active' : ''}`}
          onClick={() => loadPreset('full')}
        >
          <span className="faces__preset-icon">◆</span>
          <span>
            <strong>Movies + Series</strong>
            <small>{fullCount} entries · complete story</small>
          </span>
          <span className="faces__preset-arrow">→</span>
        </button>
        <button
          className={`faces__preset ${presetId === 'movies' ? 'is-active' : ''}`}
          onClick={() => loadPreset('movies')}
        >
          <span className="faces__preset-icon">▶</span>
          <span>
            <strong>Movies Only</strong>
            <small>{moviesCount} films · fast 21-day track</small>
          </span>
          <span className="faces__preset-arrow">→</span>
        </button>
      </div>

      <div className="faces__custom">
        <button
          className={`faces__custom-button ${presetId === 'custom' ? 'is-active' : ''}`}
          onClick={() => inputRef.current?.click()}
          disabled={busy}
        >
          <span>{busy ? 'Adding posters…' : '+ Upload Your Own Posters'}</span>
          <small>Upload in order — each photo becomes a checklist item</small>
        </button>
        <input
          ref={inputRef}
          className="faces__input"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
        />
      </div>

      {(error || storageError) && (
        <p className="faces__error" role="alert">{error || storageError}</p>
      )}

      {faces.length > 0 && (
        <div className="faces__progress">
          <div className="faces__progress-copy">
            <span>{watchedCount} watched</span>
            <strong>{progress}%</strong>
            <span>{faces.length - watchedCount} remaining</span>
          </div>
          <div className="faces__progress-track" aria-label={`${progress}% complete`}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <button
            className="faces__tick-all"
            type="button"
            onClick={toggleAll}
          >
            {watchedCount === faces.length ? 'Uncheck All' : '✓ Tick All'}
          </button>
        </div>
      )}

      {faces.length === 0 ? (
        <div className="faces__empty">
          <div className="faces__empty-icon" aria-hidden="true">▶</div>
          <h3>Build your marathon</h3>
          <p>Choose a preset or upload your own posters.</p>
        </div>
      ) : (
        <div className="faces__list">
          {faces.map((item, index) => {
            const firstRemaining = faces.findIndex((entry) => !entry.watched)
            const isNext = index === firstRemaining
            return (
              <article
                className={`faces__card ${item.watched ? 'is-watched' : ''} ${isNext ? 'is-next' : ''}`}
                key={item.id}
              >
                <button
                  className="faces__check"
                  onClick={() => toggleWatched(item.id)}
                  aria-label={item.watched ? `Mark ${item.name} unwatched` : `Mark ${item.name} watched`}
                  aria-pressed={item.watched}
                >
                  {item.watched ? '✓' : ''}
                </button>

                {item.src ? (
                  <img className="faces__thumb" src={item.src} alt="" />
                ) : (
                  <span className="faces__number">{String(index + 1).padStart(2, '0')}</span>
                )}

                <div className="faces__details">
                  {isNext && <span className="faces__next-label">NEXT UP</span>}
                  <input
                    className="faces__name"
                    type="text"
                    value={item.name}
                    maxLength={48}
                    aria-label={`Title for item ${index + 1}`}
                    onChange={(e) => rename(item.id, e.target.value)}
                    onBlur={(e) => {
                      if (!e.target.value.trim()) rename(item.id, `Movie ${index + 1}`)
                    }}
                  />
                  <p>
                    <span>{item.type}</span>
                    <span>•</span>
                    <span>{item.year}</span>
                    {item.phase && <span className="faces__phase">{item.phase}</span>}
                  </p>
                </div>

                <div className="faces__order-actions">
                  <button onClick={() => move(item.id, -1)} disabled={index === 0} aria-label="Move earlier">↑</button>
                  <button onClick={() => move(item.id, 1)} disabled={index === faces.length - 1} aria-label="Move later">↓</button>
                  {presetId === 'custom' && (
                    <button className="faces__remove" onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`}>×</button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      <div className="faces__footer">
        <button className="btn btn--ghost" onClick={onBack}>Back to Countdown</button>
      </div>
    </section>
  )
}
