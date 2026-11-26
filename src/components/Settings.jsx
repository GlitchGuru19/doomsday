import { useState } from 'react'
import { DEFAULT_TARGET, isValidDate } from '../utils/time.js'
import './Settings.css'

export default function Settings({
  targetDate,
  darkMode,
  onSaveTarget,
  onToggleTheme,
  onClearFaces,
}) {
  const [draft, setDraft] = useState(targetDate)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)

  function handleSave() {
    const value = draft.trim()
    if (!isValidDate(value)) {
      setError(
        'Invalid date. Use a format like 2026-12-18T00:00:00-05:00 (YYYY-MM-DDTHH:MM:SS±HH:MM).'
      )
      return
    }
    setError('')
    onSaveTarget(value)
  }

  function handleReset() {
    setDraft(DEFAULT_TARGET)
    setError('')
    onSaveTarget(DEFAULT_TARGET)
  }

  function handleClear() {
    onClearFaces()
    setConfirming(false)
  }

  return (
    <section className="screen settings">
      <h2 className="settings__title">Settings</h2>

      {/* Target date */}
      <div className="settings__card">
        <h3 className="settings__heading">Target Date &amp; Time</h3>
        <label className="settings__label" htmlFor="target-date">
          Countdown target
        </label>
        <input
          id="target-date"
          className={`settings__input ${error ? 'has-error' : ''}`}
          type="text"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value)
            if (error) setError('')
          }}
          placeholder={DEFAULT_TARGET}
          spellCheck={false}
          autoComplete="off"
        />
        <p className="settings__help">
          Use this to match the YouTube countdown exactly. If YouTube says midnight ET use
          -05:00. If you are in Lusaka, Zambia use +02:00 like 2026-12-18T00:00:00+02:00
        </p>
        {error && (
          <p className="settings__error" role="alert">
            {error}
          </p>
        )}
        <div className="settings__actions">
          <button className="btn btn--primary" onClick={handleSave}>
            Save Countdown
          </button>
          <button className="btn btn--ghost" onClick={handleReset}>
            Reset to Dec 18, 2026
          </button>
        </div>
      </div>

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

      <p className="settings__current">
        Current saved target: <code>{targetDate}</code>
      </p>
    </section>
  )
}
