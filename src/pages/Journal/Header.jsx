import FilterChip from '@/components/pages/FilterChip.jsx'
import { TOPICS } from './topics.js'

/** @param topic the active topic, or null for "All guides" */
export default function Header({ topic, onTopicChange }) {
  return (
    <>
      <div className="framer-n792ne" data-framer-name="Header">
        <div className="framer-7gemn" data-framer-name="Container">
          <div className="framer-vwaxls" data-framer-name="Header">
            <div className="framer-suscmb" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <h1 className="framer-text framer-styles-preset-17zdewn" data-styles-preset="b5Ax77izR" dir="auto">
                The journal
              </h1>
            </div>
            <div className="framer-5cm7gp" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{transform: "none"}}>
              <p className="framer-text framer-styles-preset-1xntage" data-styles-preset="z9I6gmmWU" dir="auto">
                Every guide we have written, newest first. Pick a topic or just start at the top.
              </p>
            </div>
            <div className="framer-13f4210" data-framer-name="Topics">
              {TOPICS.map((t) => (
                <div key={t.label} className={t.container}>
                  <FilterChip label={t.label} selected={topic === t.value} onSelect={() => onTopicChange(t.value)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
