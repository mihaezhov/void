import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Home.css'

const sections = [
  {
    title: 'Foundations',
    description: 'Базовые принципы и элементы дизайн-системы',
    items: [
      { name: 'Motion', path: '/motion', description: 'Принципы анимации и движения' },
      { name: 'Design System', path: '/design-system', description: 'Цвета, типографика, компоненты' },
      { name: 'Principles', path: '/principles', description: 'Основные принципы проектирования' }
    ]
  },
  {
    title: 'Development',
    description: 'Инструменты и паттерны разработки',
    items: [
      { name: 'SDK', path: '/sdk', description: 'Комплект средств разработки' },
      { name: 'GenUI', path: '/genui', description: 'Генеративные UI виджеты' },
      { name: 'Patterns', path: '/patterns', description: 'Паттерны проектирования' }
    ]
  }
]

export default function Home() {
  return (
    <div className="home">
      <motion.div 
        className="hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="hero-title">VOID Design System</h1>
        <p className="hero-subtitle">
          Дизайн-система ИИ Помощника ГигаЧат
        </p>
      </motion.div>

      <div className="sections">
        {sections.map((section, idx) => (
          <motion.section 
            key={section.title}
            className="section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 * (idx + 1) }}
          >
            <div className="section-header">
              <h2 className="section-title">{section.title}</h2>
              <p className="section-description">{section.description}</p>
            </div>

            <div className="cards">
              {section.items.map((item) => (
                <Link key={item.path} to={item.path} className="card">
                  <div className="card-content">
                    <h3 className="card-title">{item.name}</h3>
                    <p className="card-description">{item.description}</p>
                  </div>
                  <svg className="card-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      <footer className="home-footer">
        <p>VOID Design System — ГигаЧат © 2026</p>
      </footer>
    </div>
  )
}
