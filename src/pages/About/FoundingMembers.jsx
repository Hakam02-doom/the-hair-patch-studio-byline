import FoundingMembersCard from '@/components/pages/FoundingMembers.jsx'
import MotionScope from '@/components/pages/MotionScope.jsx'

// The template's "Founding members" card, used here for "What we do".
// Chips in MORE would be revealed by the toggle chip (as on the template);
// while it is empty the "+ free consultation" chip is a plain tag.
const CARD = {
  title: 'What we do',
  subtitle: 'Seven non-surgical services under one roof, from your first fitting to regular maintenance.',
  button: { label: 'Plan upkeep', to: '/pricing' },
  names: [
    'Hair patch fixing', 'Glue bond', 'Tape bond', 'Clip-on systems', 'Custom design', 'Hair toppers',
    'Glue bond system', 'Cleaning', 'Rebonding', 'Refitting', 'Restyling', 'Colour matching',
  ],
  more: [],
  moreLabel: '+ free consultation',
}

export default function FoundingMembers() {
  return (
    <>
      <div className="framer-9jgvdc" data-framer-name="Founding members">
        <div className="framer-12lly3u" data-framer-name="Container">
          <MotionScope>
            <div className="ssr-variant hidden-mi0krt hidden-l9r6en">
              <div className="framer-qcd1di-container">
                <FoundingMembersCard {...CARD} />
              </div>
            </div>
            <div className="ssr-variant hidden-1p7l7uv">
              <div className="framer-qcd1di-container">
                <FoundingMembersCard {...CARD} stacked />
              </div>
            </div>
          </MotionScope>
        </div>
      </div>
    </>
  )
}
