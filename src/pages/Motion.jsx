import { motion } from 'framer-motion'
import './Documentation.css'
import slide1 from '../img/slide1.png'

const principles = [
  {
    title: 'Естественность',
    description: 'Движение должно быть плавным и предсказуемым, основанным на физических законах.'
  },
  {
    title: 'Целенаправленность',
    description: 'Каждая анимация имеет четкую цель — направить внимание или показать связь.'
  },
  {
    title: 'Производительность',
    description: 'Анимации оптимизированы и не влияют на производительность интерфейса.'
  }
]

const timings = [
  {
    name: 'Быстро',
    duration: '150ms',
    use: 'Микро-взаимодействия, hover эффекты',
    easing: 'ease-out'
  },
  {
    name: 'Стандарт',
    duration: '300ms',
    use: 'Переходы, модальные окна, появление элементов',
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  },
  {
    name: 'Медленно',
    duration: '500ms',
    use: 'Сложные переходы, смена страниц',
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
]

export default function Motion() {
  return (
    <div className="documentation">
      <motion.div 
        className="doc-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="doc-category">Foundations</span>
        <h1 className="doc-title">Motion</h1>
        <p className="doc-description">
          Принципы анимации и движения в дизайн-системе VOID. Правильно подобранная 
          анимация делает интерфейс живым и понятным, создавая связь между элементами 
          и направляя внимание пользователя.
        </p>
      </motion.div>

      <motion.div 
        className="doc-hero-image"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <img src={slide1} alt="GigaChat Interface" />
      </motion.div>

      <div className="doc-content">
        <section className="doc-section">
          <h2 className="section-heading">Принципы</h2>
          <div className="principles-grid">
            {principles.map((principle, idx) => (
              <motion.div 
                key={principle.title}
                className="principle-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
              >
                <h3 className="principle-title">{principle.title}</h3>
                <p className="principle-description">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="doc-section">
          <h2 className="section-heading">Тайминги</h2>
          <p className="section-intro">
            Используйте эти базовые значения для создания консистентных анимаций.
          </p>
          
          <div className="timing-list">
            {timings.map((timing) => (
              <div key={timing.name} className="timing-item">
                <div className="timing-header">
                  <span className="timing-name">{timing.name}</span>
                  <code className="timing-duration">{timing.duration}</code>
                </div>
                <p className="timing-use">{timing.use}</p>
                <code className="timing-easing">{timing.easing}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="doc-section">
          <h2 className="section-heading">Примеры</h2>
          
          <div className="example-grid">
            <div className="example-card">
              <div className="example-demo">
                <motion.div 
                  className="demo-box"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.15 }}
                >
                  Hover
                </motion.div>
              </div>
              <div className="example-info">
                <h4 className="example-title">Hover состояние</h4>
                <code className="example-code">scale: 1.05 • 150ms</code>
              </div>
            </div>

            <div className="example-card">
              <div className="example-demo">
                <motion.div 
                  className="demo-box"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Появление
                </motion.div>
              </div>
              <div className="example-info">
                <h4 className="example-title">Появление элемента</h4>
                <code className="example-code">opacity: 0→1 • y: 20→0 • 300ms</code>
              </div>
            </div>
          </div>
        </section>

        <section className="doc-section">
          <h2 className="section-heading">Код</h2>
          <div className="code-block">
            <pre>
              <code>{`// Framer Motion пример
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ 
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1]
  }}
>
  Контент
</motion.div>

// CSS пример
.element {
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.element:hover {
  transform: translateY(-4px);
}`}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  )
}
