import { useEffect, useState } from 'react'
import { calculateTimeLeft, pad } from '../utils/time.js'
import './Countdown.css'

const MAX_AVATARS = 6

export default function Countdown({ targetDate, faces, onAddParty }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate))

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate))
    const id = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate))
    }, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  const visibleFaces = faces.filter((item) => item.src).slice(0, MAX_AVATARS)
  const extra = faces.filter((item) => item.src).length - MAX_AVATARS
  const count = faces.length
  const watched = faces.filter((item) => item.watched).length
  const remaining = count - watched
  const subtitleDate = new Date(targetDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/New_York',
  })

  return (
    <section className="screen countdown">
      <div className="countdown__header">
        <p className="countdown__small">AVENGERS</p>
        <h1 className="countdown__title">DOOMSDAY</h1>
        <p className="countdown__subtitle">
          COUNTDOWN TO {subtitleDate.toUpperCase()}
        </p>
      </div>

      <div className="countdown__stage">
        {/* Floating movie posters – desktop only */}
        <div className="countdown__floaters" aria-hidden="true">
          {visibleFaces.map((face) => (
            <img
              key={face.id}
              className="countdown__floater"
              src={face.src}
              alt=""
            />
          ))}
        </div>

        {timeLeft.done ? (
          <div className="countdown__done">
            <p className="countdown__done-text">IT&apos;S TIME. AVENGERS ASSEMBLE.</p>
          </div>
        ) : (
          <div className="countdown__grid" role="timer" aria-live="off">
            {units.map((unit) => (
              <div className="countdown__card" key={unit.label}>
                <span className="countdown__number">{pad(unit.value)}</span>
                <span className="countdown__label">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="countdown__party">
        <p className="countdown__watching">
          <strong>{count}</strong> {count === 1 ? 'movie' : 'movies'} in your Doomsday marathon
        </p>
        <p className="countdown__watching">
          <strong>{watched}</strong> watched · <strong>{remaining}</strong> remaining
        </p>

        {count > 0 && (
          <div className="countdown__avatars">
            {visibleFaces.map((face) => (
              <img
                key={face.id}
                className="countdown__avatar"
                src={face.src}
                alt={face.name}
                title={face.name}
              />
            ))}
            {extra > 0 && <span className="countdown__more">+{extra}</span>}
          </div>
        )}

        <button className="btn btn--primary" onClick={onAddParty}>
          Choose Watch Order
        </button>
      </div>
    </section>
  )
}
