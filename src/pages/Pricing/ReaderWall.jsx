import ReaderOrbit from '@/components/features/ReaderOrbit.jsx'
import { GOOGLE_REVIEWS, REVIEW_FACES } from '@/components/features/readerWallContent.js'

export default function ReaderWall() {
  return (
    <>
      <div className="framer-1khjov9" data-framer-name="Reader wall">
        <div className="framer-mz4oci-container">
          <ReaderOrbit
            count="29"
            caption="clients have reviewed us on Google"
            faces={REVIEW_FACES}
            notes={GOOGLE_REVIEWS}
            style={{ maxWidth: '100%', width: '100%' }}
          />
        </div>
      </div>
    </>
  )
}
