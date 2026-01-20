import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <span className="logo-void">VOID</span>
          <span className="logo-sub">ГигаЧат Design</span>
        </Link>
      </div>
    </header>
  )
}
