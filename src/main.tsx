import { createRoot } from 'react-dom/client'
import App from './App'
import { expandShortLink } from './lib/shortlinks'
import './styles/legacy-deck.css'
import './styles/app.css'
import './styles/incentives.css'
import './styles/story.css'
import './styles/ril-incentive-os.css'
import './styles/hyundai.css'

expandShortLink() // /studio?for=ejadahv2 → full branded deck link, before the app reads the URL
createRoot(document.getElementById('root')!).render(<App />)
