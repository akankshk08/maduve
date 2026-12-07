import { useEffect, useId, useRef, useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { weddingDetails } from '../../config/wedding.js'
import { buildEvent, downloadIcs, googleCalendarUrl } from '../../lib/calendar.js'

/** "Add to calendar" with a choice of Google Calendar or an .ics file (Apple, Outlook, others). */
export default function CalendarButton() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const menuId = useId()
  const event = buildEvent(weddingDetails)

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => !wrapRef.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="cal" ref={wrapRef}>
      <button
        type="button"
        className="btn"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <CalendarPlus aria-hidden="true" />
        Add to calendar
      </button>
      {open && (
        <ul className="cal__menu" id={menuId}>
          <li>
            <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              Google Calendar
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                downloadIcs(event, `${weddingDetails.brideName}-${weddingDetails.groomName}-wedding.ics`.toLowerCase())
                setOpen(false)
              }}
            >
              Apple / Outlook (.ics)
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
