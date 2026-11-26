import { useEffect, useState } from 'react'
import Countdown from './components/Countdown.jsx'
import Faces from './components/Faces.jsx'
import Settings from './components/Settings.jsx'
import { DEFAULT_TARGET, isValidDate } from './utils/time.js'
import { createFullPreset, createMoviesOnly } from './utils/watchOrder.js'

const KEYS = {
  target: 'doomsday.targetDate',
  faces: 'doomsday.faces',
  watchLists: 'doomsday.watchLists',
  preset: 'doomsday.preset',
  dark: 'doomsday.darkMode',
}

function loadTarget() {
  try {
    const saved = localStorage.getItem(KEYS.target)
    if (saved && isValidDate(saved)) return saved
  } catch {
    /* ignore */
  }
  return DEFAULT_TARGET
}

function loadFaces() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS.faces) || '[]')
    if (Array.isArray(saved)) return saved
  } catch {
    /* ignore */
  }
  return []
}

function loadDark() {
  try {
    const saved = localStorage.getItem(KEYS.dark)
    if (saved === 'false') return false
  } catch {
    /* ignore */
  }
  return true
}

function loadWatchLists() {
  const defaults = {
    full: createFullPreset(),
    movies: createMoviesOnly(),
    custom: loadFaces(),
  }
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS.watchLists) || 'null')
    if (saved && typeof saved === 'object') {
      return {
        full: Array.isArray(saved.full) ? saved.full : defaults.full,
        movies: Array.isArray(saved.movies) ? saved.movies : defaults.movies,
        custom: Array.isArray(saved.custom) ? saved.custom : defaults.custom,
      }
    }
  } catch {
    /* ignore */
  }
  return defaults
}

function loadPreset() {
  try {
    const saved = localStorage.getItem(KEYS.preset)
    if (['full', 'movies', 'custom'].includes(saved)) return saved
  } catch {
    /* ignore */
  }
  return 'full'
}

const TABS = [
  { id: 'countdown', label: 'Countdown', icon: '⏳' },
  { id: 'faces', label: 'Movies', icon: '🎬' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
]

export default function App() {
  const [screen, setScreen] = useState('countdown')
  const [targetDate, setTargetDate] = useState(loadTarget)
  const [watchLists, setWatchLists] = useState(loadWatchLists)
  const [presetId, setPresetId] = useState(loadPreset)
  const faces = watchLists[presetId] || []
  const setFacesForPreset = (id, updater) => {
    setWatchLists((prev) => ({
      ...prev,
      [id]: typeof updater === 'function' ? updater(prev[id] || []) : updater,
    }))
  }
  const setFaces = (updater) => setFacesForPreset(presetId, updater)
  const [darkMode, setDarkMode] = useState(loadDark)
  const [storageError, setStorageError] = useState('')

  // Persist target date
  useEffect(() => {
    try {
      localStorage.setItem(KEYS.target, targetDate)
    } catch {
      /* ignore */
    }
  }, [targetDate])

  // Persist theme and apply body class
  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode)
    try {
      localStorage.setItem(KEYS.dark, String(darkMode))
    } catch {
      /* ignore */
    }
  }, [darkMode])

  // Persist all watch lists and checklist progress
  useEffect(() => {
    try {
      localStorage.setItem(KEYS.watchLists, JSON.stringify(watchLists))
      localStorage.setItem(KEYS.preset, presetId)
      localStorage.setItem(KEYS.faces, JSON.stringify(faces))
      setStorageError('')
    } catch {
      setStorageError('Storage is full. Remove an item or poster to save new changes.')
    }
  }, [watchLists, presetId])

  // Scroll to top on screen change
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [screen])

  return (
    <div className="app">
      <header className="topnav">
        <div className="topnav__brand">
          <span className="topnav__small">AVENGERS:</span>
          <span className="topnav__big">DOOMSDAY</span>
        </div>
        <nav className="topnav__links" aria-label="Main">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`topnav__link ${screen === tab.id ? 'is-active' : ''}`}
              onClick={() => setScreen(tab.id)}
              aria-current={screen === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="main">
        {screen === 'countdown' && (
          <Countdown
            targetDate={targetDate}
            faces={faces}
            onAddParty={() => setScreen('faces')}
          />
        )}
        {screen === 'faces' && (
          <Faces
            faces={faces}
            setFaces={setFaces}
            presetId={presetId}
            setPresetId={setPresetId}
            setFacesForPreset={setFacesForPreset}
            storageError={storageError}
            onBack={() => setScreen('countdown')}
          />
        )}
        {screen === 'settings' && (
          <Settings
            targetDate={targetDate}
            darkMode={darkMode}
            onSaveTarget={(value) => {
              setTargetDate(value)
              setScreen('countdown')
            }}
            onToggleTheme={() => setDarkMode((d) => !d)}
            onClearFaces={() => setFaces([])}
          />
        )}
      </main>

      <footer className="footer">Built by Peter K · Made for fans · Not affiliated with Marvel</footer>

      <nav className="bottomnav" aria-label="Main">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`bottomnav__item ${screen === tab.id ? 'is-active' : ''}`}
            onClick={() => setScreen(tab.id)}
            aria-current={screen === tab.id ? 'page' : undefined}
          >
            <span className="bottomnav__icon" aria-hidden="true">{tab.icon}</span>
            <span className="bottomnav__label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
