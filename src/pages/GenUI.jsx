import { motion } from 'framer-motion'
import './Documentation.css'

export default function GenUI() {
  return (
    <div className="documentation">
      <motion.div 
        className="doc-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="doc-category">Development</span>
        <h1 className="doc-title">GenUI</h1>
        <p className="doc-description">
          Генеративные UI виджеты для создания динамических интерфейсов.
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
