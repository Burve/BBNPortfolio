import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import LinkHub from '../designs/LinkHub'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LinkHub />
  </StrictMode>,
)
