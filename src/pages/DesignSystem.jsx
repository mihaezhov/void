import { motion } from 'framer-motion'
import './Documentation.css'

export default function DesignSystem() {
  return (
    <div className="documentation">
      <motion.div 
        className="doc-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="doc-category">Foundations</span>
        <h1 className="doc-title">Design System</h1>
        <p className="doc-description">
          Цвета, типографика, компоненты и визуальный язык VOID.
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
