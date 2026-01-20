import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DocumentationLayout from './components/DocumentationLayout'
import Home from './pages/Home'
import Motion from './pages/Motion'
import SDK from './pages/SDK'
import GenUI from './pages/GenUI'
import DesignSystem from './pages/DesignSystem'
import Principles from './pages/Principles'
import Patterns from './pages/Patterns'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route element={<DocumentationLayout />}>
          <Route path="motion" element={<Motion />} />
          <Route path="sdk" element={<SDK />} />
          <Route path="genui" element={<GenUI />} />
          <Route path="design-system" element={<DesignSystem />} />
          <Route path="principles" element={<Principles />} />
          <Route path="patterns" element={<Patterns />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
