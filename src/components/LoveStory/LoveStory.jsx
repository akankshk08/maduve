import { useRef } from 'react'
import { loveStory } from '../../config/wedding.js'
import useReveal from '../../hooks/useReveal.js'
import Photo from '../ui/Photo.jsx'
import './story.css'

/** Scene 4 — three editorial moments with alternating photographs. */
export default function LoveStory() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section ref={ref} className="section story" aria-labelledby="story-title">
      <header className="section__head">
        <p className="kicker" data-reveal="fade">
          Our Love Story
        </p>
        <h2 id="story-title" className="display" data-reveal>
          Two hearts, <em>one beautiful story.</em>
        </h2>
        <div className="flourish" aria-hidden="true" data-reveal="fade">
          <span />
        </div>
      </header>

      <ol className="story__list">
        {loveStory.map((moment, i) => (
          <li key={moment.title} className={`moment${i % 2 ? ' moment--flip' : ''}`}>
            <figure className="moment__photo" data-reveal="clip">
              <div className="moment__parallax" data-parallax="6">
                <Photo
                  name={moment.image}
                  alt={moment.alt}
                  focus={moment.focus}
                  sizes="(min-width: 900px) 42vw, 88vw"
                />
              </div>
            </figure>
            <div className="moment__text">
              <span className="moment__numeral" data-reveal="fade" aria-hidden="true">
                {moment.numeral}
              </span>
              <h3 className="moment__title" data-reveal>
                {moment.title}
              </h3>
              <p className="body-copy" data-reveal data-delay="0.15">
                {moment.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
