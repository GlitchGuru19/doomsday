import { useState } from 'react'
import './Settings.css'

export default function Settings({
  darkMode,
  onToggleTheme,
  onClearFaces,
}) {
  const [confirming, setConfirming] = useState(false)

  function handleClear() {
    onClearFaces()
    setConfirming(false)
  }

  return (
    <section className="screen settings">
      <h2 className="settings__title">Settings</h2>

      {/* Appearance */}
      <div className="settings__card">
        <h3 className="settings__heading">Appearance</h3>
        <div className="settings__row">
          <div>
            <p className="settings__row-title">{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
            <p className="settings__help">Switch between dark and light themes.</p>
          </div>
          <button
            className={`settings__toggle ${darkMode ? 'is-on' : ''}`}
            role="switch"
            aria-checked={darkMode}
            aria-label="Toggle dark mode"
            onClick={onToggleTheme}
          >
            <span className="settings__knob" />
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="settings__card settings__card--danger">
        <h3 className="settings__heading settings__heading--danger">Danger Zone</h3>
        {!confirming ? (
          <button className="btn btn--danger" onClick={() => setConfirming(true)}>
            Clear All Movies
          </button>
        ) : (
          <div className="settings__confirm">
            <p>Remove every movie poster? This cannot be undone.</p>
            <div className="settings__actions">
              <button className="btn btn--danger" onClick={handleClear}>
                Yes, clear all
              </button>
              <button className="btn btn--ghost" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
