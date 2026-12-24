import { createRoot } from 'react-dom/client'
import App from './app.tsx'
import './sound.ts'
import './style.css'
import './screens.css'

createRoot(document.getElementById('root')!).render(<App />)
