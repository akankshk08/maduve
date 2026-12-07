import { useEffect, useId, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import { weddingDetails } from '../../config/wedding.js'
import { formatShortDate } from '../../lib/dates.js'
import { openExternal, whatsappMessageUrl } from '../../lib/links.js'
import { composeRsvpMessage, RSVP_LIMITS, validateRsvp } from '../../lib/rsvp.js'
import './rsvp-dialog.css'

const EMPTY = { name: '', attending: '', guests: '1', message: '' }

/**
 * A small RSVP form. Nothing is stored on a server: the reply is composed into a
 * WhatsApp message to the couple, which the guest reviews and sends themselves.
 */
export default function RSVPDialog({ open, onClose }) {
  const dialogRef = useRef(null)
  const id = useId()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const { brideName, groomName, rsvpNumber, rsvpDeadline, maxGuestsPerReply } = weddingDetails

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      setSent(false)
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateRsvp(values, maxGuestsPerReply)
    setErrors(found)
    if (Object.keys(found).length) {
      dialogRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      return
    }
    const text = composeRsvpMessage(values, `${brideName} & ${groomName}`)
    openExternal(whatsappMessageUrl(rsvpNumber, text))
    setSent(true)
    setValues(EMPTY)
  }

  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })
  const errorText = (name) =>
    errors[name] && (
      <p className="rsvp-form__error" id={`${id}-${name}-error`}>
        {errors[name]}
      </p>
    )

  return (
    <dialog
      ref={dialogRef}
      className="rsvp-dialog"
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="rsvp-dialog__panel">
        <button type="button" className="rsvp-dialog__close" onClick={onClose} aria-label="Close">
          <X aria-hidden="true" />
        </button>

        <p className="kicker">Kindly reply by {formatShortDate(rsvpDeadline)}</p>
        <h2 id={`${id}-title`} className="rsvp-dialog__title">
          Will you join us?
        </h2>

        {sent ? (
          <div className="rsvp-form__done" role="status">
            <p>
              Thank you! WhatsApp should now be open with your reply ready — just press <strong>send</strong>.
            </p>
            <p className="rsvp-form__hint">If nothing opened, please check that WhatsApp is installed, or try again.</p>
            <button type="button" className="btn" onClick={() => setSent(false)}>
              Send another reply
            </button>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={submit} noValidate>
            <div className="rsvp-form__field">
              <label htmlFor={`${id}-name`}>Your name</label>
              <input
                {...field('name')}
                type="text"
                autoComplete="name"
                maxLength={RSVP_LIMITS.name}
                value={values.name}
                onChange={update('name')}
                required
              />
              {errorText('name')}
            </div>

            <fieldset
              className="rsvp-form__field rsvp-form__choice"
              aria-describedby={errors.attending ? `${id}-attending-error` : undefined}
            >
              <legend>Can you attend?</legend>
              {[
                ['yes', 'Joyfully accepts'],
                ['no', 'Regretfully declines'],
              ].map(([value, label]) => (
                <label key={value} className="rsvp-form__radio">
                  <input
                    type="radio"
                    name="attending"
                    value={value}
                    checked={values.attending === value}
                    onChange={update('attending')}
                    aria-invalid={errors.attending ? 'true' : undefined}
                  />
                  <span>{label}</span>
                </label>
              ))}
              {errorText('attending')}
            </fieldset>

            {values.attending === 'yes' && (
              <div className="rsvp-form__field">
                <label htmlFor={`${id}-guests`}>Number of guests (including you)</label>
                <select {...field('guests')} value={values.guests} onChange={update('guests')}>
                  {Array.from({ length: maxGuestsPerReply }, (_, i) => (
                    <option key={i + 1} value={String(i + 1)}>
                      {i + 1}
                    </option>
                  ))}
                </select>
                {errorText('guests')}
              </div>
            )}

            <div className="rsvp-form__field">
              <label htmlFor={`${id}-message`}>
                A note for the couple <span className="rsvp-form__optional">(optional)</span>
              </label>
              <textarea
                {...field('message')}
                rows={3}
                maxLength={RSVP_LIMITS.message}
                value={values.message}
                onChange={update('message')}
              />
              {errorText('message')}
            </div>

            <button type="submit" className="btn btn--solid rsvp-form__submit">
              <Send aria-hidden="true" />
              Send via WhatsApp
            </button>
            <p className="rsvp-form__hint">Your reply opens in WhatsApp so you can review it before sending.</p>
          </form>
        )}
      </div>
    </dialog>
  )
}
