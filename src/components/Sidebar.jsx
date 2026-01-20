import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

const navigation = [
  {
    title: 'Foundations',
    items: [
      { name: 'Motion', path: '/motion' },
      { name: 'Design System', path: '/design-system' },
      { name: 'Principles', path: '/principles' }
    ]
  },
  {
    title: 'Development',
    items: [
      { name: 'SDK', path: '/sdk' },
      { name: 'GenUI', path: '/genui' },
      { name: 'Patterns', path: '/patterns' }
    ]
  }
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navigation.map((section) => (
          <div key={section.title} className="sidebar-section">
            <h3 className="sidebar-section-title">{section.title}</h3>
            <ul className="sidebar-items">
              {section.items.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
