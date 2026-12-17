import { getCourses } from './api'
import { useState, useEffect } from 'react'
import { Box, BookOpen, Play, Menu, X, ArrowRight, Monitor, Award, Users } from 'lucide-react'
import './App.css'

function App() {
  const [courseOpen, setCourseOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
const [courses, setCourses] = useState([])
const [apiStatus, setApiStatus] = useState('Загрузка...')

useEffect(() => {
  getCourses()
    .then(data => {
      setCourses(data.courses)
      setApiStatus('Подключено')
    })
    .catch(() => {
      setApiStatus('Сервер недоступен')
    })
}, [])
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">Z</span>
          <span>ZERO<span className="orange">BLENDER</span></span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Главная</a>
          <a href="#courses" onClick={() => setMenuOpen(false)}>Курсы</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>О проекте</a>
        </nav>

        <a href="#courses" className="nav-button">Начать обучение <ArrowRight size={17} /></a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="tag"><span></span> ОБУЧЕНИЕ BLENDER С НУЛЯ</div>
            <h1>ТВОЙ ПУТЬ В<br />
              <span className="orange">МИР 3D</span> НАЧИНАЕТСЯ ЗДЕСЬ
            </h1>
            <p>
              Освой Blender с нуля. Изучай 3D-моделирование,
              создавай собственные проекты и развивай творческие навыки.
            </p>
            <div className="hero-actions">
              <a href="#courses" className="primary-button">Начать бесплатно <ArrowRight size={19} /></a>
              <a href="#about" className="secondary-button"><Play size={17} /> О проекте</a>
            </div>
            <div className="hero-note">
              <span><Users size={17} /> Для начинающих</span>
              <span><Award size={17} /> Бесплатное обучение</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow"></div>
            <div className="art-circle"></div>
            <div className="art-card">
              <Box size={105} strokeWidth={1} />
              <span>CREATE IN 3D</span>
              <small>YOUR JOURNEY STARTS HERE</small>
            </div>
            <div className="floating-label">3D / 001</div>
          </div>
        </section>
<div className="api-status">
  <span className={apiStatus === 'Подключено' ? 'status-dot online' : 'status-dot'}></span>
  API: {apiStatus}
</div>
        <section className="stats">
          <div><strong>01</strong><span>Основной курс</span></div>
          <div><strong>100%</strong><span>Для начинающих</span></div>
          <div><strong>FREE</strong><span>Бесплатный доступ</span></div>
        </section>

        <section className="courses" id="courses">
          <div className="section-heading">
            <div>
              <span className="eyebrow">ТВОЁ ОБУЧЕНИЕ</span>
              <h2>НАЧНИ С <span className="orange">НУЛЯ</span></h2>
            </div>
            <p>Один курс. Последовательное обучение.<br />Твои первые шаги в мире 3D.</p>
          </div>

          <div className="course-card">
            <div className="course-visual">
              <div className="course-visual-inner">
                <Box size={100} strokeWidth={1} />
                <span>BLENDER</span>
                <small>FROM ZERO TO 3D</small>
              </div>
              <span className="course-number">COURSE / 001</span>
            </div>
            <div className="course-info">
              <span className="course-label">ОСНОВНОЙ КУРС</span>
              <h3>{courses[0]?.title || 'Загрузка курса...'}</h3>
              <p>
                {courses[0]?.description || 'Загрузка описания...'}
              </p>
              <div className="course-meta">
                <span><BookOpen size={16} /> {courses[0]?.lessons || 0} урока</span>
                <span><Monitor size={16} /> Для начинающих</span>
              </div>
              <button
  className="course-button"
  onClick={() => setCourseOpen(true)}
>
  Начать обучение <ArrowRight size={18} />
</button>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <span className="eyebrow">ZERO BLENDER</span>
          <h2>СОЗДАВАЙ. <span className="orange">ИЗУЧАЙ.</span> РАЗВИВАЙСЯ.</h2>
          <p>
            Zero Blender — образовательный проект, созданный для тех,
            кто хочет научиться работать в Blender с самого начала.
          </p>
        </section>
      </main>
      {courseOpen && (
  <div className="course-overlay">
    <div className="course-page">
      <button
        className="close-course"
        onClick={() => setCourseOpen(false)}
      >
        <X size={24} />
      </button>

      <span className="eyebrow">ZERO BLENDER / COURSE 001</span>
      <h2>BLENDER С НУЛЯ</h2>
      <p>Добро пожаловать на твой путь в мир 3D!</p>

      
<div className="lesson-list">
  {courses[0]?.lesson_list?.map((lesson) => (
    <div className="lesson-item" key={lesson.id}>
      <span>{String(lesson.id).padStart(2, '0')}</span>
      <div>
        <h3>{lesson.title}</h3>
        <p>{lesson.description}</p>
      </div>
      <span className="lesson-badge">Скоро</span>
    </div>
  ))}
</div>

        <div className="lesson-item">
          <span>02</span>
          <div>
            <h3>Установка программы</h3>
            <p>Подготовка Blender к работе.</p>
          </div>
          <badge>Скоро</badge>
        </div>

        <div className="lesson-item">
          <span>03</span>
          <div>
            <h3>Знакомство с интерфейсом</h3>
            <p>Основные инструменты и рабочее пространство.</p>
          </div>
          <badge>Скоро</badge>
        </div>
      </div>
    </div>
  </div>
)}

      <footer>
        <a href="#" className="logo"><span className="logo-icon">Z</span> ZERO<span className="orange">BLENDER</span></a>
        <span>© 2026 Zero Blender. Все права защищены.</span>
      </footer>
    </div>
  )
}

export default App
