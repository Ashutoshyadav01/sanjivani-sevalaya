import { useEffect, useRef, useState } from 'react'
import { Ayushman, Departments, DoctorProfile, FAQ, Hero, HospitalVideos, Maternity, PatientFeedback, QuickActions, WhyChooseUs } from '../App'

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.unobserve(element)
      }
    }, { threshold: 0.12 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal${visible ? ' reveal-visible' : ''}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal><QuickActions /></Reveal>
      <Reveal><DoctorProfile /></Reveal>
      <Reveal><HospitalVideos /></Reveal>
      <Reveal><Departments /></Reveal>
      <Reveal delay={80}><Maternity /></Reveal>
      <Reveal delay={120}><Ayushman /></Reveal>
      <Reveal delay={160}><WhyChooseUs /></Reveal>
      <Reveal><PatientFeedback /></Reveal>
      <Reveal><FAQ /></Reveal>
    </>
  )
}
