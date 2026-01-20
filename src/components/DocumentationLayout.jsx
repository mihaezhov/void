import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import './DocumentationLayout.css'

export default function DocumentationLayout() {
  return (
    <div className="doc-layout">
      <Sidebar />
      <div className="doc-layout-content">
        <Outlet />
      </div>
    </div>
  )
}
