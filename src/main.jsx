import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LucideProvider } from 'lucide-react'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Figma 아이콘 스타일: 선형, 선 두께 1.8 */}
    <LucideProvider strokeWidth={1.8}>
      <App />
    </LucideProvider>
  </StrictMode>,
)
