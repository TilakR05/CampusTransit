import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import VoiceTestPage from './pages/VoiceTestPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/voice-test" element={<VoiceTestPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
