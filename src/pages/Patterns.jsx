import { motion } from 'framer-motion'
import './Documentation.css'

export default function Patterns() {
  return (
    <div className="documentation">
      <motion.div 
        className="doc-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="doc-category">Development</span>
        <h1 className="doc-title">Patterns</h1>
        <p className="doc-description">
          Паттерны проектирования и лучшие практики разработки.
        </p>
      </motion.div>
      
      <div className="doc-content">
        <section className="doc-section">
          <p>Документация в разработке...</p>
        </section>
      </div>
    </div>
  )
}
