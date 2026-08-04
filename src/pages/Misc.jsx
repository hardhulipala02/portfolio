import { useNavigate } from 'react-router-dom'
import RoadStrip from '../components/RoadStrip'
import './Misc.css'

export default function Misc() {
  const navigate = useNavigate()
  return (
    <div className="roadblock-page">
      <RoadStrip />
      <button className="back-btn rb-back" onClick={() => navigate('/')}>
        ← Back<span className="back-long"> (Turn Around)</span>
      </button>

      <div className="rb-content">
        <div className="rb-icon">🚧</div>
        <h1>Pit Stops</h1>
        <p className="rb-sub">This stop is still being built.</p>
        <p className="rb-note">
          Coffee reviews, road trip diaries, and life beyond code — coming soon.
        </p>
      </div>
    </div>
  )
}
